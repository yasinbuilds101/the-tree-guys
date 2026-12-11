# The Tree Guys — Website

Conversion-focused lead-generation website for The Tree Guys, professional arborists
serving Christchurch and the wider Canterbury region, New Zealand.

Static HTML/CSS/JS — no frameworks, no build step. Ready to deploy as-is.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Homepage — hero, trust band, services, why choose us, service areas, quote CTA |
| `services.html` | Overview of all services + how quoting works |
| `tree-removal.html` | Tree Removal Christchurch |
| `tree-hedge-pruning.html` | Tree & Hedge Pruning Christchurch |
| `stump-grinding.html` | Stump Grinding Christchurch |
| `mulch-deliveries.html` | Mulch Deliveries Canterbury |
| `about.html` | About the team, qualifications, insurance, SiteWise certification |
| `areas.html` | Areas covered — Christchurch city & wider Canterbury |
| `contact.html` | Phone, WhatsApp, email + quote request form |
| `404.html` | Not-found page |

## Deploy

The site is plain static files — every host below works without changes.

**cPanel:** upload the contents of this folder (not the folder itself) into
`public_html/` via File Manager or FTP. Add a custom 404 page in cPanel pointing to `/404.html`.

**Netlify / Cloudflare Pages:** drag-and-drop the folder into the dashboard, or connect the repo.
Set the publish directory to this folder's contents.

**GitHub Pages:** push the files to a repo and enable Pages on the main branch.
Update the canonical URLs in each page's `<head>` and `sitemap.xml` if the domain changes.

After deployment, verify `https://www.thetreeguys.co.nz/sitemap.xml` loads,
then submit the sitemap in Google Search Console.

## Contact form setup

The form on `contact.html` works out of the box **without any backend**: when a visitor
submits it, their email app opens with the enquiry details already written, addressed to
thetreeguysnz@outlook.com. Phone, WhatsApp and email links work everywhere.

If you want enquiries to arrive directly in an inbox or dashboard instead (no email app involved),
pick one of these free options and paste the values into the form tag in `contact.html`:

1. **Formspree** (formspree.io) — free tier available:
   `<form id="enquiry-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">`
   and remove the submit handler block in `assets/js/main.js` (marked with a comment).
2. **Netlify Forms** — if deploying to Netlify: add `netlify` to the form tag
   (`<form id="enquiry-form" netlify>`) and enable form notifications in the Netlify dashboard.

The fields are already named and structured for either option — no other changes needed.

## Notes

- All company facts, contact details, services, certifications and photos come from the
  original thetreeguys.co.nz website. No reviews, ratings or statistics were invented.
- Fonts (Barlow & Barlow Condensed, SIL Open Font License) are self-hosted in
  `assets/fonts/` — no external font requests.
- The original logo (`assets/img/logo.png`) and favicon are used unchanged.
- `assets/js/main.js` also handles the mobile menu, scroll reveals and the footer year.
- Edit text directly in the HTML files; site-wide styles are in `assets/css/styles.css`.
