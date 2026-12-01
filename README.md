# southernhomeinstallation.com

Static website for Southern Home Installation, built in the Noir design: plain
HTML and CSS with no JavaScript and no runtime dependencies, plus a lightweight
PHP quote handler (`quote.php`) and `.htaccess` for LiteSpeed on Namecheap.

For open post-launch tasks, see [TODO.md](TODO.md).

## Preview locally

You need Node.js 20 or later. There are no packages to install.

```sh
npm run preview
```

Open <http://127.0.0.1:4173>. To test the site on a phone on the same network,
run `HOST=0.0.0.0 npm run preview` and open your computer's IP address on the
phone.

To build without serving, run `npm run build`. The build writes the production
site to `dist/`. For a subpath staging preview (such as GitHub Pages), run:

```sh
BASE_PATH=/southernhomeinstallation.com NOINDEX=1 npm run build
```

## Deploy to Namecheap

Keep your FTP credentials in a local, gitignored `.env` file, then run a dry
run before deploying:

```sh
npm run deploy:dry
npm run deploy
```

`scripts/deploy.py` uploads `dist/` over explicit FTPS, preserves `.well-known`,
`cgi-bin`, and `.ftpquota`, and removes obsolete legacy PHP files.

## Design

The site uses a dark showroom palette (`#0d0d0c` background, `#ece7de` text,
`#c9aa71` brass accents) paired with Bodoni Moda for headings and DM Sans for
body copy.

## Project layout

| Path | Contents |
| --- | --- |
| `build.mjs` | Builds `dist/` (`HTML`, `style.css`, `.htaccess`, `quote.php`, `404.html`, `robots.txt`, `sitemap.xml`) and runs the preview server |
| `src/content.mjs` | Business details, reviews, and all page copy |
| `src/shared.mjs` | Document head, structured data, images, logos, and contact form |
| `src/sections.mjs` | Reusable page sections |
| `src/templates.mjs` | Home, category, city, legal, thank-you, and 404 templates |
| `src/style.css` | Site stylesheet |
| `public/` | Optimized photos, fonts, and logos |
| `scripts/images.sh` | Rebuilds `public/img` from `source-photos/` |
| `scripts/deploy.py` | Deploys `dist/` to live hosting over explicit FTPS |

The original photos live in `source-photos/` and the backup of the legacy PHP
site lives in `legacy-site/`. Git ignores both folders.
