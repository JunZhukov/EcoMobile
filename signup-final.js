/**
 * EcoTrack Mobile intro — splash + page exit (no audio; matches mobile shell).
 */
(function mobileIntro() {
  "use strict";

  const pageBody = document.body;
  const splashScreen = document.getElementById("splashScreen");
  const splashLogo = document.getElementById("splashLogo");
  const EXIT_MS = 480;

  function navigateWithTransition(event) {
    const target = event.currentTarget;
    if (!(target instanceof HTMLAnchorElement)) return;
    const destination = target.getAttribute("href");
    if (!destination || destination.startsWith("#")) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    event.preventDefault();
    pageBody.classList.add("page-exit");
    window.setTimeout(() => {
      window.location.href = destination;
    }, EXIT_MS);
  }

  function bindExitLinks() {
    document.querySelectorAll('a[href*="login.html"]').forEach((link) => {
      link.addEventListener("click", navigateWithTransition);
    });
  }

  function runIntroSequence() {
    if (!pageBody || !splashScreen) {
      pageBody?.classList.remove("intro-preload");
      pageBody?.classList.add("intro-ready");
      bindExitLinks();
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      pageBody.classList.remove("intro-preload");
      pageBody.classList.add("intro-ready");
      splashScreen.remove();
      bindExitLinks();
      return;
    }

    requestAnimationFrame(() => {
      splashScreen.classList.add("play");
      if (splashLogo) splashLogo.classList.add("is-animating");
    });

    window.setTimeout(() => {
      pageBody.classList.remove("intro-preload");
      pageBody.classList.add("intro-ready");
    }, 1600);

    window.setTimeout(() => {
      splashScreen.remove();
      bindExitLinks();
    }, 2400);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runIntroSequence);
  } else {
    runIntroSequence();
  }
})();
