/**
 * EcoTrack Mobile — visual polish aligned with desktop Ecotrack.
 * Does not change layout sizes (widths, heights, padding, font-size).
 */

:root {
  --eco-sage: #5f7758;
  --eco-mint: #7fb78f;
  --eco-glow: rgba(127, 183, 143, 0.45);
  --eco-ink-muted: rgba(255, 255, 255, 0.68);
  --eco-glass-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.12);
  --eco-shadow-soft: 0 10px 30px rgba(0, 0, 0, 0.28);
  --eco-shadow-card: 0 8px 24px rgba(0, 0, 0, 0.22), var(--eco-glass-highlight);
}

body,
.nav-item,
.hero-pill,
.mobile-form input,
.mobile-form button {
  font-family: "Poppins", "Inter", system-ui, sans-serif;
  -webkit-tap-highlight-color: transparent;
}

/* Same backdrop as settings page (see mobile-theme-light.css for post-app.css lock) */
body::before {
  background: linear-gradient(135deg, #08120d, #10251a, #08120d);
}

/* —— Top bar —— */
.topbar {
  background: rgba(8, 18, 13, 0.72);
  border-bottom-color: rgba(127, 183, 143, 0.12);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.18);
}

.topbar-streak {
  background: linear-gradient(135deg, rgba(251, 146, 60, 0.18), rgba(245, 158, 11, 0.1));
  border-color: rgba(251, 191, 36, 0.28);
  box-shadow: 0 0 0 1px rgba(251, 191, 36, 0.08);
}

.streak-flame {
  filter: drop-shadow(0 0 6px rgba(251, 146, 60, 0.55));
}

.topbar-icon {
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.06);
}

.topbar-icon svg {
  opacity: 0.92;
}

/* Legacy carousel (removed from home; keep harmless if present elsewhere) */
.carousel-main-container { display: none; }

/* —— Home hero (desktop home.css feel, same padding) —— */
#page-home .m-home-hero,
.home-hero {
  overflow: hidden;
  background:
    radial-gradient(120% 180% at 100% 0%, rgba(127, 183, 143, 0.28) 0%, transparent 52%),
    radial-gradient(90% 140% at 0% 100%, rgba(95, 119, 88, 0.22) 0%, transparent 50%),
    var(--glass-bg);
  box-shadow: var(--eco-shadow-soft), var(--eco-glass-highlight);
}

.home-hero-eyebrow {
  color: var(--eco-mint);
  opacity: 0.9;
}

.home-greeting span {
  background: linear-gradient(120deg, #4a8b5c, #7fb78f 55%, #f2c14e);
  -webkit-background-clip: text;
  background-clip: text;
}

.home-hero-leaves {
  position: absolute;
  inset: 0;
  pointer-events: none;
  font-size: 1.35rem;
  opacity: 0.2;
  z-index: 0;
}

.home-hero-leaves .leaf {
  position: absolute;
  animation: ecoFloatLeaf 14s ease-in-out infinite;
}

.home-hero-leaves .leaf-1 { top: 6%; left: 28%; }
.home-hero-leaves .leaf-2 { top: 58%; left: 8%; animation-delay: 2.5s; }
.home-hero-leaves .leaf-3 { top: 14%; right: 6%; animation-delay: 5s; }
.home-hero-leaves .leaf-4 { bottom: 10%; right: 22%; animation-delay: 7.5s; }

@keyframes ecoFloatLeaf {
  0%, 100% { transform: translate3d(0, 0, 0) rotate(-4deg); }
  50% { transform: translate3d(6px, -8px, 0) rotate(6deg); }
}

.hero-main-content,
.hero-stats-sidebar {
  position: relative;
  z-index: 1;
}

.hero-stat-card {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.02));
  border-color: rgba(127, 183, 143, 0.18);
  box-shadow: var(--eco-glass-highlight);
}

.hero-stat-label {
  color: var(--eco-mint);
  opacity: 0.85;
}

.hero-progress-fill {
  background: linear-gradient(90deg, #4a8b5c, #7fb78f, #92e0a8);
  box-shadow: 0 0 10px var(--eco-glow);
}

.hero-pill,
.Dashboard {
  background: linear-gradient(180deg, #ffffff 0%, #f0f5ef 100%);
  color: #1f2a23;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15), var(--eco-glass-highlight);
}

.hero-pill i {
  color: var(--eco-sage);
}

/* —— Carousel & cards —— */
.carousel-main-container,
.badge-showcase-container {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  box-shadow: var(--eco-shadow-card);
}

.header > span:first-child {
  color: var(--eco-mint);
  letter-spacing: 0.14em;
}

.counter-pill {
  background: rgba(127, 183, 143, 0.12);
  border-color: rgba(127, 183, 143, 0.25);
  color: #e8f5e9;
}

.card {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03));
  border-color: rgba(127, 183, 143, 0.2);
  box-shadow: var(--eco-shadow-card);
  position: relative;
  overflow: hidden;
}

.card::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 3px;
  background: linear-gradient(180deg, #7fb78f, #4a8b5c);
  border-radius: 3px 0 0 3px;
}

.card h2 {
  color: #fff;
}

.xp-pill {
  background: linear-gradient(135deg, #fde68a, #f59e0b);
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.35);
}

.nav-btn {
  background: rgba(127, 183, 143, 0.12);
  border-color: rgba(127, 183, 143, 0.28);
}

.nav-btn:active {
  background: rgba(127, 183, 143, 0.28);
}

/* —— Eco tip card —— */
.home-card--tip {
  border-color: rgba(250, 204, 21, 0.22);
  box-shadow: var(--eco-shadow-card);
}

/* —— Bottom nav —— */
.navbar {
  background: rgba(12, 24, 18, 0.82);
  border-color: rgba(127, 183, 143, 0.22);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), var(--eco-glass-highlight);
}

.nav-indicator {
  background: linear-gradient(135deg, rgba(127, 183, 143, 0.35), rgba(74, 139, 92, 0.25));
  border-color: rgba(146, 224, 168, 0.35);
  box-shadow: 0 0 16px var(--eco-glow);
}

.nav-item.active {
  color: #e8f8ec;
}

.nav-item.active i {
  text-shadow: 0 0 12px var(--eco-glow);
}

/* —— Overview / dashboard —— */
#page-overview .db-hero-leaves {
  position: absolute;
  inset: 0;
  pointer-events: none;
  font-size: 1.35rem;
  opacity: 0.18;
  z-index: 0;
}

#page-overview .db-hero-leaves .leaf {
  position: absolute;
  animation: ecoFloatLeaf 14s ease-in-out infinite;
}

#page-overview .db-hero-leaves .leaf-1 { top: 6%; left: 28%; }
#page-overview .db-hero-leaves .leaf-2 { top: 58%; left: 8%; animation-delay: 2.5s; }
#page-overview .db-hero-leaves .leaf-3 { top: 14%; right: 6%; animation-delay: 5s; }
#page-overview .db-hero-leaves .leaf-4 { bottom: 10%; right: 22%; animation-delay: 7.5s; }

#page-overview .db-hero-text,
#page-overview .db-hero-stat-block {
  position: relative;
  z-index: 1;
}

#page-overview .db-hero {
  overflow: hidden;
  background:
    radial-gradient(120% 180% at 100% 0%, rgba(127, 183, 143, 0.26) 0%, transparent 52%),
    radial-gradient(90% 140% at 0% 100%, rgba(95, 119, 88, 0.2) 0%, transparent 48%),
    rgba(255, 255, 255, 0.08) !important;
  box-shadow: var(--eco-shadow-soft), var(--eco-glass-highlight) !important;
}

#page-overview .db-hero-title span {
  background: linear-gradient(120deg, #92e0a8, #7fb78f 55%, #ffd166);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

#page-overview .db-hero-eyebrow {
  color: var(--eco-mint) !important;
}

#page-overview .db-hero-stat-block {
  background: rgba(255, 255, 255, 0.06) !important;
  border: 1px solid rgba(127, 183, 143, 0.2) !important;
  border-radius: 16px;
  box-shadow: var(--eco-glass-highlight);
}

#page-overview .db-hero-stat {
  color: #fff;
  text-shadow: 0 0 24px rgba(127, 183, 143, 0.35);
}

#page-overview .db-stat-tile {
  box-shadow: var(--eco-glass-highlight) !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

#page-overview .db-stat-tile-icon {
  border-radius: 12px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

#page-overview .db-stat-tile--transport .db-stat-tile-icon {
  background: linear-gradient(135deg, #bfdbfe, #3b82f6) !important;
  filter: none;
}

#page-overview .db-stat-tile--food .db-stat-tile-icon {
  background: linear-gradient(135deg, #bbf7d0, #22c55e) !important;
  filter: none;
}

#page-overview .db-stat-tile--energy .db-stat-tile-icon {
  background: linear-gradient(135deg, #fde68a, #f59e0b) !important;
  filter: none;
}

#page-overview .db-stat-tile-bar span {
  background: linear-gradient(90deg, #4a8b5c, #7fb78f) !important;
  border-radius: 999px;
}

/* Suggestion cards — desktop left accent + icon tint */
#page-overview .sugg-card {
  position: relative;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.06) !important;
  border-color: rgba(255, 255, 255, 0.14) !important;
  box-shadow: var(--eco-glass-highlight);
}

#page-overview .sugg-card::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 3px;
  background: var(--accent-color, var(--eco-mint));
  opacity: 0.95;
}

#page-overview .sugg-card--transport { --accent-color: #60a5fa; --icon-tint: rgba(37, 99, 235, 0.2); }
#page-overview .sugg-card--food { --accent-color: #4ade80; --icon-tint: rgba(22, 163, 74, 0.2); }
#page-overview .sugg-card--energy { --accent-color: #fbbf24; --icon-tint: rgba(217, 119, 6, 0.2); }
#page-overview .sugg-card--bike { --accent-color: #a78bfa; --icon-tint: rgba(124, 58, 237, 0.2); }

#page-overview .sugg-icon {
  background: var(--icon-tint, rgba(127, 183, 143, 0.15)) !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
}

#page-overview .sugg-reward {
  background: linear-gradient(135deg, rgba(253, 230, 138, 0.25), rgba(245, 158, 11, 0.15));
  border: 1px solid rgba(251, 191, 36, 0.35);
  color: #fde68a;
  font-weight: 700;
}

#page-overview .ai-status {
  color: var(--eco-mint);
  background: linear-gradient(135deg, rgba(127, 183, 143, 0.22), rgba(95, 119, 88, 0.12));
  border: 1px solid rgba(127, 183, 143, 0.35);
  border-radius: 999px;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 4px 10px;
}

#page-overview .ai-status::before {
  content: "";
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: 5px;
  border-radius: 50%;
  background: var(--eco-mint);
  box-shadow: 0 0 0 3px rgba(127, 183, 143, 0.2);
  vertical-align: middle;
}

#page-overview .panel--suggestions[data-ai-state="loading"] .ai-status::before {
  animation: ecoAiPulse 1.1s ease-in-out infinite;
}

@keyframes ecoAiPulse {
  0%, 100% { box-shadow: 0 0 0 3px rgba(127, 183, 143, 0.2); }
  50% { box-shadow: 0 0 0 7px rgba(127, 183, 143, 0.05); }
}

/* —— Analytics / Log / Rewards tabs —— */
.glass-panel {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.04));
  border-color: rgba(127, 183, 143, 0.18);
  box-shadow: var(--eco-shadow-soft), var(--eco-glass-highlight);
}

.mobile-section-head h2 {
  color: #fff;
  letter-spacing: 0.02em;
}

.mobile-section-head span {
  color: var(--eco-mint);
  font-size: 0.72rem;
  font-weight: 600;
}

.mobile-actions .hero-pill {
  flex: 1;
  opacity: 0.75;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: none;
}

.mobile-actions .hero-pill.is-active {
  opacity: 1;
  background: linear-gradient(180deg, #ffffff 0%, #f0f5ef 100%);
  color: #1f2a23;
  border-color: rgba(127, 183, 143, 0.4);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.mobile-metric {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03));
  border-color: rgba(127, 183, 143, 0.15);
}

.mobile-metric strong {
  color: #e8f8ec;
}

.mobile-form input {
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}

.mobile-form input::placeholder {
  color: rgba(255, 255, 255, 0.38);
}

.mobile-form input:focus {
  outline: none;
  border-color: rgba(127, 183, 143, 0.55);
  box-shadow: 0 0 0 3px rgba(127, 183, 143, 0.18);
  background: rgba(255, 255, 255, 0.1);
}

.mobile-form button[type="submit"].hero-pill {
  margin-top: 4px;
  font-weight: 700;
}

.mobile-log-item {
  border-left: 3px solid rgba(127, 183, 143, 0.45);
}

.reward-card {
  position: relative;
  overflow: hidden;
  border-color: rgba(127, 183, 143, 0.2);
}

.reward-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, #7fb78f, #4a8b5c);
}

.reward-card button:not(:disabled) {
  background: linear-gradient(180deg, #fff 0%, #f0f5ef 100%);
  color: #1f2a23;
}

.reward-card button:disabled {
  opacity: 0.45;
  background: rgba(255, 255, 255, 0.15);
  color: rgba(255, 255, 255, 0.6);
}

.badge-tile.is-earned {
  border-color: rgba(251, 191, 36, 0.35);
  box-shadow: 0 8px 24px rgba(245, 158, 11, 0.15), var(--eco-glass-highlight);
}

@media (prefers-reduced-motion: reduce) {
  .home-hero-leaves .leaf,
  #page-overview .panel--suggestions[data-ai-state="loading"] .ai-status::before {
    animation: none;
  }
}
