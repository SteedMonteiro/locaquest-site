(() => {
  const buttons = document.querySelectorAll("[data-set-lang]");
  if (!buttons.length) return;

  const isLegalPage = document.body.dataset.page === "legal";
  const supported = isLegalPage ? ["en", "fr", "all"] : ["en", "fr"];
  const storageKey = isLegalPage ? "locaquest-legal-lang" : "locaquest-lang";

  function getInitialLang() {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param && supported.includes(param)) return param;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && supported.includes(saved)) return saved;
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    if (isLegalPage) return "all";
    const browserLang = (navigator.language || "en").toLowerCase();
    return browserLang.startsWith("fr") ? "fr" : "en";
  }

  function applyLang(lang) {
    const effectiveLang = supported.includes(lang) ? lang : supported[0];
    document.documentElement.lang = effectiveLang === "fr" ? "fr" : "en";

    for (const btn of buttons) {
      const active = btn.dataset.setLang === effectiveLang;
      btn.setAttribute("aria-pressed", String(active));
    }

    const blocks = document.querySelectorAll("[data-lang]");
    for (const el of blocks) {
      const blockLang = el.dataset.lang;
      const visible = effectiveLang === "all" || blockLang === effectiveLang;
      el.hidden = !visible;
    }

    try {
      localStorage.setItem(storageKey, effectiveLang);
    } catch {
      // Ignore storage access errors
    }
  }

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      applyLang(btn.dataset.setLang);
    });
  }

  applyLang(getInitialLang());
})();
