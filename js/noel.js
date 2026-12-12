/* ============================================
   MAIN LINE BOUNCE - MAQUETTE NOEL V2
   Décorations légères, chargées uniquement par noel.html
   ============================================ */
(function () {
  "use strict";

  function addSnow() {
    var layer = document.querySelector(".snowfall");
    if (!layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
  }

  function addSantaHat() {
    var logo = document.querySelector(".site-header .logo");
    if (!logo || logo.querySelector(".santa-hat")) return;

    logo.classList.add("has-santa-hat");

    var hat = document.createElement("span");
    hat.className = "santa-hat";
    hat.setAttribute("aria-hidden", "true");
    hat.innerHTML =
      '<svg viewBox="0 0 64 52" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
          '<linearGradient id="noelHatRed" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#b91c1c"/>' +
            '<stop offset="1" stop-color="#7f1d1d"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<path d="M12 40 C 10 24 24 8 44 8 C 52 8 58 14 56 22 C 54 30 40 34 30 40 Z" fill="url(#noelHatRed)"/>' +
        '<path d="M12 40 C 10 24 24 8 44 8 C 52 8 58 14 56 22 C 54 30 40 34 30 40 Z" fill="none" stroke="#7f1d1d" stroke-width="1" opacity=".45"/>' +
        '<path d="M8 38 C 20 32 44 32 58 38 C 50 44 22 44 8 38 Z" fill="#fff8ef"/>' +
        '<path d="M8 38 C 20 32 44 32 58 38 C 50 44 22 44 8 38 Z" fill="none" stroke="#e8d9c6" stroke-width="1"/>' +
        '<circle cx="56" cy="18" r="7" fill="#fff8ef"/>' +
        '<circle cx="56" cy="18" r="7" fill="none" stroke="#e8d9c6" stroke-width="1"/>' +
        '<path d="M14 38 C 24 34 40 34 52 38" fill="none" stroke="#d6a84f" stroke-width="1.2" opacity=".55"/>' +
      "</svg>";

    logo.appendChild(hat);
  }

  function addFooterNote() {
    var brand = document.querySelector(".site-footer .footer-brand");
    if (!brand || brand.querySelector(".holiday-footer-note")) return;

    var note = document.createElement("p");
    note.className = "holiday-footer-note";
    note.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5l-15.6 11"/>' +
        '<path d="m9 4 3 3 3-3M9 20l3-3 3 3"/>' +
      "</svg>" +
      "<span>Happy holidays from the Main Line Bounce family. Book early for December weekends.</span>";
    brand.appendChild(note);
  }

  function decoratePromo() {
    var banner = document.querySelector('.promo-banner[data-banner="home"]');
    if (!banner) return;

    var title = banner.querySelector(".promo-title");
    if (!title || !title.textContent.trim()) return;
    if (banner.dataset.noelApplied === "1") return;

    var text = banner.querySelector(".promo-text");
    var sub = banner.querySelector(".promo-sub");
    var button = banner.querySelector(".promo-btn");

    if (text) {
      text.textContent = "";
      text.style.display = "none";
    }
    title.textContent = "Book your holiday party for December weekends";
    if (sub) sub.textContent = "Inflatables, silent disco, photo booths and add-ons, delivered and set up.";
    if (button) {
      button.textContent = "Plan my party";
      button.href = "inflatables.html";
    }

    banner.dataset.noelApplied = "1";
  }

  function watchPromo() {
    var banner = document.querySelector('.promo-banner[data-banner="home"]');
    if (!banner) return;

    decoratePromo();

    var observer = new MutationObserver(function () {
      decoratePromo();
      if (banner.dataset.noelApplied === "1") observer.disconnect();
    });

    observer.observe(banner, { childList: true, subtree: true, characterData: true });
  }

  function init() {
    addSnow();
    addSantaHat();
    addFooterNote();
    watchPromo();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
