// Simple JS: smooth scroll, mobile menu toggle, highlight on scroll

document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll(".nav-link");
  const mobileToggle = document.getElementById("mobile-toggle");
  const header = document.querySelector(".site-header");
  const root = document.documentElement;
  const mainNav = document.getElementById("main-nav");

  // Smooth scroll
  links.forEach(a => {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;
      target.scrollIntoView({behavior: "smooth", block: "start"});
      // close mobile nav (if open)
      document.body.classList.remove("mobile-nav-open");
    });
  });

  // Mobile toggle
  mobileToggle.addEventListener("click", () => {
    document.body.classList.toggle("mobile-nav-open");
  });

  // Set year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Highlight nav on scroll
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  function onScroll() {
    const scrollPos = window.scrollY + 120;
    for (let s of sections) {
      const top = s.offsetTop;
      const bottom = top + s.offsetHeight;
      const id = s.getAttribute("id");
      const link = document.querySelector('.nav-link[href="#' + id + '"]');
      if (scrollPos >= top && scrollPos < bottom) {
        links.forEach(l => l.classList.remove("active"));
        if (link) link.classList.add("active");
      }
    }
  }
  window.addEventListener("scroll", onScroll);
  onScroll();
});
