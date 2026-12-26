# Emad Store — interactive storefront concept
Arabic RTL, mobile-first static site. Product content, images, prices, availability and checkout are demonstrations only. No payment or real orders; cart, wishlist and theme live locally in the browser. Open dist/index.html or deploy the tracked dist build.

## Version 2
- Dedicated department collection landing, independent product listings, and help/about/contact/delivery/privacy pages.
- Three-step checkout with pickup/delivery, payment choice, validation, review, editing, discount and success receipt. The prototype has no real order fulfilment, messaging or payment backend.
- Floating catalogue assistant: local keyword/category/budget recommendations; no external LLM or data transmission.
- Short route transitions and reduced-motion support; locally hosted fonts compressed to WOFF. Mobile checkout action bar and responsive layouts.

## Version 3 — client preview

- Horizontal, full-width department cards.
- Brand-specific Open Graph and Twitter sharing metadata with a 1200 × 630 JPEG cover.
- Production preview: https://emad-store-wasl.vercel.app/
- Deploy the repository branch `emad-store` as a static Vercel project. The `dist` directory is the complete application source/output; there are no build dependencies.

For local testing: `python3 -m http.server 8000 --directory dist`, then open http://localhost:8000/.
