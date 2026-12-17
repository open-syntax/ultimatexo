/**
 * Applies the persisted theme before the first paint.
 *
 * The app uses @heroui/use-theme, which stores the choice under the
 * "heroui-theme" key and always resolves it to a "dark" or "light" class on
 * <html>. Doing the same here, synchronously in <head>, stops the page from
 * rendering in the wrong theme and then snapping to the right one.
 *
 * It lives in its own file rather than inline because the CSP allows only
 * same-origin scripts.
 */
(function () {
  try {
    var stored = localStorage.getItem("heroui-theme");
    var resolved =
      stored === "dark" || stored === "light"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    document.documentElement.classList.add(resolved);
  } catch (error) {
    // localStorage can throw in private mode; the inline CSS is still a
    // reasonable fallback, so rendering must not be blocked.
  }
})();
