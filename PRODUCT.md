# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: families with children in the Main Line area of Greater Philadelphia, planning birthday parties, family gatherings, school and church events. Secondary: teens and young adults booking silent disco experiences, and adults organizing holiday or corporate celebrations.

## Product Purpose

Main Line Bounce is a local party rental storefront. Customers browse inflatables, silent disco, photo booths and add-ons, choose a date, build a cart and pay online. The business delivers, sets up and picks up the equipment. Success means more booked dates with less back-and-forth, while the owner manages catalog, pricing, banners, FAQ and bookings from an admin page.

## Positioning

A family-run Main Line rental company that combines a broad party catalog with delivery, setup and pickup, presented through a fast, friendly online booking experience.

## Operating Context

Customers browse on mobile and desktop, often while planning a specific date. They compare categories, check prices and availability, then move to cart and Stripe checkout. The owner updates products, packages, banners, FAQ, media and blocked dates through the CMS. Seasonal campaigns, such as the December holiday push, sit on top of the same catalog and booking flow.

## Capabilities and Constraints

Static HTML, CSS and vanilla JavaScript frontend with no framework or build step. Netlify Functions and Netlify Blobs provide content, bookings, blocked dates and media. Stripe Checkout handles payments; prices are validated server-side from the stored catalog. The site is English-only, mobile-first and must keep working if the content API is unreachable. Existing brand assets, product copy, prices, photos and booking behavior must be preserved in seasonal mockups. The December campaign must not invent availability, discounts or commercial claims.

## Brand Commitments

Main Line Bounce name and logo, playful family-friendly voice, cream background, pink and orange brand palette, rounded cards and real product photography. The existing site identity and content are binding for the holiday version; Christmas is a seasonal layer, not a rebrand.

## Evidence on Hand

Live site at mainlinebounce.com, existing product and category photography, logo files in `images/`, current page copy and CMS defaults in `netlify/functions/site-content.js`, and the existing frontend in `index.html`, `css/style.css`, `js/content.js` and `js/main.js`. No verified testimonials, press coverage or specific December availability data were provided; do not fabricate them.

## Product Principles

- Make the next booking action obvious within the first viewport.
- Show real inventory, real prices and real delivery/setup scope, never invented offers.
- Build trust through cleanliness, safety, delivery and easy human contact.
- Let seasonal campaigns add warmth and urgency without hiding the catalog or slowing the booking path.
- Design mobile-first and keep the experience fast, legible and accessible.

## Accessibility & Inclusion

The existing site is responsive and mobile-first. Preserve keyboard focus, readable contrast, semantic headings and controls, and reduced-motion support. Seasonal motion such as snowfall must remain decorative and must stop under `prefers-reduced-motion`.
