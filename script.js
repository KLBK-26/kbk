/* ── NAVIGATION ────────────────────────── */
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".primary-nav a");

if (header && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ── FAQ ACCORDION ─────────────────────── */
const faqItems = document.querySelectorAll(".faq-list details");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.removeAttribute("open");
    });
  });
});

/* ── COOKIE BANNER ─────────────────────── */
(function () {
  if (localStorage.getItem("kbk_cookie_notice")) return;

  var banner = document.createElement("div");
  banner.className = "cookie-banner";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-label", "Cookie notice");
  banner.innerHTML = [
    '<div class="cookie-banner-inner">',
    '<p>This site uses cookies to improve your experience. <a href="/privacy.html">Learn more</a></p>',
    '<div class="cookie-banner-actions">',
    '<button class="button cookie-accept">Got it</button>',
    '<button class="button button--secondary cookie-decline">Decline</button>',
    '</div>',
    '</div>'
  ].join("");
  document.body.appendChild(banner);

  function dismissBanner(accepted) {
    localStorage.setItem("kbk_cookie_notice", accepted ? "accepted" : "declined");
    banner.classList.add("cookie-banner--hiding");
    setTimeout(function () { banner.remove(); }, 400);
  }

  banner.querySelector(".cookie-accept").addEventListener("click", function () { dismissBanner(true); });
  banner.querySelector(".cookie-decline").addEventListener("click", function () { dismissBanner(false); });
})();
