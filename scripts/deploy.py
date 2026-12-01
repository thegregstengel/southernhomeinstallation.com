#!/usr/bin/env python3
"""Deploy dist/ to the live hosting root over explicit FTPS.

Reads FTP credentials from .env (gitignored). Preserves server-managed paths
(.well-known, cgi-bin, .ftpquota) and removes obsolete legacy PHP site files.

Usage:
  scripts/deploy.py --dry-run   show planned uploads and removals
  scripts/deploy.py             upload dist/ and clean legacy site files
"""

import argparse
import ftplib
import os
import re
import ssl
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
ENV_FILE = ROOT / ".env"

PROTECTED_TOP = {".well-known", "cgi-bin", ".ftpquota", ".", ".."}

LEGACY_TOP_FILES = [
    "index.php",
    "about.php",
    "contact.php",
    "portfolio.php",
    "subzero-installation.php",
    "wolf-installation.php",
    "cove-installation.php",
    "tampa.php",
    "st-petersburg.php",
    "parking-page.shtml",
    "README.md",
    "error_log",
]

LEGACY_TOP_DIRS = [
    "config",
    "includes",
    "components",
    "cache",
    "nc_assets",
    "public_html",
    "blic_htmml",
]

LEGACY_ASSET_DIRS = [
    "assets/css",
    "assets/js",
    "assets/images",
]


def parse_env() -> tuple[str, str, int, str]:
    if not ENV_FILE.exists():
        sys.exit("Missing .env file with FTP credentials.")
    raw = ENV_FILE.read_text(encoding="utf-8")

    def get(pat: str) -> str:
        m = re.search(pat, raw, re.M | re.I)
        return m.group(1).strip() if m else ""

    user = get(r"^FTP Username:\s*(.+)$")
    host = get(r"^FTP server:\s*(.+)$")
    port = int(get(r"port:\s*(\d+)") or 21)
    pw = get(r"^FTP PW:\s*(.+)$")
    if not (user and host and pw):
        sys.exit("Could not parse FTP credentials from .env.")
    return user, host, port, pw


def connect(user: str, host: str, port: int, pw: str) -> ftplib.FTP_TLS:
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    ftp = ftplib.FTP_TLS(context=ctx)
    ftp.connect(host, port, timeout=30)
    ftp.login(user, pw)
    ftp.prot_p()
    return ftp


def list_dir(ftp: ftplib.FTP_TLS, remote_path: str) -> list[tuple[str, str]]:
    entries: list[tuple[str, str]] = []
    try:
        for name, facts in ftp.mlsd(remote_path):
            if name in (".", ".."):
                continue
            ftype = facts.get("type", "")
            if ftype in ("cdir", "pdir"):
                continue
            entries.append((name, ftype))
        return entries
    except Exception:
        return []


def ensure_dir(ftp: ftplib.FTP_TLS, remote_dir: str, created: set[str], dry_run: bool) -> None:
    parts = [p for p in remote_dir.strip("/").split("/") if p]
    cur = ""
    for part in parts:
        cur = f"{cur}/{part}"
        if cur in created:
            continue
        if not dry_run:
            try:
                ftp.mkd(cur)
            except ftplib.error_perm:
                pass
        created.add(cur)


def upload_file(ftp: ftplib.FTP_TLS, local_file: Path, remote_path: str, dry_run: bool) -> None:
    if dry_run:
        print(f"[dry-run] upload {remote_path} ({local_file.stat().st_size} bytes)")
        return
    with open(local_file, "rb") as f:
        ftp.storbinary(f"STOR {remote_path}", f)
    print(f"uploaded {remote_path}")


def remove_tree(ftp: ftplib.FTP_TLS, remote_path: str, dry_run: bool) -> None:
    top = remote_path.strip("/").split("/")[0]
    if top in PROTECTED_TOP:
        raise RuntimeError(f"Refusing to delete protected path: {remote_path}")
    entries = list_dir(ftp, remote_path)
    for name, ftype in entries:
        child = f"{remote_path.rstrip('/')}/{name}"
        if ftype == "dir":
            remove_tree(ftp, child, dry_run)
        else:
            if dry_run:
                print(f"[dry-run] delete file {child}")
            else:
                try:
                    ftp.delete(child)
                    print(f"deleted {child}")
                except ftplib.error_perm as e:
                    print(f"note: could not delete {child}: {e}")
    if dry_run:
        print(f"[dry-run] remove dir {remote_path}")
    else:
        try:
            ftp.rmd(remote_path)
            print(f"removed dir {remote_path}")
        except ftplib.error_perm as e:
            print(f"note: could not rmd {remote_path}: {e}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true", help="Print actions without changing remote server")
    args = parser.parse_args()

    if not (DIST / "index.html").exists() or not (DIST / ".htaccess").exists():
        sys.exit("dist/ is missing production build files. Run `npm run build` first.")

    user, host, port, pw = parse_env()
    ftp = connect(user, host, port, pw)
    created_dirs: set[str] = set()

    # Collect all local files, uploading .htaccess last so new pages exist first.
    files: list[Path] = []
    htaccess_file: Path | None = None
    for path in sorted(DIST.rglob("*")):
        if path.is_file():
            rel = path.relative_to(DIST).as_posix()
            if rel == ".htaccess":
                htaccess_file = path
            else:
                files.append(path)

    for local_file in files:
        rel = local_file.relative_to(DIST).as_posix()
        remote_path = f"/{rel}"
        parent = os.path.dirname(remote_path)
        if parent and parent != "/":
            ensure_dir(ftp, parent, created_dirs, args.dry_run)
        upload_file(ftp, local_file, remote_path, args.dry_run)

    if htaccess_file is not None:
        upload_file(ftp, htaccess_file, "/.htaccess", args.dry_run)

    # Clean obsolete legacy files and folders while strictly preserving protected paths.
    top_entries = dict(list_dir(ftp, "/"))
    for name in LEGACY_TOP_FILES:
        if name in top_entries:
            remote_path = f"/{name}"
            if args.dry_run:
                print(f"[dry-run] delete legacy file {remote_path}")
            else:
                ftp.delete(remote_path)
                print(f"deleted {remote_path}")

    for name in LEGACY_TOP_DIRS:
        if name in top_entries and top_entries[name] == "dir":
            remove_tree(ftp, f"/{name}", args.dry_run)

    asset_entries = dict(list_dir(ftp, "/assets"))
    for rel_dir in LEGACY_ASSET_DIRS:
        sub = rel_dir.split("/", 1)[1]
        if sub in asset_entries and asset_entries[sub] == "dir":
            remove_tree(ftp, f"/{rel_dir}", args.dry_run)

    # Remove stale font files from old site in /assets/fonts.
    expected_fonts = {p.name for p in (DIST / "assets/fonts").iterdir() if p.is_file()}
    for name, ftype in list_dir(ftp, "/assets/fonts"):
        if ftype == "file" and name not in expected_fonts:
            remote_path = f"/assets/fonts/{name}"
            if args.dry_run:
                print(f"[dry-run] delete stale font {remote_path}")
            else:
                ftp.delete(remote_path)
                print(f"deleted {remote_path}")

    ftp.quit()
    print("\nDeploy dry-run complete." if args.dry_run else "\nLive FTPS deploy complete.")


if __name__ == "__main__":
    main()
