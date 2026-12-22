==========================================================
ROTO TANKS — Water Storage Tanks Kenya
E-Commerce Website
README-SETUP (v1.3)
==========================================================

WHAT IS IN THIS BUILD
------------------------------------------
  A premium water-tank catalogue & ordering site:
  22 tank sizes (1,000-24,000 litres) with the
  client's own KES price list, gallons & Ø×H
  dimensions, tier browsing (Household / Family /
  Farm & Estate / Commercial), short-body variants,
  a full price-list table, cart + checkout that
  emails every order to the sales inbox through
  Formspree, a water-vibe loading screen and
  dev-tools blocking.

FILE MAP
------------------------------------------
  index.html      Home: hero, tiers, featured tanks,
                  FULL PRICE LIST table (SEO core),
                  why-Roto, size guide, colours, FAQ,
                  Store + ItemList JSON-LD (all 22
                  products with KES offers)
  shop.html       All 22 tanks, filter chips + sort,
                  per-tank WhatsApp inquire buttons
  cart.html       Review quantities, totals, proceed
                  to checkout (or WhatsApp order)
  checkout.html   Delivery details form -> order ref
                  (RT-XXXXXX) -> emailed to sales via
                  Formspree
  css/styles.css  Design system (ROTO red #ED1B24 /
                  ink / water-blue accents)
  js/script.js    CONFIG + PRODUCTS (22) + cart +
                  shop + checkout logic + protections
  assets/         Logo (official ROTO TANKS brand
                  mark), heroes, lifestyle photos +
                  the official ROTO product shot
                  (products/roto-tank.png) used for ALL 22
                  tanks, drawn to scale by capacity
  icons/          Standard favicon set generated from
                  the ROTO logo: favicon.ico (root),
                  favicon-16x16.png, favicon-32x32.png,
                  apple-touch-icon.png (180),
                  android-chrome-192x192.png,
                  android-chrome-512x512.png,
                  site.webmanifest + og-image.jpg
                  (1200x630 social preview)
  robots.txt      Allow-all
  sitemap.xml     PLACEHOLDER DOMAIN (see below)

DATA NOTE (1,500 LITRES ROW)
------------------------------------------
  The client's price list carried a typo for the
  1,500L row ("133 × 326" - the gallons figure 326
  bled into the height). Verified against the
  current market spec sheet: corrected to
  Ø126 × H133 cm. All other 21 rows match the client
  list exactly. Prices are the client's own.

==========================================================
LIVE CONFIGURATION (already done in this build)
==========================================================

1) PHONE / WHATSAPP NUMBER  *** LIVE ***
   Set to 0729 427 141 in js/script.js -> CONFIG:
      phone:        '+254729427141'  (tel: links)
      phoneDisplay: '0729 427 141'   (shown text)
      whatsapp:     '254729427141'   (wa.me links)
   Every call button, WhatsApp button and float on
   all 4 pages picks it up automatically. WhatsApp
   is the inquiry channel; orders go through the
   checkout.

2) FORMSPREE ORDER EMAIL  *** LIVE ***
   Every checkout order is POSTed to
   https://formspree.io/f/myezrgeq and arrives in
   the inbox labelled 'From Roto-Tanks' (the email
   subject), with the order reference, customer
   details and all line items. To switch the inbox
   later, create a new form on formspree.io and
   change CONFIG.formspree in js/script.js.

3) REAL DOMAIN  *** PENDING ***
   Placeholder "rototanks.example" in sitemap.xml.
   Add the Sitemap line to robots.txt and set
   canonical/og:url tags in the 4 HTML files when
   the domain is known.

IMAGES
------------------------------------------
  v1.2: three more official images from the client:
  - logo.png — the official ROTO TANKS brand mark
    (red plate, white ROTO script + TANKS). Used in
    the loading screen, site header, mobile drawer,
    footer, JSON-LD and the favicon/og-image set.
    NOTE: it has been in the package since v1.0 — if
    it did not show on your hosting, the upload was
    incomplete. Re-upload the FULL package (see
    below) and hard-refresh the browser.
  - hero-2.jpg — the shamba advert (woman pointing
    at two ROTO tanks, "SAVE WATER at your shamba").
    Replaces the old lifestyle photo in Why ROTO.
  - lineup.jpg — the four-size ROTO lineup advert
    (gradient red/white). Now the Colours & Finishes
    band image and the empty-cart illustration.
  v1.1: products/roto-tank.png (all 22 tanks,
  scaled to capacity) and hero-1.jpg (rain-season
  umbrella advert) as described below.

STANDARD FEATURES (the usual rules)
------------------------------------------
  - Loading screen: ROTO logo + tank filling with
    water + droplet, red/water-blue theme
  - Dev-tools blocking: right-click, F12,
    Ctrl+Shift+I/J/C/K, Ctrl+U, Meta+Alt+I/J/C
    blocked with "Content is protected" toast
  - Mobile-first: lazy images, compressed JPEG/PNG
    product shots, preload hero, no
    render-blocking JS libraries, tested at
    1366x768 and 390x844 with zero console errors
  - Cart persists in localStorage
    ("rototanks_cart_v1") across pages
  - All asset URLs are cache-busted (?v=1.3.0)
    so a re-upload always shows fresh files
  - No third-party credits or branding anywhere
    on the site

VERSION HISTORY
------------------------------------------
  v1.3 (this build): MortApps credit removed
  from loader, footer, drawer and console;
  checkout orders now emailed through Formspree
  (labelled 'From Roto-Tanks'); live contacts
  (0729 427 141) wired through every button;
  standard favicon set generated from the logo
  (favicon.ico, 16/32, apple-touch, android
  192/512, site.webmanifest); em dashes removed
  from all copy.

  v1.2: official ROTO TANKS logo
  wired through loader/header/drawer/footer with
  hard cache-busting; shamba woman advert in Why
  ROTO; four-size lineup advert in Colours &
  Finishes + empty cart. IMPORTANT: upload the
  FULL package — the logo and several assets
  were missing from partial uploads.

  v1.1: all tank cards + tier cards + cart thumbs
  use the official ROTO product photo, scaled to
  capacity; hero background swapped to the
  rain-season umbrella advert.

  v1.0: initial release, 22 tanks,
  full price list, tiered shop, cart + checkout +
  WhatsApp ordering, placeholder contacts pending
  the client's number.
