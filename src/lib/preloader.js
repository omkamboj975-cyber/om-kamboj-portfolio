const STORAGE_KEY = "ok-intro-seen";

export function shouldPlayPreloader() {
  if (typeof window === "undefined") return false;

  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
      return false;
    }
  } catch {
    return false;
  }

  // Returning to a deep link should not replay the intro.
  return window.scrollY < 40 && !window.location.hash;
}

export function markPreloaderSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Storage can be unavailable in private browsing — safe to ignore.
  }
}
