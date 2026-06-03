/**
 * Center the mobile app in a phone-width column on desktop browsers.
 * The viewport clips to ONE page; the strip slides inside it (no "twin" columns).
 */
:root {
  --mobile-shell-max: 430px;
  --mobile-topbar-height: 60px;
}

/* No document or tab scrollbars — scroll still works via wheel / touch */
.ecotrack-mobile-app,
.ecotrack-mobile-app html {
  overflow: hidden !important;
  height: 100%;
  max-height: 100dvh;
  scrollbar-width: none !important;
  -ms-overflow-style: none;
  scrollbar-gutter: auto !important;
}

.ecotrack-mobile-app::-webkit-scrollbar,
.ecotrack-mobile-app html::-webkit-scrollbar,
.ecotrack-mobile-app body::-webkit-scrollbar {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

.ecotrack-mobile-app .page,
.ecotrack-mobile-app .page.eco-scroll,
.ecotrack-mobile-app #page-rewards {
  scrollbar-width: none !important;
  -ms-overflow-style: none;
  scrollbar-gutter: auto !important;
}

.ecotrack-mobile-app .page::-webkit-scrollbar,
.ecotrack-mobile-app .page.eco-scroll::-webkit-scrollbar,
.ecotrack-mobile-app #page-rewards::-webkit-scrollbar {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

.ecotrack-mobile-app .page::-webkit-scrollbar-button,
.ecotrack-mobile-app .page.eco-scroll::-webkit-scrollbar-button,
.ecotrack-mobile-app #page-rewards::-webkit-scrollbar-button {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

.ecotrack-mobile-app .page::-webkit-scrollbar-track,
.ecotrack-mobile-app .page::-webkit-scrollbar-thumb,
.ecotrack-mobile-app #page-rewards::-webkit-scrollbar-track,
.ecotrack-mobile-app #page-rewards::-webkit-scrollbar-thumb {
  display: none !important;
  background: transparent !important;
}

/* Clip horizontal page strip to a single screen */
.mobile-pages-viewport {
  width: 100%;
  max-width: 100vw;
  height: calc(100dvh - var(--mobile-topbar-height));
  margin-top: var(--mobile-topbar-height);
  min-height: 0;
  overflow: hidden;
  position: relative;
  background: transparent;
}

.pages-container {
  height: 100%;
}

/* Let tab content define scroll height (flex-shrink was clipping Redeem catalog) */
.ecotrack-mobile-app .page > * {
  flex: 0 0 auto;
  width: 100%;
  max-width: 100%;
  min-height: min-content;
}

/* Sprout FAB — sit above bottom nav so it is visible on mobile */
#floating-pet {
  right: 12px;
  bottom: calc(var(--mobile-nav-clearance, 88px) + 12px);
  z-index: 1200;
}

@media (min-width: 481px) {
  .mobile-pages-viewport {
    width: var(--mobile-shell-max);
    max-width: var(--mobile-shell-max);
    margin-left: auto;
    margin-right: auto;
  }

  .topbar {
    left: 50%;
    right: auto;
    width: var(--mobile-shell-max);
    max-width: var(--mobile-shell-max);
    transform: translateX(-50%);
    box-sizing: border-box;
  }

  .pages-container {
    width: calc(var(--mobile-shell-max) * 5);
    margin-left: 0;
  }

  .page {
    width: var(--mobile-shell-max) !important;
    flex: 0 0 var(--mobile-shell-max) !important;
  }

  .nav-holder {
    left: 50%;
    right: auto;
    width: var(--mobile-shell-max);
    max-width: var(--mobile-shell-max);
    transform: translateX(-50%);
  }

  #floating-pet {
    right: calc((100vw - var(--mobile-shell-max)) / 2 + 12px);
  }

  #page-home .mobile-home-dashboard,
  #page-overview .overview-content,
  #page-analytics .m-analytics,
  #page-log .m-log-page,
  #page-rewards .m-redeem-page {
    max-width: 100%;
    width: 100%;
  }
}
