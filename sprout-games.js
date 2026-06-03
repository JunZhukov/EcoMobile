/**
 * Mobile Redeem tab — stacked layout inside #page-rewards.
 */

#page-rewards {
  --m-ink: #f0f5ef;
  --m-ink-soft: rgba(255, 255, 255, 0.68);
  --panel-bg: rgba(255, 255, 255, 0.08);
  --panel-bg-soft: rgba(255, 255, 255, 0.05);
  --card-bg: rgba(255, 255, 255, 0.07);
  --ink: #f0f5ef;
  --ink-soft: rgba(255, 255, 255, 0.68);
  --accent: #7fb78f;
  align-items: center !important;
  justify-content: flex-start !important;
}

#page-rewards .m-redeem-page,
#page-rewards .m-redeem-page.redeem-hero {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 0 calc(var(--mobile-nav-clearance, 88px) + 24px);
  box-sizing: border-box;
  gap: 0.85rem;
  min-width: 0;
}

#page-rewards .redeem-points-head .redeem-balance-pill {
  display: inline-flex !important;
}

#page-rewards .redeem-page-head {
  display: flex !important;
  flex-direction: column !important;
  grid-template-columns: unset !important;
  gap: 1rem;
  margin-bottom: 1rem;
}

#page-rewards .redeem-heading h1 {
  font-size: 1.65rem !important;
  line-height: 1.1;
}

#page-rewards .redeem-subtitle {
  font-size: 0.82rem;
  line-height: 1.45;
  max-width: none;
}

#page-rewards .redeem-goal-card {
  width: 100%;
  padding: 0.75rem 0.85rem !important;
}

#page-rewards .redeem-earn {
  margin-bottom: 0.75rem;
}

#page-rewards .redeem-earn-head {
  margin-bottom: 0.5rem;
}

#page-rewards .redeem-earn-head h2 {
  font-size: 1rem;
  margin-bottom: 0.2rem;
}

#page-rewards .redeem-earn-head p {
  font-size: 0.75rem;
  line-height: 1.35;
}

#page-rewards .redeem-earn-stat {
  padding: 0.55rem 0.65rem !important;
}

#page-rewards .redeem-earn-stat-icon {
  font-size: 1.2rem;
}

#page-rewards .redeem-earn-stat-value {
  font-size: 1.15rem !important;
}

#page-rewards .redeem-earn-stat-label {
  font-size: 0.72rem;
}

#page-rewards .redeem-earn-grid .redeem-earn-card:nth-child(n + 3) {
  min-height: 0 !important;
}

#page-rewards .redeem-earn-card {
  padding: 0.65rem 0.7rem !important;
}

#page-rewards .redeem-points-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

#page-rewards .redeem-balance-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  background: rgba(127, 183, 143, 0.2);
  border: 1px solid rgba(127, 183, 143, 0.35);
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--m-ink);
}

#page-rewards .redeem-earn-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 0.55rem;
}

@media (min-width: 900px) {
  #page-rewards .redeem-earn-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }

  #page-rewards .redeem-earn-grid .redeem-earn-card:nth-child(n + 3) {
    min-height: 0;
    grid-column: auto;
  }
}

#page-rewards .redeem-earn-card {
  width: 100%;
  text-align: left;
  border: 1px solid rgba(255, 255, 255, 0.12);
  cursor: pointer;
  font: inherit;
  color: inherit;
  touch-action: manipulation;
}

#page-rewards .redeem-earn-card h3 {
  font-size: 0.82rem;
  margin: 0.35rem 0 0.2rem;
}

#page-rewards .redeem-earn-card p {
  font-size: 0.72rem;
  margin: 0;
  color: var(--m-ink-soft);
}

#page-rewards .redeem-tabs {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  gap: 0.4rem;
  padding-bottom: 0.35rem;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

#page-rewards .redeem-tabs::-webkit-scrollbar {
  display: none;
}

#page-rewards .redeem-tab {
  flex: 0 0 auto;
  white-space: nowrap;
  min-height: 40px;
  padding: 0.45rem 0.85rem;
  touch-action: manipulation;
}

#page-rewards .redeem-section-layout,
#page-rewards .redeem-section-layout--mobile {
  display: flex !important;
  flex-direction: column !important;
  grid-template-columns: unset !important;
  gap: 0.75rem;
}

#page-rewards .redeem-card-grid {
  display: flex !important;
  grid-template-columns: unset !important;
}

#page-rewards .redeem-tabs {
  width: 100%;
  flex-wrap: nowrap;
  margin-bottom: 1rem;
}

#page-rewards .redeem-tabs,
#page-rewards .redeem-sections {
  flex: 0 0 auto;
  width: 100%;
}

#page-rewards .redeem-sections {
  display: flex !important;
  flex-direction: column;
  gap: 1.15rem;
  width: 100%;
}

#page-rewards .redeem-section {
  scroll-margin-top: 72px;
  width: 100%;
  min-width: 0;
}

#page-rewards .redeem-section-head {
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
}

#page-rewards .redeem-section-head h2 {
  font-size: 1.05rem;
}

#page-rewards .redeem-section-actions .view-all-btn {
  padding: 0.35rem 0.65rem;
  font-size: 0.78rem;
}

/* Featured reward — compact horizontal row (not desktop hero tile) */
#page-rewards .redeem-big-card,
#page-rewards a.redeem-big-card {
  display: flex !important;
  flex-direction: row !important;
  align-items: stretch;
  width: 100%;
  max-width: 100%;
  min-height: 0;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
}

#page-rewards .redeem-big-card .card-art {
  flex: 0 0 38%;
  width: 38%;
  max-width: 140px;
  aspect-ratio: 1 / 1 !important;
  min-height: 0 !important;
  max-height: none;
}

#page-rewards .redeem-big-card .card-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

#page-rewards .redeem-big-card .card-body {
  flex: 1;
  min-width: 0;
  padding: 0.65rem 0.75rem 0.7rem;
  gap: 0.35rem;
}

#page-rewards .redeem-big-card .card-title {
  font-size: 0.92rem;
  line-height: 1.25;
}

#page-rewards .redeem-big-card .card-copy {
  font-size: 0.74rem;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

#page-rewards .redeem-big-card .card-pricing,
#page-rewards .redeem-big-card .redeem-points {
  font-size: 0.8rem;
}

#page-rewards .redeem-big-card .card-progress {
  padding-top: 0.15rem;
}

#page-rewards .redeem-big-card .redeem-progress-track {
  height: 5px;
}

#page-rewards .redeem-card-grid,
#page-rewards .redeem-recent-layout {
  display: flex !important;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 0.55rem;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 0.35rem;
  scroll-snap-type: x proximity;
  width: 100%;
  min-width: 0;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

#page-rewards .redeem-card-grid::-webkit-scrollbar,
#page-rewards .redeem-recent-layout::-webkit-scrollbar {
  display: none;
  height: 0;
}

#page-rewards .redeem-small-card,
#page-rewards a.redeem-small-card {
  flex: 0 0 128px;
  width: 128px;
  max-width: 128px;
  scroll-snap-align: start;
  min-height: 0;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
}

#page-rewards .redeem-small-card .card-art {
  aspect-ratio: 4 / 3 !important;
  min-height: 0 !important;
  max-height: 76px;
}

#page-rewards .redeem-small-card .card-body {
  padding: 0.5rem 0.55rem 0.6rem;
  gap: 0.25rem;
}

#page-rewards .redeem-small-card .card-title {
  font-size: 0.72rem;
  -webkit-line-clamp: 2;
}

#page-rewards .redeem-small-card .redeem-points {
  font-size: 0.72rem;
}

#page-rewards .redeem-recent-card {
  max-width: 128px;
  opacity: 0.92;
}

#page-rewards .redeem-empty {
  padding: 1.1rem 0.85rem;
  border-radius: 14px;
  gap: 0.4rem;
  box-shadow: none;
}

#page-rewards .redeem-empty-icon {
  font-size: 1.5rem;
}

#page-rewards .redeem-empty h3 {
  font-size: 0.92rem;
}

#page-rewards .redeem-empty p {
  font-size: 0.8rem;
  max-width: none;
}

#page-rewards .redeem-empty-inline {
  margin: 0;
  padding: 1rem;
  color: var(--m-ink-soft);
  font-size: 0.85rem;
}

#page-rewards .redeem-feedback {
  margin-top: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: 12px;
  background: rgba(127, 183, 143, 0.15);
  font-size: 0.85rem;
  color: var(--m-ink);
}

#page-rewards .redeem-section.is-hidden {
  display: none;
}

html[data-theme="light"] #page-rewards {
  --m-ink: #1f2a23;
  --m-ink-soft: rgba(31, 42, 35, 0.68);
  --panel-bg: rgba(255, 255, 255, 0.72);
  --card-bg: rgba(255, 255, 255, 0.65);
  --ink: #1f2a23;
  --ink-soft: rgba(31, 42, 35, 0.68);
}

html[data-theme="light"] #page-rewards .redeem-balance-pill {
  background: rgba(95, 119, 88, 0.12);
  border-color: rgba(95, 119, 88, 0.28);
}

@media (max-width: 380px) {
  #page-rewards .redeem-earn-grid {
    grid-template-columns: 1fr;
  }
}

/* Standalone redeem detail (mobile) */
body.redeem-detail-mobile {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #08120d, #10251a, #08120d);
}

body.redeem-detail-mobile .settings-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 1rem;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  z-index: 20;
  background: linear-gradient(135deg, #08120d, #10251a, #08120d);
  border-bottom: 1px solid rgba(127, 183, 143, 0.2);
}

body.redeem-detail-mobile .settings-back {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #e6efe2;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  padding: 0.25rem 0.45rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
}

body.redeem-detail-mobile .settings-back:focus-visible,
body.redeem-detail-mobile .settings-back:hover {
  background: rgba(255, 255, 255, 0.14);
}

body.redeem-detail-mobile .redeem-detail-page {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0.75rem 14px 2rem;
  max-width: 450px !important;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

body.redeem-detail-mobile .redeem-detail-main {
  display: flex !important;
  flex-direction: column !important;
  grid-template-columns: unset !important;
  gap: 1rem;
}

body.redeem-detail-mobile .redeem-detail-about {
  max-width: 450px;
  margin-left: auto;
  margin-right: auto;
  width: calc(100% - 28px);
}

body.redeem-detail-mobile .redeem-detail-recommended {
  max-width: 450px;
  margin: 0 auto;
  padding: 0 14px 2rem;
  width: 100%;
  box-sizing: border-box;
}

body.redeem-detail-mobile .redeem-detail-redeem-btn {
  min-height: 48px;
  touch-action: manipulation;
}

body.redeem-detail-mobile .redeem-detail-rec-scroll {
  display: flex;
  gap: 0.65rem;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

html[data-theme="light"] body.redeem-detail-mobile .settings-topbar {
  background: linear-gradient(135deg, #e8f0e4, #d4e4cc, #e8f0e4);
  border-bottom-color: rgba(95, 119, 88, 0.25);
}

html[data-theme="light"] body.redeem-detail-mobile .settings-back {
  color: #1f2a23;
  background: rgba(255, 255, 255, 0.78);
  border-color: rgba(95, 119, 88, 0.28);
}
