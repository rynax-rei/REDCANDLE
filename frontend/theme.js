(() => {
  const KEY = "redcandle-theme";
  const root = document.body;
  const button = document.getElementById("themeToggle");
  let theme = "dark";
  try { theme = localStorage.getItem(KEY) || "dark"; } catch {}
  const apply = () => {
    root.dataset.theme = theme;
    if (!button) return;
    const dark = theme === "dark";
    button.textContent = dark ? "☀ Light mode" : "☾ Dark mode";
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  apply();
  button?.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(KEY, theme); } catch {}
    apply();
  });
})();