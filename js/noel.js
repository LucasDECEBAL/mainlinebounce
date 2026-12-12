/* ============================================
   MAIN LINE BOUNCE - COUCHE NOEL SITE-WIDE
   Active sur toutes les pages publiques, sauf admin.
   ============================================ */
(function () {
  "use strict";

  /* Passez à false pour désactiver la couche Noël sur les pages publiques. */
  var NOEL_ENABLED = true;
  if (!NOEL_ENABLED) return;

  var SOBER_PAGES = ["checkout", "success", "privacy", "404"];

  var PHONE_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"></path>' +
    "</svg>";

  var CART_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="9" cy="21" r="1"></circle>' +
      '<circle cx="20" cy="21" r="1"></circle>' +
      '<path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"></path>' +
    "</svg>";

  var GIFT_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20 12v9H4v-9"></path>' +
      '<path d="M2 7h20v5H2z"></path>' +
      '<path d="M12 22V7"></path>' +
      '<path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7Z"></path>' +
      '<path d="M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z"></path>' +
    "</svg>";

  var CALENDAR_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="3" y="5" width="18" height="16" rx="2"></rect>' +
      '<path d="M16 3v4M8 3v4M3 11h18"></path>' +
      '<path d="M8 15h.01M12 15h.01M16 15h.01"></path>' +
    "</svg>";

  var ARROW_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 12h14M13 6l6 6-6 6"></path>' +
    "</svg>";

  var SNOWFLAKE_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5l-15.6 11"></path>' +
      '<path d="m9 4 3 3 3-3M9 20l3-3 3 3"></path>' +
    "</svg>";

  var CHECK_SVG =
    '<svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<path d="m8.5 12 2.5 2.5 4.5-5"></path>' +
    "</svg>";

  var VAN_SVG =
    '<svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 16V7a1 1 0 0 1 1-1h9v10"></path>' +
      '<path d="M13 10h4l4 4v2h-8"></path>' +
      '<circle cx="7" cy="17" r="2"></circle>' +
      '<circle cx="17" cy="17" r="2"></circle>' +
    "</svg>";

  var INDOOR_SVG =
    '<svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="m3 11 9-8 9 8"></path>' +
      '<path d="M5 10v10h14V10"></path>' +
      '<path d="M10 20v-5h4v5"></path>' +
    "</svg>";

  var SPRIG_SVG =
    '<svg class="holiday-sprig" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M32 58V14"></path>' +
      '<path d="M32 28c-8 0-14-5-16-12 8 0 14 5 16 12Z"></path>' +
      '<path d="M32 38c8 0 14-5 16-12-8 0-14 5-16 12Z"></path>' +
      '<path d="M32 46c-7 0-12-4-14-10 7 0 12 4 14 10Z"></path>' +
      '<path d="M32 20c6 0 11-4 13-9-6 0-11 4-13 9Z"></path>' +
    "</svg>";

  var HAT_SVG =
    '<svg viewBox="0 0 64 52" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<linearGradient id="noelHatRed" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="#b91c1c"/>' +
          '<stop offset="1" stop-color="#7f1d1d"/>' +
        "</linearGradient>" +
      "</defs>" +
      '<path d="M12 40 C 10 24 24 8 44 8 C 52 8 58 14 56 22 C 54 30 40 34 30 40 Z" fill="url(#noelHatRed)"/>' +
      '<path d="M12 40 C 10 24 24 8 44 8 C 52 8 58 14 56 22 C 54 30 40 34 30 40 Z" fill="none" stroke="#7f1d1d" stroke-width="1" opacity=".45"/>' +
      '<path d="M8 38 C 20 32 44 32 58 38 C 50 44 22 44 8 38 Z" fill="#fff8ef"/>' +
      '<path d="M8 38 C 20 32 44 32 58 38 C 50 44 22 44 8 38 Z" fill="none" stroke="#e8d9c6" stroke-width="1"/>' +
      '<circle cx="56" cy="18" r="7" fill="#fff8ef"/>' +
      '<circle cx="56" cy="18" r="7" fill="none" stroke="#e8d9c6" stroke-width="1"/>' +
      '<path d="M14 38 C 24 34 40 34 52 38" fill="none" stroke="#d6a84f" stroke-width="1.2" opacity=".55"/>' +
    "</svg>";

  var FEATURES_HTML =
    '<div class="feature-badge">' + INDOOR_SVG + "<span>Indoor setups</span></div>" +
    '<div class="feature-badge">' + CHECK_SVG + "<span>Certified</span></div>" +
    '<div class="feature-badge">' + VAN_SVG + "<span>Delivery &amp; setup</span></div>";

  var CTA_HTML =
    SPRIG_SVG +
    "<strong>Your room is the venue.</strong>" +
    "<p>Tell us the space and we'll match the right setup: basement, gym, hall or office. We check door width, ceiling height and floor before the date.</p>" +
    '<a href="inflatables.html" class="btn holiday-btn">Plan my holiday party' + ARROW_SVG + "</a>";

  var PROMO_ICON_HTML = '<span class="promo-icon" aria-hidden="true">' + CALENDAR_SVG + "</span>";

  var PROMO_COPY = {
    "index": {
      title: "Holiday parties, indoors",
      sub: "Inflatables, silent disco and photo booths, set up inside.",
      cta: "Plan my holiday party",
      href: "inflatables.html",
    },
    "inflatables": {
      title: "Holiday parties, indoors",
      sub: "Bounce houses and combos, set up inside.",
      cta: "Call now",
      href: "tel:2674053125",
    },
    "silent-disco": {
      title: "Silent disco, indoors",
      sub: "Dance floor and wireless headsets, set up inside.",
      cta: "See packages",
      href: "#catalog-root",
    },
    "photo-booths": {
      title: "Photo booths, indoors",
      sub: "Unlimited prints and props, set up inside.",
      cta: "See the booth",
      href: "#catalog-root",
    },
    "add-ons": {
      title: "Complete your party",
      sub: "Tents, tables, chairs and extras, delivered and set up.",
      cta: "Shop add-ons",
      href: "#catalog-root",
    },
    "product": {
      title: "Holiday parties, indoors",
      sub: "Add this rental to your indoor setup.",
      cta: "View cart",
      href: "cart.html",
    },
    "cart": {
      title: "Your holiday setup",
      sub: "Review your rentals, then pick your date at checkout.",
      cta: "Checkout",
      href: "checkout.html",
    },
    "checkout": {
      title: "Book your holiday party",
      sub: "Choose your date and pay securely online.",
      cta: "Need help? Call us",
      href: "tel:2674053125",
    },
    "success": {
      title: "Your holiday party is booked",
      sub: "We will confirm the details and see you on the day.",
      cta: "Back to home",
      href: "index.html",
    },
    "faq": {
      title: "Holiday party questions",
      sub: "Indoor setups, delivery, weather and booking, answered.",
      cta: "Plan my holiday party",
      href: "inflatables.html",
    },
    "about": {
      title: "Holiday parties, indoors",
      sub: "Meet the crew behind your Main Line party rentals.",
      cta: "Browse rentals",
      href: "inflatables.html",
    },
    "blog": {
      title: "Holiday party ideas",
      sub: "Indoor setups, party tips and rental guides from the Main Line.",
      cta: "Plan my holiday party",
      href: "inflatables.html",
    },
    "blog-post": {
      title: "Holiday party ideas",
      sub: "Indoor setups, party tips and rental guides from the Main Line.",
      cta: "Browse rentals",
      href: "inflatables.html",
    },
    "privacy": {
      title: "Your data, kept simple",
      sub: "How we handle booking details and cookies.",
      cta: "Back to home",
      href: "index.html",
    },
    "404": {
      title: "This page took a snow day",
      sub: "The page you wanted is not here, but the party is still on.",
      cta: "Back to home",
      href: "index.html",
    },
    "big-fun-xl": {
      title: "Big and Fun XL, indoors",
      sub: "Our biggest bounce house, set up inside this winter.",
      cta: "Book this rental",
      href: "inflatables.html",
    },
    "combo-special-1": {
      title: "Combo specials, indoors",
      sub: "Two inflatables in one bundle, set up inside this winter.",
      cta: "See combos",
      href: "inflatables.html",
    },
    "combo-special-2": {
      title: "Combo specials, indoors",
      sub: "Two inflatables in one bundle, set up inside this winter.",
      cta: "See combos",
      href: "inflatables.html",
    },
    "dolphin-slide": {
      title: "Water Slide, indoors",
      sub: "Plan a warm-weather party with our water slide.",
      cta: "Browse rentals",
      href: "inflatables.html",
    },
    "foam-machine": {
      title: "Foam Machine, indoors",
      sub: "Turn any room into a foam party this winter.",
      cta: "Browse add-ons",
      href: "add-ons.html",
    },
    "magic-castle": {
      title: "Magic Castle, indoors",
      sub: "A classic bounce house, set up inside this winter.",
      cta: "Book this rental",
      href: "inflatables.html",
    },
    "slip-and-slide": {
      title: "Slip and Slide",
      sub: "Save it for the warm weather. Browse indoor rentals for winter.",
      cta: "Browse rentals",
      href: "inflatables.html",
    },
    "superhero-combo": {
      title: "Super Hero Combo, indoors",
      sub: "Action-packed bouncing, set up inside this winter.",
      cta: "Book this rental",
      href: "inflatables.html",
    },
    "tropical-paradise": {
      title: "Tropical Paradise, indoors",
      sub: "Bring the island vibe inside this winter.",
      cta: "Book this rental",
      href: "inflatables.html",
    },
    "default": {
      title: "Holiday parties, indoors",
      sub: "Inflatables, silent disco and photo booths, set up inside.",
      cta: "Plan my holiday party",
      href: "inflatables.html",
    },
  };

  function pageName() {
    var parts = window.location.pathname.split("/");
    var name = (parts[parts.length - 1] || "").toLowerCase();
    return name.replace(/\.html$/, "");
  }

  function isSober() {
    return document.body.hasAttribute("data-noel-sober") || SOBER_PAGES.indexOf(pageName()) !== -1;
  }

  function promoCopyForPage() {
    var name = pageName();
    if (name === "" || name === "noel") name = "index";
    return PROMO_COPY[name] || PROMO_COPY.default;
  }

  function addBodyClass() {
    document.body.classList.add("noel");
    if (isSober()) document.body.classList.add("noel-sober");
  }

  function addSnow() {
    if (document.querySelector(".snowfall")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var layer = document.createElement("div");
    layer.className = "snowfall";
    layer.setAttribute("aria-hidden", "true");

    var count = window.innerWidth < 700 ? 14 : 24;
    var fragment = document.createDocumentFragment();

    for (var i = 0; i < count; i += 1) {
      var flake = document.createElement("span");
      flake.className = "snowflake";
      flake.style.setProperty("--snow-size", (2.5 + Math.random() * 4).toFixed(1) + "px");
      flake.style.setProperty("--snow-left", (Math.random() * 100).toFixed(2) + "%");
      flake.style.setProperty("--snow-duration", (10 + Math.random() * 8).toFixed(1) + "s");
      flake.style.setProperty("--snow-delay", (-Math.random() * 18).toFixed(1) + "s");
      flake.style.setProperty("--snow-opacity", (0.25 + Math.random() * 0.4).toFixed(2));
      flake.style.setProperty("--snow-drift", (Math.random() * 32 - 16).toFixed(0) + "px");
      fragment.appendChild(flake);
    }

    layer.appendChild(fragment);
    document.body.insertBefore(layer, document.body.firstChild);
  }

  function addGarland() {
    if (document.querySelector(".holiday-garland")) return;
    var header = document.querySelector(".site-header");
    if (!header) return;

    var garland = document.createElement("div");
    garland.className = "holiday-garland";
    garland.setAttribute("aria-hidden", "true");
    header.insertAdjacentElement("afterend", garland);
  }

  function addSantaHat() {
    var logo = document.querySelector(".site-header .logo");
    if (!logo || !logo.querySelector("img") || logo.querySelector(".santa-hat")) return;

    logo.classList.add("has-santa-hat");
    var hat = document.createElement("span");
    hat.className = "santa-hat";
    hat.setAttribute("aria-hidden", "true");
    hat.innerHTML = HAT_SVG;
    logo.appendChild(hat);
  }

  function addHeaderIcons() {
    var phoneIcon = document.querySelector(".site-header .phone-icon");
    if (phoneIcon && !phoneIcon.querySelector("svg")) {
      phoneIcon.innerHTML = PHONE_SVG;
    }

    var cartLink = document.querySelector(".site-header .cart-link");
    if (cartLink && !cartLink.querySelector("svg")) {
      var badge = cartLink.querySelector(".cart-badge");
      while (cartLink.firstChild) cartLink.removeChild(cartLink.firstChild);
      cartLink.insertAdjacentHTML("afterbegin", CART_SVG);
      if (badge) cartLink.appendChild(badge);
    }

    var footerCta = document.querySelector(".site-footer .footer-cta");
    if (footerCta && !footerCta.querySelector("svg")) {
      var number = footerCta.textContent.replace("📞", "").trim();
      footerCta.innerHTML = PHONE_SVG + " " + number;
    }
  }

  function addVibeArrows() {
    document.querySelectorAll('.vibe-cta > span[aria-hidden="true"]').forEach(function (span) {
      if (span.textContent.trim() === "→") {
        span.outerHTML = ARROW_SVG;
      }
    });
  }

  function addHeroExperience() {
    var heroContent = document.querySelector(".hero-content");
    if (!heroContent) return;

    var h1 = heroContent.querySelector("h1");
    if (h1) h1.textContent = "Holiday parties, indoors.";

    var subtitle = heroContent.querySelector(".hero-subtitle");
    if (subtitle) {
      subtitle.textContent = "Rain, snow or a frozen yard? We bring the bounce house, silent disco or photo booth inside your home, school, church or office, and set it up across the Main Line.";
    }

    document.title = "Holiday Party Rentals, Indoors | Main Line Bounce";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Indoor holiday party rentals on the Main Line: bounce houses, silent disco and photo booths, delivered and set up inside.");
    }

    var features = heroContent.querySelector(".hero-features");
    if (features && !features.querySelector(".feature-icon")) {
      features.innerHTML = FEATURES_HTML;
    }

    if (!heroContent.querySelector(".holiday-cta")) {
      var cta = document.createElement("div");
      cta.className = "holiday-cta";
      cta.innerHTML = CTA_HTML;
      if (features) features.insertAdjacentElement("afterend", cta);
      else heroContent.appendChild(cta);
    }
  }

  function addPromoIcons() {
    document.querySelectorAll(".promo-banner").forEach(function (banner) {
      if (banner.querySelector(".promo-icon")) return;
      banner.insertAdjacentHTML("beforeend", PROMO_ICON_HTML);
    });
  }

  function ensurePromoBanner() {
    var existing = document.querySelector(".promo-banner");
    if (existing) return existing;

    var header = document.querySelector(".site-header");
    if (!header) return null;

    var banner = document.createElement("div");
    banner.className = "promo-banner";
    banner.setAttribute("data-banner", pageName() || "index");
    banner.innerHTML =
      '<span class="promo-text"></span>' +
      '<strong class="promo-title"></strong>' +
      '<span class="promo-sub"></span>' +
      '<a href="#" class="promo-btn"></a>';

    var anchor = document.querySelector(".holiday-garland") || header;
    anchor.insertAdjacentElement("afterend", banner);
    return banner;
  }

  function decoratePromo() {
    var copy = promoCopyForPage();
    var banner = document.querySelector(".promo-banner[data-banner]");
    if (!banner || !copy) return;

    if (banner.style.display === "none") {
      banner.style.display = "flex";
    }

    var title = banner.querySelector(".promo-title");
    var sub = banner.querySelector(".promo-sub");
    var button = banner.querySelector(".promo-btn");
    var text = banner.querySelector(".promo-text");

    var textHidden = !text || text.style.display === "none" || !text.textContent;

    if (textHidden &&
        title && title.textContent === copy.title &&
        sub && sub.textContent === copy.sub &&
        button && button.textContent === copy.cta) {
      return;
    }

    if (text) {
      text.textContent = "";
      text.style.display = "none";
    }
    if (title) title.textContent = copy.title;
    if (sub) {
      sub.textContent = copy.sub;
      sub.style.display = "";
    }
    if (button) {
      button.textContent = copy.cta;
      button.href = copy.href;
      button.style.display = "";
    }

    banner.dataset.noelApplied = "1";
    banner.dataset.noelChecked = "1";
  }

  function watchPromo() {
    var banner = document.querySelector(".promo-banner[data-banner]");
    if (!banner) return;

    decoratePromo();

    var observer = new MutationObserver(function () {
      decoratePromo();
    });

    observer.observe(banner, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["style"],
    });

    window.setTimeout(function () {
      observer.disconnect();
    }, 8000);
  }

  function addFooterNote() {
    var brand = document.querySelector(".site-footer .footer-brand");
    if (!brand || brand.querySelector(".holiday-footer-note")) return;

    var note = document.createElement("p");
    note.className = "holiday-footer-note";
    var message = isSober()
      ? "Happy holidays from the Main Line Bounce family."
      : "Happy holidays from the Main Line Bounce family. Indoor setups available all winter.";
    note.innerHTML = SNOWFLAKE_SVG + "<span>" + message + "</span>";
    brand.appendChild(note);
  }

  function addFooterButton() {
    var button = document.querySelector(".site-footer .footer-contact .btn");
    if (!button || button.classList.contains("footer-book-btn")) return;

    button.classList.add("footer-book-btn");
    if (!isSober()) {
      button.insertAdjacentHTML("beforeend", GIFT_SVG);
    }
  }

  function init() {
    addBodyClass();
    addSnow();
    addGarland();
    addSantaHat();
    addHeaderIcons();
    addVibeArrows();
    addHeroExperience();
    ensurePromoBanner();
    addPromoIcons();
    addFooterNote();
    addFooterButton();
    watchPromo();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
