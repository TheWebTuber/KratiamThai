# Kratiam Thai — restaurant website

A complete standalone static website, built with plain HTML, CSS and JavaScript. No server, npm, database, payment handler, or API key needed.

## Preview / publish
1. Open `index.html` in a browser, or upload all files and the `assets` folder to a static host.
2. In your GitHub repository, **back up the existing files first**. Copy this package into the site root (or your Pages publishing folder).
3. Configure GitHub Pages from the appropriate branch/folder. Do not change any existing DNS or email records without the domain owner's approval.
4. Test on a phone and desktop and have the restaurant review the menu, hours, domain and photographs before publishing.

## Menu and ordering
- Menu snapshot based on https://kratiamthai.sitedish.shop/ as retrieved 2026-11-29. The accessible source is cached, not a live feed. 69 entries, 12 categories, including beverages. Menu item labels and prices are from that ordering site; short descriptions and English translations are edited for readability.
- The source shows EUR 0.00 for 11 configurable main dishes; actual option prices were not exposed. They are intentionally shown as "Zie bestelmenu" / "See ordering menu" rather than free or guessed. Confirm availability and prices with the restaurant.
- Source lists Thai affogato and mango sticky rice as sold out on that snapshot; availability is dynamic, so visitors are directed to the live ordering page. No checkout or basket is recreated.
- Address, phone, regular opening hours and allergy information from https://kratiamthai.sitedish.shop/informatie?lang=nl_NL. Holiday hours may vary. All order links use the real ordering site's homepage, not its checkout page, so customers can choose dishes first.
- `menu-data.json` is a convenient reference copy of the snapshot. The displayed menu is static in `index.html` for SEO and no-JavaScript readability; edit both if you update the menu (the JSON is not a runtime dependency).
- No fabricated reviews, awards, Michelin affiliation or chef biography. The site uses an upscale editorial style only.

## Assets and privacy
The botanical SVG and logo mark are original decorative design assets. Dish images reference publicly listed Sitedish image URLs. Those files could not be downloaded/visually verified in this environment, so the website includes artwork fallbacks. For production, obtain permission to use the restaurant's actual photos, save them in `assets`, and replace the remote image URLs in `index.html` with local paths. The current external images may trigger requests to the restaurant's image CDN; there are no analytics or third-party fonts. The language preference is stored locally in the browser. Order and map links open external services when clicked.

The GitHub repository https://github.com/TheWebTuber/KratiamThai.git was not accessible from the working environment, so this is a standalone package, not a commit or merge of its original files. No repository files were changed.

## Files
- `index.html`: all site content, bilingual strings, static menu and Restaurant structured data.
- `styles.css`: responsive layout and print menu.
- `script.js`: category filters, search, language, mobile navigation and optional photo handling.
- `menu-data.json`: reference menu snapshot.
- `assets/mark.svg`, `assets/hero-art.svg`: original design assets.

Before going live, review with the restaurant; confirm current prices, dish options, hours and image permissions. If a custom domain is connected, add the final canonical URL and sitemap for that domain.

## Validation
JavaScript syntax, internal links, and local asset paths were checked. Desktop/mobile layouts and menu filters, search, language switch and navigation were exercised using an inline Chromium preview with external images disabled; live hosting and CDN photos still need verification.
