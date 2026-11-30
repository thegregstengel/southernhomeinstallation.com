# southernhomeinstallation.com

Static website for Southern Home Installation, built in the Noir design: plain
HTML and CSS with no JavaScript and no runtime dependencies.

For the list of open fixes and launch tasks, see [TODO.md](TODO.md).

## Preview locally

You need Node.js 20 or later. There are no packages to install.

```sh
npm run preview
```

Open <http://127.0.0.1:4173>. To test the site on a phone on the same network,
run `HOST=0.0.0.0 npm run preview` and open your computer's IP address on the
phone.

To build without serving, run `npm run build`. The build writes the static site
to `dist/`. For a staging preview that should stay out of search results, run
`NOINDEX=1 npm run build`.

## Design

The site uses a dark showroom palette (`#0d0d0c` background, `#ece7de` text,
`#c9aa71` brass accents) paired with Bodoni Moda for headings and DM Sans for
body copy.

## Project layout

| Path | Contents |
| --- | --- |
| `build.mjs` | Builds `dist/` (`HTML`, `style.css`, `404.html`, `robots.txt`, `sitemap.xml`) and runs the preview server |
| `src/content.mjs` | Business details and all page copy |
| `src/shared.mjs` | Document head, structured data, images, and logos |
| `src/sections.mjs` | Reusable page sections |
| `src/templates.mjs` | Home, inner, and 404 page templates |
| `src/style.css` | Site stylesheet |
| `public/` | Optimized photos, fonts, and logos |
| `scripts/images.sh` | Rebuilds `public/img` from `source-photos/` |

The original photos live in `source-photos/`, which Git ignores because of its
size. Keep a backup of that folder outside the repository.

## Before launch

Complete the remaining tasks in [TODO.md](TODO.md), including confirming
business details with the owner, replacing the placeholder `mailto:` form
action, and configuring 301 redirects from the legacy PHP URLs.
