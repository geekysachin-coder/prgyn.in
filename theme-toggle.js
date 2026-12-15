(function () {
  var STORAGE_KEY = "prgyn_ivory_dark_v13";

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return "light";
  }

  function syncIframes(theme) {
    document.querySelectorAll("iframe").forEach(function (fr) {
      try {
        if (fr.contentDocument && fr.contentDocument.documentElement) {
          fr.contentDocument.documentElement.setAttribute("data-theme", theme);
        }
      } catch (e) {}
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}
    syncIframes(theme);

    var btn = document.getElementById("prgynThemeToggle");
    if (btn) {
      btn.innerHTML =
        theme === "dark"
          ? "<span>☀</span><span>Warm Ivory</span>"
          : "<span>🌙</span><span>Dark Mode</span>";
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to Warm Ivory Light Mode" : "Switch to Sheryians Dark Mode"
      );
    }
  }

  document.documentElement.setAttribute("data-theme", getSavedTheme());

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("prgynThemeToggle")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "prgynThemeToggle";
      btn.className = "prgyn-theme-toggle";
      btn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
      document.body.appendChild(btn);
    }
    applyTheme(getSavedTheme());

    document.querySelectorAll("iframe").forEach(function (fr) {
      fr.addEventListener("load", function () {
        syncIframes(getSavedTheme());
      });
    });
  });

  window.prgynGetTheme = getSavedTheme;
})();
