(() => {
  const STORAGE_KEY = "theme";
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function getSaved() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function resolveTheme(saved) {
    return saved || (media.matches ? "dark" : "light");
  }

  function applyTheme(saved) {
    const active = resolveTheme(saved);
    root.dataset.theme = active;
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.checked = active !== (media.matches ? "dark" : "light");
    }
  }

  // Apply immediately in <head> before paint to avoid flash
  applyTheme(getSaved());

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const toggle = document.getElementById("theme-toggle");
    applyTheme(getSaved());

    if (toggle) {
      toggle.addEventListener("change", () => {
        const current = root.dataset.theme === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage errors (private mode / quota)
        }
        applyTheme(next);
      });
    }

    window.addEventListener("pageshow", (event) => {
      applyTheme(getSaved());
      if (event.persisted && document.activeElement && document.activeElement.classList.contains("nav-link")) {
        document.activeElement.blur();
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEY) {
        applyTheme(event.newValue === "light" || event.newValue === "dark" ? event.newValue : null);
      }
    });

    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", () => {
        if (!getSaved()) {
          applyTheme(null);
        }
      });
    }
  });
})();
