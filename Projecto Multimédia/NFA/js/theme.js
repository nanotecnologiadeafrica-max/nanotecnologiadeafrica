/* ==========================================================================
   NFA — Gestão do Modo Claro / Escuro (theme.js)
   Sincronizado com prefers-color-scheme, localStorage e meta theme-color
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "nfa-theme";
  var META_COLORS = {
    light: "#061831",
    dark: "#050d1c"
  };

  var SUN_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="4.2" />' +
      '<path d="M12 2.5v2.4M12 19.1v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.5 12h2.4M19.1 12h2.4M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7" />' +
    "</svg>";

  var MOON_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z" />' +
    "</svg>";

  function getSavedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      /* Ignora erro se localStorage estiver bloqueado */
    }
  }

  function getPreferredTheme() {
    var saved = getSavedTheme();
    if (saved === "dark" || saved === "light") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function updateMetaThemeColor(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", META_COLORS[theme] || META_COLORS.light);
    }
  }

  function updateButtons(theme) {
    var isDark = theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute(
        "aria-label",
        isDark ? "Mudar para modo claro" : "Mudar para modo escuro"
      );
      var iconWrap = btn.querySelector("[data-theme-icon]");
      if (iconWrap) {
        iconWrap.innerHTML = isDark ? SUN_SVG : MOON_SVG;
      } else {
        btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
      }
      var textWrap = btn.querySelector("[data-theme-label]");
      if (textWrap) {
        textWrap.textContent = isDark ? "Modo Claro" : "Modo Escuro";
      }
    });
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    updateMetaThemeColor(theme);
    updateButtons(theme);
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    var next = current === "dark" ? "light" : "dark";

    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.classList.add("is-switching");
      setTimeout(function () {
        btn.classList.remove("is-switching");
      }, 280);
    });

    applyTheme(next);
    saveTheme(next);
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(getPreferredTheme());

    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", toggleTheme);
    });

    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var listener = function (e) {
        if (!getSavedTheme()) {
          applyTheme(e.matches ? "dark" : "light");
        }
      };
      if (mq.addEventListener) {
        mq.addEventListener("change", listener);
      }
    }
  });
})();
