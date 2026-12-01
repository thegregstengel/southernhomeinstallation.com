# Fix list

Everything that needs attention on the current site and before the new site
launches. Check off each item as you complete it.

## Decide first

- [x] Choose a design concept to build into the full site. (Chosen: Noir.)
- [ ] Choose where to host the new site. The new site is static files, so it
      runs on the current Namecheap hosting or on any static host. Keep the
      domain and email where they are.
- [ ] Choose a form handler for quote requests, such as a small PHP script on
      Namecheap or a hosted form service.
- [ ] Decide whether to keep separate About, Portfolio, and Contact pages. The
      site folds that content into the home page.

## Confirm with the owner

- [x] Phone number. Confirmed `(727) 777-8888` on Google Business Profile.
- [ ] Business hours. Google Business Profile lists Monday to Friday, 7:30 AM to
      6 PM; this site currently uses Monday to Friday, 8 AM to 6 PM. Confirm which
      opening time to match everywhere.
- [ ] Confirm how each manufacturer allows factory certification claims to be
      worded for Sub-Zero, Wolf, Cove, and JennAir.
- [ ] "Licensed and insured." Get the license number so the site can show it.
- [ ] Gas line and electrical work. The copy says the team is licensed for
      both. Confirm that the license covers them.
- [ ] The numbers: 30+ years and 500+ installations.
- [x] The list of 14 cities in the service area, plus statewide Florida travel
      (mileage charge beyond 30 miles from Clearwater, including Sarasota).
- [ ] All copy marked `DRAFT` in `src/content.mjs` (local guidance on the
      Tampa and St. Petersburg pages).
- [ ] Email address for quote requests.
- [ ] Whether to show a street address or only "Clearwater, FL."

## Fix on the live site now

These problems hurt search ranking or trust today. Fix them even if the new
site is weeks away.

- [ ] Remove the placeholder on the home page: "Google Reviews will appear
      here once configured. Add your Google Place ID and API key in
      config/site_config.php."
- [ ] Give the home page a real title. It is "Home - Southern Home
      Installation."
- [ ] Write a unique meta description for each page. Every page shares one.
- [ ] Add `robots.txt`. It returns a 404 error.
- [ ] Add canonical tags. No page has one.
- [ ] Turn off directory listings on the server, and delete the
      `Zone.Identifier` files in the image folders.
- [ ] Fix the Saturday hours mismatch between the structured data and the
      contact page.
- [ ] Change "South Florida" in the hero to "Tampa Bay."
- [ ] Replace the alt text "Brand Logo" on the Sub-Zero, Wolf, and Cove
      images with the brand names.
- [ ] Compress the photos. Each one is 0.5 MB to 1.4 MB.

## Before the new site launches

- [ ] Redirect every old URL to its new URL with a 301 redirect:

  | Old URL | New URL |
  | --- | --- |
  | `/index.php` | `/` |
  | `/subzero-installation.php` | `/refrigeration-installation/` |
  | `/wolf-installation.php` | `/cooking-installation/` |
  | `/cove-installation.php` | `/cleaning-installation/` |
  | `/tampa.php` | `/service-areas/tampa/` |
  | `/st-petersburg.php` | `/service-areas/st-petersburg/` |
  | `/about.php` | `/` or a new About page |
  | `/portfolio.php` | `/#work` or a new Portfolio page |
  | `/contact.php` | `/#contact` or a new Contact page |

- [ ] Replace the placeholder `mailto:` form action with the form handler,
      and add spam protection.
- [x] Remove the preview `noindex` tag and the concept switcher bar from the
      default build. (Use `NOINDEX=1 npm run build` for staging previews.)
- [x] Change the output from one folder per concept to the final URL
      structure.
- [x] Add `robots.txt` and `sitemap.xml`.
- [x] Add a 404 page.
- [ ] Add a privacy policy, because the form collects personal details.
- [ ] Turn on compression and long cache lifetimes for fonts, images, and CSS.
- [ ] Validate the structured data with the Rich Results Test.
- [x] Remove the concepts that were not chosen, along with their fonts.

## After launch

- [ ] Verify the site in Google Search Console and submit the sitemap.
- [ ] Check Search Console for crawl errors one week after launch.
- [ ] Add privacy-friendly analytics, and track calls and form submissions.

## Local search

These tasks happen outside the website, and they matter more for local
ranking than any design choice.

- [ ] Claim and verify the Google Business Profile. Set the categories,
      service areas, hours, and website link, and upload project photos.
- [ ] Make the name, address, and phone number identical everywhere:
      website, Google, Yelp, Houzz, Nextdoor, and the Better Business Bureau.
- [ ] Ask recent customers for Google reviews, and make it a habit after
      every installation.
- [x] Show real reviews on the site. (Added all 5 five-star Google reviews
      statically in `src/content.mjs`; add new ones as more arrive.)
- [ ] Ask Sub-Zero, Wolf, and Cove dealers and showrooms in Tampa Bay to list
      the business as an installer, and ask for a link.

## Content

- [ ] Get the original vector logo files from the designer. The site uses
      traces of low-resolution PNG files.
- [ ] Take more Cove dishwasher photos. Only two are usable.
- [ ] Take landscape photos for wide layouts. Every current photo is a
      portrait phone photo.
- [ ] Add the city or neighborhood to each photo caption. Captions such as
      "Wolf range, Hyde Park" help local search.
- [ ] Confirm the appliance brand in each photo before a caption names it.
- [ ] Add a Clearwater page. The business is based there, and it has no page.
- [ ] Add another city page only when there is unique local content for it.
      Never copy a page and swap the city name.
- [ ] Write a short family history for an About section.
