/**
 * Simple auth utilities for this static site.
 * Auth state is stored by `firebaseauth.js` in localStorage.
 */
(() => {
  const USER_ID_KEY = "loggedInUserId";
  const PROFILE_KEY = "profile";

  function getLoggedInUserId() {
    return localStorage.getItem(USER_ID_KEY);
  }

  function isLoggedIn() {
    const id = getLoggedInUserId();
    return typeof id === "string" && id.trim().length > 0;
  }

  function buildNextUrl() {
    // Keep it relative (works for local dev + static hosting)
    const path = window.location.pathname.split("/").pop() || "boot.html";
    return `${path}${window.location.search || ""}${window.location.hash || ""}`;
  }

  function requireLogin(message = "Please login to continue.") {
    if (isLoggedIn()) return true;
    alert(message);
    const next = encodeURIComponent(buildNextUrl());
    window.location.href = `index.html?next=${next}`;
    return false;
  }

  function logout() {
    localStorage.removeItem(USER_ID_KEY);
    localStorage.removeItem(PROFILE_KEY);
    // keep cart by default; only auth state is cleared
    window.location.href = "index.html";
  }

  function updateNavAuthUI() {
    const loginEl = document.getElementById("navLogin");
    const signupEl = document.getElementById("navSignup");
    const logoutEl = document.getElementById("navLogout");

    const loggedIn = isLoggedIn();
    if (loginEl) loginEl.style.display = loggedIn ? "none" : "";
    if (signupEl) signupEl.style.display = loggedIn ? "none" : "";
    if (logoutEl) logoutEl.style.display = loggedIn ? "" : "none";
  }

  // Expose minimal API
  window.Auth = {
    isLoggedIn,
    requireLogin,
    logout,
    updateNavAuthUI,
  };

  document.addEventListener("DOMContentLoaded", updateNavAuthUI);
})();

