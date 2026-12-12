/* ============================================
   MAIN LINE BOUNCE - MAQUETTE NOEL
   Décorations légères, chargées uniquement par noel.html
   ============================================ */
(function () {
  "use strict";

  function addSnow() {
    var layer = document.querySelector(".snowfall");
    if (!layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var count = window.innerWidth < 700 ? 18 : 34;
    var fragment = document.createDocumentFragment();

    for (var i = 0; i < count; i += 1) {
      var flake = document.createElement("span");
      flake.className = "snowflake";
      flake.style.setProperty("--snow-size", (3 + Math.random() * 5).toFixed(1) + "px");
      flake.style.setProperty("--snow-left", (Math.random() * 100).toFixed(2) + "%");
      flake.style.setProperty("--snow-duration", (8 + Math.random() * 10).toFixed(1) + "s");
      flake.style.setProperty("--snow-delay", (-Math.random() * 18).toFixed(1) + "s");
      flake.style.setProperty("--snow-opacity", (0.3 + Math.random() * 0.45).toFixed(2));
      flake.style.setProperty("--snow-drift", (Math.random() * 44 - 22).toFixed(0) + "px");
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
        '<path d="M12 40 C 10 24 24 8 44 8 C 52 8 58 14 56 22 C 54 30 40 34 30 40 Z" fill="#c62828"/>' +
        '<path d="M8 38 C 20 32 44 32 58 38 C 50 44 22 44 8 38 Z" fill="#fff8ef"/>' +
        '<circle cx="56" cy="18" r="7" fill="#fff8ef"/>' +
        '<path d="M14 38 C 24 34 40 34 52 38" fill="none" stroke="#f5c542" stroke-width="1.5" opacity="0.65"/>' +
      "</svg>";

    logo.appendChild(hat);
  }

  function addFooterNote() {
    var brand = document.querySelector(".site-footer .footer-brand");
    if (!brand || brand.querySelector(".holiday-footer-note")) return;

    var note = document.createElement("p");
    note.className = "holiday-footer-note";
    note.textContent = "🎄 Happy holidays from the Main Line Bounce family. Book early for December weekends.";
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

    if (text) text.textContent = "🎄 HOLIDAY PARTY SEASON 🎄";
    title.textContent = "Book your holiday party before December weekends fill up";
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
