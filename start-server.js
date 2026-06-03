// EcoTrack mobile data layer — thin wrapper around the existing backend.
// Reuses the same localStorage keys as the desktop web app so AI, charts,
// and gamification can keep working without changes.

(function mobileEcoApi() {
  "use strict";

  const TOKEN_KEY = "ecotrack:authToken";
  const USER_KEY = "ecotrack:user";

  const PROTECTED_PAGES = new Set([
    "EcoTrackMobile.html",
    "settings.html",
  ]);

  const THEME_KEY = "ecotrack:theme";
  const NOTIF_KEY = "ecotrack:notifPrefs";

  const AUTH_PAGES = new Set([
    "login.html",
    "SignUp.html",
    "SignUp-2.html",
    "SignUp-3.html",
    "SignUp-4.html",
    "SignUp-5.html",
    "SignUp-6.html",
    "terms.html",
    "privacy.html",
  ]);

  /** Current HTML filename from the URL (e.g. "EcoTrackMobile.html"). */
  function pageName() {
    const path = window.location.pathname || "";
    const parts = path.split("/");
    return parts[parts.length - 1] || "";
  }

  function isLoggedIn() {
    try {
      return Boolean(localStorage.getItem(TOKEN_KEY));
    } catch (_) {
      return false;
    }
  }

  function getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || "";
    } catch (_) {
      return "";
    }
  }

  function getUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  /** Apply server-stored theme and notification prefs to local storage. */
  function applyUserPrefs(user) {
    if (!user) return;
    if (user.theme && window.EcoTheme) {
      window.EcoTheme.set(user.theme);
    } else if (user.theme) {
      try {
        localStorage.setItem(THEME_KEY, user.theme);
      } catch (_) {}
      document.documentElement.setAttribute("data-theme", user.theme === "dark" ? "dark" : "light");
    }
    if (user.notifPrefs && typeof user.notifPrefs === "object") {
      try {
        localStorage.setItem(NOTIF_KEY, JSON.stringify(user.notifPrefs));
      } catch (_) {}
    }
  }

  /** Persist auth token and user profile after login or register. */
  function setSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    applyUserPrefs(user);
  }

  /** Log out — remove token and user from localStorage. */
  function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  /**
   * Authenticated fetch wrapper — attaches Bearer token and parses JSON errors.
   * Throws an Error with .status and .code when the response is not ok.
   */
  async function apiFetch(path, options) {
    const headers = { ...(options && options.headers) };
    if (!(options && options.body instanceof FormData)) {
      headers["Content-Type"] = headers["Content-Type"] || "application/json";
    }
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(path, { ...(options || {}), headers });
    let data = null;
    try {
      data = await res.json();
    } catch (_) {
      data = null;
    }
    if (!res.ok) {
      const err = new Error((data && data.message) || res.statusText || "Request failed");
      err.status = res.status;
      err.code = data && data.error;
      throw err;
    }
    return data;
  }

  async function login(email, password) {
    const data = await apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setSession(data.token, data.user);
    return data;
  }

  async function register(emailOrPayload, username, password, displayName) {
    const body =
      typeof emailOrPayload === "object" && emailOrPayload !== null
        ? {
            email: emailOrPayload.email,
            username: emailOrPayload.username,
            password: emailOrPayload.password,
            displayName: emailOrPayload.displayName || emailOrPayload.username,
          }
        : {
            email: emailOrPayload,
            username,
            password,
            displayName: displayName || username,
          };

    const data = await apiFetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    });
    setSession(data.token, data.user);
    return data;
  }

  async function fetchActivityLogs() {
    return apiFetch("/api/activity-logs", { method: "GET" });
  }

  async function createActivityLog(log) {
    return apiFetch("/api/activity-logs", {
      method: "POST",
      body: JSON.stringify(log),
    });
  }

  async function deleteActivityLog(clientId) {
    return apiFetch(`/api/activity-logs/${encodeURIComponent(clientId)}`, {
      method: "DELETE",
    });
  }

  async function fetchGamification() {
    return apiFetch("/api/gamification", { method: "GET" });
  }

  async function updateGamification(gamification) {
    return apiFetch("/api/gamification", {
      method: "PUT",
      body: JSON.stringify({ gamification }),
    });
  }

  async function rewardXp(xp) {
    return apiFetch("/api/gamification/reward", {
      method: "POST",
      body: JSON.stringify({ xp }),
    });
  }

  async function updateProfile(patch) {
    if (!isLoggedIn()) return null;
    const data = await apiFetch("/api/me", {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    if (data && data.user) {
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      applyUserPrefs(data.user);
    }
    return data;
  }

  async function resetProgress() {
    if (!isLoggedIn()) return null;
    return apiFetch("/api/me/reset-progress", { method: "POST" });
  }

  /**
   * Simple client-side route guard:
   * - Logged-out users on protected pages → login.html
   * - Logged-in users on auth pages → EcoTrackMobile.html
   */
  function guardRoute() {
    const name = pageName();
    const loggedIn = isLoggedIn();
    if (PROTECTED_PAGES.has(name) && !loggedIn) {
      window.location.replace("login.html");
    } else if (AUTH_PAGES.has(name) && loggedIn) {
      window.location.replace("EcoTrackMobile.html");
    }
  }

  // Run immediately on load for simple protection.
  try {
    guardRoute();
  } catch (_) {}

  window.EcoMobileApi = {
    isLoggedIn,
    getUser,
    getToken,
    login,
    register,
    fetchActivityLogs,
    createActivityLog,
    deleteActivityLog,
    fetchGamification,
    updateGamification,
    rewardXp,
    updateProfile,
    resetProgress,
    applyUserPrefs,
    clearSession,
  };

  window.EcoApi = window.EcoMobileApi;
})();

