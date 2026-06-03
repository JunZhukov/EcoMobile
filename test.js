* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --mobile-nav-bottom: 16px;
  --mobile-nav-height: 60px;
  /* Space reserved so scrollable content clears the floating nav + home indicator */
  --mobile-nav-clearance: calc(
    var(--mobile-nav-bottom) + var(--mobile-nav-height) + 28px + env(safe-area-inset-bottom, 0px)
  );
}

@media (max-width: 450px) {
  :root {
    --mobile-nav-height: 65px;
  }
}

body {
  height: 100dvh;
  overflow: hidden;
}

/* PAGES SLIDER */
.pages-container {
  display: flex;
  width: 500vw;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.65, 0, 0.35, 1);
}

.page {
  width: 100vw;
  flex: 0 0 100vw;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  color: white;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  background-size: cover;
  background-position: center;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  scroll-padding-bottom: var(--mobile-nav-clearance);
}

/* Individual Page Backgrounds */

/* NAVBAR CONTAINER */
.nav-holder {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(var(--mobile-nav-bottom) + env(safe-area-inset-bottom, 0px));
  width: 100%;
  display: flex;
  justify-content: center;
  z-index: 500;
  pointer-events: none;
}

.navbar {
  position: relative;
  width: 320px;
  height: var(--mobile-nav-height);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border-radius: 35px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  padding: 0 8px;
  pointer-events: auto;
  --nav-slots: 5;
}

/* SLIDING INDICATOR — one slot per tab; --nav-index set from mobile-core.js */
.nav-indicator {
  position: absolute;
  top: 50%;
  left: 8px;
  height: 44px;
  width: calc((100% - 16px) / var(--nav-slots));
  margin-top: -22px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 25px;
  transform: translateX(calc(var(--nav-index, 0) * 100%));
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  z-index: 0;
  pointer-events: none;
  will-change: transform;
}

/* NAV ITEMS */
.nav-item {
  position: relative;
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  z-index: 1;
  transition: color 0.3s;
}

.nav-item.active { color: #fff; }
.nav-item i { font-size: 18px; transition: transform 0.3s; }
.nav-item span { font-size: 10px; font-weight: 500; margin-top: 2px; }

/* MOBILE ADJUSTMENTS */
@media (max-width: 450px) {
  .navbar {
    width: 90%;
  }

  .nav-indicator {
    height: 50px;
    margin-top: -25px;
  }
}
