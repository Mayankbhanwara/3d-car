(() => {
  const SNACKBAR_ID = "uiSnackbar";
  let hideTimer = null;
  const CART_KEY = "cart";

  function ensureSnackbar() {
    let el = document.getElementById(SNACKBAR_ID);
    if (el) return el;
    el = document.createElement("div");
    el.id = SNACKBAR_ID;
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
    return el;
  }

  function labelForTarget(target) {
    if (!target) return "";
    const explicit =
      target.getAttribute?.("data-click-label") ||
      target.getAttribute?.("aria-label") ||
      "";
    if (explicit.trim()) return explicit.trim();

    const text = (target.innerText || target.textContent || "").trim();
    if (text) return text.replace(/\s+/g, " ").slice(0, 80);

    const title = target.getAttribute?.("title") || "";
    if (title.trim()) return title.trim();

    return "";
  }

  function showSnack(message) {
    const el = ensureSnackbar();
    el.textContent = message;
    el.classList.add("show");
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 1200);
  }

  function getCartCount() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  }

  function updateCartCount() {
    const count = getCartCount();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(count);
      el.style.display = count > 0 ? "inline-flex" : "none";
    });
  }

  function shouldIgnore(el) {
    if (!el) return true;
    // ignore typing inputs and checkbox/range etc.
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable) return true;
    return false;
  }

  document.addEventListener(
    "click",
    (e) => {
      const target = e.target?.closest?.("button, a, .btn, [role='button']");
      if (!target || shouldIgnore(target)) return;

      // tiny pressed animation
      target.classList.add("ui-press");
      setTimeout(() => target.classList.remove("ui-press"), 120);

      const label = labelForTarget(target);
      if (label) showSnack(`Selected: ${label}`);
    },
    true
  );

  window.UI = window.UI || {};
  window.UI.updateCartCount = updateCartCount;

  document.addEventListener("DOMContentLoaded", updateCartCount);
  window.addEventListener("storage", (e) => {
    if (e.key === CART_KEY) updateCartCount();
  });
})();

