/**
 * Theme switcher — light/dark.
 *
 * Loaded in <head> WITHOUT `defer` so the stored theme is applied before the
 * first paint. Without that, dark-mode users get a white flash on every page.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "site-theme";

  function storedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      // Private browsing / storage disabled — fall back to the OS preference.
      return null;
    }
  }

  function preferredTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  // Runs immediately, before <body> exists.
  applyTheme(storedTheme() || preferredTheme());

  // Wire the toggle button once the DOM is ready.
  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      var next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";

      applyTheme(next);
      toggle.setAttribute("aria-label", "Switch to " + (next === "dark" ? "light" : "dark") + " theme");

      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (err) {
        /* not fatal — theme just won't persist */
      }
    });
  });
})();
