# blf-site-v1

This repo hosts the CSS and JS for the Big Life Financial site, served via jsDelivr for the GHL build.

- assets/site.css
- assets/site.js

## assets/ghl (GHL inner pages)

Scoped CSS and JS for the GHL "Custom JS/HTML" full-page blocks of every page except the homepage.
- blf-site.css: site.css + desk.css (desktop at min-width 1024px), scoped to #blf-page
- blf-tax.css: Tax Strategy page extras (page style + tax-desk.css at min-width 768px), scoped to #blf-page
- blf-site.js: site.js + desk.js + Tax Strategy scripts, scoped to #blf-page, waits up to 10s for GSAP

Blocks pin these files to a commit through jsDelivr. The homepage files (assets/blf-home.css, assets/blf-home.js) are unchanged.
