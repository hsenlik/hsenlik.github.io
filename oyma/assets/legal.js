(function () {
  var THEME_KEY = "oyma_legal_theme";
  var LANG_KEY = "oyma_legal_lang";

  function applyTheme(theme) {
    var normalized = theme === "walnut" ? "walnut" : "linen";
    if (normalized === "walnut") {
      document.documentElement.setAttribute("data-theme", "walnut");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = normalized === "walnut" ? "Warm Linen" : "Warm Walnut";
    }
    try {
      localStorage.setItem(THEME_KEY, normalized);
    } catch (e) {}
  }

  function applyLang(lang, updateUrl) {
    var blocks = document.querySelectorAll(".lang-block[data-lang]");
    if (!blocks.length) return;
    var normalized = lang === "en" ? "en" : "tr";
    document.documentElement.lang = normalized;

    blocks.forEach(function (el) {
      el.hidden = el.getAttribute("data-lang") !== normalized;
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === normalized);
    });

    try {
      localStorage.setItem(LANG_KEY, normalized);
    } catch (e) {}

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", normalized);
        window.history.replaceState({}, "", url.toString());
      } catch (e) {}
    }
  }

  // Initialize theme
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_KEY);
  } catch (e) {}
  if (!savedTheme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    savedTheme = "walnut";
  }
  applyTheme(savedTheme || "linen");

  var toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var isWalnut = document.documentElement.getAttribute("data-theme") === "walnut";
      applyTheme(isWalnut ? "linen" : "walnut");
    });
  }

  // Initialize language (URL query > saved > browser)
  var params = new URLSearchParams(window.location.search);
  var queryLang = params.get("lang");
  var savedLang = null;
  try {
    savedLang = localStorage.getItem(LANG_KEY);
  } catch (e) {}
  var browserLang = (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en";
  var initialLang = queryLang === "tr" || queryLang === "en" ? queryLang : (savedLang || browserLang);
  applyLang(initialLang, false);

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-set-lang"), true);
    });
  });
})();
