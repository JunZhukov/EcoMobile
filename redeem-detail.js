    /* ===================================================================
       GLOBAL MOBILE SETUP
       =================================================================== */
    :root {
      --accent: #2ecc71;
      --glass-bg: rgba(255, 255, 255, 0.05);
      --glass-border: rgba(255, 255, 255, 0.15);
    }

    body {
      margin: 0;
      padding: 0;
      height: 100dvh;
      overflow: hidden;
      overflow-x: hidden;
      color: #fff;
      font-family: 'Inter', sans-serif;
      /* Remove the gradients from the body directly */
      background-color: #08120d; 
    }

    /* Add this new block right below the body */
    body::before {
      content: "";
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: linear-gradient(135deg, #08120d, #10251a, #08120d);
      z-index: -1;
      pointer-events: none; /* Ensures the background doesn't block your clicks */
    }

    .pages-container {
      transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      width: 500vw;
      height: 100%;
      display: flex;
    }

.page {
      /* THE FIX: This strictly locks every single page to EXACTLY one screen width */
      width: 100vw !important; 
      flex: 0 0 100vw !important; 
      
      height: 100%;
      /* ONLY individual pages scroll */
      overflow-y: auto;
      overflow-x: hidden;
      
      /* Clears the header and footer perfectly */
       padding: 80px clamp(15px, 4vw, 30px) var(--mobile-nav-clearance, 140px) clamp(15px, 4vw, 30px); 
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center; 
      
      justify-content: flex-start !important; 
      gap: 20px;
    }

    /* Container lock for tablet/desktop centering */
    .mobile-home-dashboard,
    .home-hero,
    .carousel-main-container,
    .home-card--tip,
    .badge-showcase-container {
      width: 100%;
      max-width: 450px;
      margin: 0 auto;
    }


    /* ===================================================================
       COMPACT MOBILE GLASS CARD
       =================================================================== */
    .home-hero {
      position: relative;
      overflow: hidden;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      border-radius: 24px;
      padding: 20px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      display: flex;
      flex-direction: column; 
      gap: 1.2rem;
      animation: floatIn 0.4s ease-out forwards;
    }

    @keyframes floatIn {
      from { transform: translateY(15px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .home-hero-eyebrow {
      font-size: 0.6rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #7e9a77;
      margin-bottom: 2px;
    }

    .home-greeting {
      font-size: 1.6rem;
      font-weight: 800;
      line-height: 1.2;
      margin-bottom: 8px;
    }

    .home-greeting span {
      background: linear-gradient(120deg, #2ecc71, #92e0a8 55%, #ffd166);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .home-quote {
      font-size: 0.85rem;
      font-style: italic;
      color: #aaa;
      line-height: 1.4;
      margin-bottom: 10px;
    }

    /* ===================================================================
       MOBILE BUTTONS
       =================================================================== */
    .hero-pill{
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 600;
      font-size: 13px;
      transition: 0.2s;
      background: #ffffff;
      color: #000;
    }

    .Dashboard {
      margin-top: 5px;
      display: flex;
      align-items: center;
      justify-content: space-between; 
      width: 100%; 
      box-sizing: border-box;
      padding: 12px 16px; 
      border-radius: 12px;
      text-decoration: none;
      font-weight: 600;
      font-size: 13px;
      transition: 0.2s;
      background: #ffffff;
      color: #000;
    }

    .left-content {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .hero-pill:active, .Dashboard:active { transform: scale(0.96); background: #7e9a77; }

    /* ===================================================================
       COMPACT STATS
       =================================================================== */
    .hero-stats-sidebar {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .hero-stat-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 12px;
      border-radius: 16px;
    }

    .hero-stat-label {
      font-size: 0.55rem;
      font-weight: 800;
      color: #888;
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .hero-stat-value {
      font-size: 1.1rem;
      font-weight: 700;
    }

    .xp-subtext {
      font-size: 0.7rem;
      color: #666;
      display: block;
    }

    .hero-progress-bar {
      height: 4px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 2px;
      margin-top: 6px;
      overflow: hidden;
    }

    .hero-progress-fill {
      height: 100%;
      background: var(--accent);
    }

    /* =========================================================
       MISSIONS CAROUSEL
    ========================================================= */
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      font-size: .75rem;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .counter-pill {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 6px 14px;
      border-radius: 999px;
    }

    .carousel-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 15px;
    }

    .viewport {
      width: 100%;
      overflow: hidden;
      border-radius: 24px; 
    }

    .track {
      display: flex;
      gap: 15px; 
      transition: transform .45s cubic-bezier(.25, 1, .5, 1);
      user-select: none;
      -webkit-user-drag: none;
    }

    .card {
      min-width: 100%; 
      height: 130px; 
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(15px);
      border-radius: 22px;
      padding: 20px;
      box-sizing: border-box;
      box-shadow: 0 8px 24px rgba(0,0,0,.25), inset 0 1px 1px rgba(255,255,255,.08);
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .card h2 {
      font-size: 1.1rem;
      margin-bottom: 6px;
    }

    .card p {
      color: #bbb;
      font-size: .8rem;
      line-height: 1.4;
      margin-bottom: 15px;
    }

    .xp-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 6px 16px;
      border-radius: 999px;
      background: #ffd166;
      color: black;
      font-size: .75rem;
      font-weight: 700;
      width: fit-content;
    }

    .nav-btn {
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: white;
      cursor: pointer;
      flex-shrink: 0;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .nav-btn:active{
      transform:scale(.92);
    }

    /* =========================================================
       TOPBAR HEADER FIX
    ========================================================= */
    .topbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 20px;
        height: 60px;
        background: transparent;
        position: fixed;
        top: 0; left: 0; right: 0;
        z-index: 1000;
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-bottom: 1px solid rgba(255,255,255,0.05);
    }

    .topbar-brand img {
        height: 100px; 
        width: auto;
        display: block;
        position: relative;
        left: -30px; 
    }

    .topbar-nav { display: none; }

    .topbar-actions {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .topbar-streak {
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 6px 12px;
        border-radius: 99px;
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 0.75rem;
        font-weight: 700;
    }

    .streak-flame { font-size: 0.9rem; }

    .topbar-icon {
        color: #fff;
        width: 38px;
        height: 38px;
        display: flex;
        justify-content: center;
        align-items: center;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 50%;
        transition: 0.2s;
    }

    .topbar-icon svg { width: 20px; height: 20px; }
    .topbar-icon:active { transform: scale(0.9); background: rgba(255, 255, 255, 0.15); }

.topbar-sprout-btn {
  border: 1px solid rgba(127, 183, 143, 0.28);
  background: rgba(127, 183, 143, 0.14);
  color: #dff5e6;
}

.topbar-sprout-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  line-height: 1;
}

    /* =========================================================
       DAILY ECO-TIP
    ========================================================= */
    .home-card--tip {
      padding: 20px;
      border-radius: 24px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      animation: floatIn 0.4s ease-out forwards;
      background: 
        linear-gradient(155deg, rgba(250, 204, 21, 0.15) 0%, transparent 50%),
        rgba(255, 255, 255, 0.03);
      display: flex;
      flex-direction: column;
    }

    .home-tip-chip {
      display: inline-flex;
      align-self: flex-start;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.65rem;
      font-weight: 800;
      text-transform: uppercase;
      background: linear-gradient(120deg, #facc15, #f59e0b);
      color: #1d2b24; 
      margin-bottom: 10px;
    }

    .home-card-label {
      font-size: 0.85rem;
      font-weight: 800;
      text-transform: uppercase;
      color: #888;
      margin: 0;
    }

    /* =========================================================
       BADGE SHOWCASE
    ========================================================= */
    .badge-viewport {
      width: 100%;
      overflow-x: auto;
      scrollbar-width: none; 
      -ms-overflow-style: none;
    }

    .badge-viewport::-webkit-scrollbar { display: none; }

    .badge-strip {
      display: flex;
      gap: 12px;
      padding: 5px 40px 15px 0; /* Ensures last item isn't clipped */
      width: max-content; 
    }

    .badge-tile {
      flex: 0 0 85px; 
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(15px);
      border-radius: 20px;
      padding: 16px 10px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 8px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.15), inset 0 1px 1px rgba(255,255,255,0.08);
      transition: transform 0.2s ease;
    }

    .badge-tile:active { transform: scale(0.94); }

    .badge-tile-icon {
      width: 44px; height: 44px;
      border-radius: 12px;
      display: grid; place-items: center;
      font-size: 1.5rem;
      background: linear-gradient(140deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05));
      filter: grayscale(0.95) brightness(0.85);
      opacity: 0.5;
    }

    .badge-tile.is-earned .badge-tile-icon {
      filter: none; opacity: 1;
      background: linear-gradient(140deg, #fde68a, #f59e0b);
      box-shadow: 0 6px 18px rgba(245, 158, 11, 0.4);
    }

    .badge-tile-name {
      margin: 0; text-align: center;
      font-size: 0.65rem; font-weight: 700;
      letter-spacing: 0.02em; color: #888;
      line-height: 1.2;
    }
    
    .badge-tile.is-earned .badge-tile-name { color: #fff; }

    /* ===================================================================
       OVERVIEW (mobile dashboard)
       =================================================================== */
    [hidden] {
      display: none !important;
    }

    #page-overview {
      --panel-bg: rgba(255, 255, 255, 0.08);
      --panel-bg-soft: rgba(255, 255, 255, 0.04);
      --card-bg: rgba(255, 255, 255, 0.06);
      --ink: #f0f5ef;
      --ink-soft: rgba(255, 255, 255, 0.68);
      --accent: #2ecc71;
      text-shadow: none;
      align-items: center;
    }

    #page-overview .overview-content {
      width: 100%;
      max-width: 450px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 20px;
      flex-shrink: 0;
      padding-bottom: 4px;
    }

    #page-overview .panel--suggestions {
      margin-bottom: 0;
    }

    #page-overview .overview-content > * {
      flex-shrink: 0;
      width: 100%;
      min-width: 0;
    }

    #page-overview .db-hero {
      grid-template-columns: 1fr;
      gap: 1rem;
      overflow: visible;
      margin: 0;
    }

    #page-overview .db-hero-title {
      font-size: 1.45rem;
    }

    #page-overview .db-hero-sub {
      font-size: 0.85rem;
    }

    #page-overview .db-hero-stat-block {
      width: 100%;
    }

    #page-overview .db-stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.55rem;
      margin: 0;
    }

    #page-overview .db-stat-tile {
      grid-template-columns: 1fr;
      justify-items: center;
      text-align: center;
      padding: 0.75rem 0.45rem 0.85rem;
      gap: 0.45rem;
    }

    #page-overview .db-stat-tile-icon {
      width: 42px;
      height: 42px;
      font-size: 1.35rem;
    }

    #page-overview .db-stat-tile-label {
      font-size: 0.62rem;
    }

    #page-overview .db-stat-tile-value {
      font-size: 1.05rem;
      justify-content: center;
    }

    #page-overview .db-stat-tile-sub {
      font-size: 0.65rem;
    }

    #page-overview .dashboard-grid--gamified {
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: 100%;
      margin: 0;
      flex: none;
    }

    #page-overview .dashboard-grid--gamified .panel {
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      border-radius: 20px;
      padding: 1rem 1rem 1.1rem;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
      min-height: 0;
    }

    #page-overview .panel-title {
      margin: 0 0 0.65rem;
      font-size: 1rem;
      font-weight: 800;
      color: #fff;
      letter-spacing: 0.02em;
    }

    #page-overview .improvement-body {
      grid-template-columns: 1fr;
      gap: 0.85rem;
    }

    #page-overview .chart-wrap {
      min-height: 200px;
    }

    #page-overview .suggestions-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 0.35rem;
    }

    #page-overview .suggestions-meta {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      flex-shrink: 0;
    }

    #page-overview .ai-refresh {
      color: #fff;
      border-color: rgba(255, 255, 255, 0.25);
      background: rgba(255, 255, 255, 0.08);
    }

    #page-overview .suggestion-cards {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }

    /* Flex row fixes desktop grid stretching title text on narrow screens */
    #page-overview .sugg-card {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      min-height: 0;
      padding: 0.85rem 0.9rem;
      box-sizing: border-box;
    }

    #page-overview .sugg-icon {
      flex: 0 0 42px;
      width: 42px;
      height: 42px;
      font-size: 1.35rem;
      grid-column: unset;
    }

    #page-overview .sugg-body {
      flex: 1 1 auto;
      min-width: 0;
      width: 0;
      display: block;
      grid-column: unset;
    }

    #page-overview .sugg-title {
      text-align: left;
      word-break: normal;
      overflow-wrap: break-word;
      color: #fff;
      line-height: 1.3;
    }

    #page-overview .sugg-text {
      text-align: left;
      overflow-wrap: break-word;
      color: rgba(255, 255, 255, 0.72);
      line-height: 1.4;
    }

    #page-overview .sugg-reward {
      flex: 0 0 auto;
      grid-column: unset;
      align-self: center;
      margin: 0;
    }

    #page-overview .dashboard-grid--gamified .sugg-card::after {
      display: none;
    }

    #page-overview .panel--suggestions[data-ai-state="empty"] .suggestions-meta,
    #page-overview .panel--suggestions[data-ai-state="empty"] .ai-status {
      display: none !important;
    }

    #page-overview .dashboard-grid--gamified .panel--progress {
      min-height: 0;
    }

    #page-overview .dashboard-grid--gamified .progress-grid {
      display: flex;
      flex-direction: column;
      gap: 15px;
      grid-template-columns: 1fr;
    }

    #page-overview .dashboard-grid--gamified .quests-card {
      min-height: 0;
    }

    #page-overview .recent-activity-card,
    #page-overview .quests-card {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
    }

    #page-overview .recent-activity-title,
    #page-overview .quests-title {
      color: #fff;
    }

    #page-overview .recent-activity-sub,
    #page-overview .quests-meta,
    #page-overview .recent-activity-summary {
      color: rgba(255, 255, 255, 0.65);
    }

    #page-overview .recent-activity-summary strong {
      color: #fff;
    }

    #page-overview .sugg-empty-btn {
      border: none;
      cursor: pointer;
      font-family: inherit;
    }

    @media (max-width: 360px) {
      #page-overview .db-stats {
        grid-template-columns: 1fr;
      }
    }