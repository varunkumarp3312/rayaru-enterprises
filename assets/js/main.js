/**
 * Shared page behaviour — footer year, scroll reveal.
 */
(function () {
  "use strict";

  /* --- Current year in the footer ----------------------------------------- */

  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* --- Reveal elements as they scroll into view ---------------------------- */

  var revealables = document.querySelectorAll(".reveal");
  if (!revealables.length) return;

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // No IntersectionObserver, or the user asked for less motion: show everything.
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // reveal once, then stop watching
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealables.forEach(function (el) {
    observer.observe(el);
  });
})();
