/**
 * Mobile Analytics tab — desktop Analytics HQ layout, single column.
 */

#page-analytics {
  --m-ink: #f0f5ef;
  --m-ink-soft: rgba(255, 255, 255, 0.65);
  --m-accent: #7fb78f;
  --m-card: rgba(255, 255, 255, 0.07);
  --m-card-border: rgba(127, 183, 143, 0.2);
  --panel-bg: rgba(255, 255, 255, 0.08);
  --panel-bg-soft: rgba(255, 255, 255, 0.04);
  --card-bg: rgba(255, 255, 255, 0.06);
  --card-bg-2: rgba(255, 255, 255, 0.04);
  --ink: #f0f5ef;
  --ink-soft: rgba(255, 255, 255, 0.68);
  --accent: #7fb78f;
  align-items: stretch !important;
  justify-content: flex-start !important;
}

#page-analytics .m-analytics {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 14px calc(var(--mobile-nav-clearance, 88px) + 12px);
  width: 100%;
  max-width: 450px;
  margin: 0 auto;
  box-sizing: border-box;
}

/* Override desktop 2-column .db-hero grid — stack + full-width stat box */
#page-analytics .db-hero.db-hero--analytics {
  display: flex !important;
  flex-direction: column !important;
  grid-template-columns: none !important;
  grid-template-rows: none !important;
  align-items: stretch !important;
  gap: 12px;
  padding: 16px;
  border-radius: 22px;
  position: relative;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  background: var(--m-card);
  border: 1px solid var(--m-card-border);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
}

#page-analytics .db-hero--analytics .db-hero-title,
#page-analytics .db-hero--analytics .db-hero-sub,
#page-analytics .db-hero--analytics .db-hero-eyebrow {
  color: var(--m-ink);
}

#page-analytics .db-hero--analytics .db-hero-sub {
  max-width: none;
  margin-bottom: 0;
}

#page-analytics .db-hero--analytics .db-hero-text,
#page-analytics .db-hero--analytics .db-hero-stat-block {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 100%;
  margin: 0;
  box-sizing: border-box;
}

#page-analytics .db-hero--analytics .db-hero-stat-block {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 12px 14px;
  align-self: stretch;
}

#page-analytics .db-hero-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

#page-analytics .db-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.06);
  color: var(--m-ink);
}

#page-analytics .db-chip--good {
  background: rgba(74, 222, 128, 0.15);
  border-color: rgba(74, 222, 128, 0.35);
  color: #bbf7d0;
}

#page-analytics .db-chip--bad {
  background: rgba(248, 113, 113, 0.15);
  border-color: rgba(248, 113, 113, 0.35);
  color: #fecaca;
}

#page-analytics .db-chip--neutral {
  background: rgba(127, 183, 143, 0.12);
  border-color: rgba(127, 183, 143, 0.28);
}

#page-analytics .analytics-toolbar {
  margin: 0;
}

/* Range pills — desktop Ecotrack style (was missing from mobile dashboard.css) */
#page-analytics .analytics-range {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  padding: 6px;
  border-radius: 999px;
  background: rgba(127, 183, 143, 0.1);
  border: 1px solid rgba(127, 183, 143, 0.28);
}

#page-analytics .analytics-range-btn {
  appearance: none;
  -webkit-appearance: none;
  margin: 0;
  min-height: 40px;
  padding: 8px 6px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: rgba(240, 245, 239, 0.75);
  font-family: inherit;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

#page-analytics .analytics-range-btn.is-active {
  background: #7fb78f;
  color: #0f1713;
  box-shadow: 0 4px 12px -4px rgba(95, 169, 126, 0.65);
}

#page-analytics .db-hero--analytics .db-hero-stat-label {
  font-size: 0.65rem;
  line-height: 1.35;
  word-break: break-word;
}

#page-analytics .db-hero--analytics .db-hero-stat {
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.2rem 0.45rem;
  font-size: clamp(1.65rem, 7.5vw, 2.35rem);
  line-height: 1.05;
  max-width: 100%;
}

#page-analytics .db-hero--analytics .db-hero-stat-unit {
  font-size: clamp(0.72rem, 3.2vw, 0.9rem);
  font-weight: 700;
  white-space: nowrap;
}

#page-analytics .dashboard-grid--analytics {
  display: flex !important;
  flex-direction: column;
  gap: 10px;
  grid-template-columns: unset !important;
  grid-template-rows: unset !important;
  width: 100%;
}

#page-analytics .panel {
  background: var(--m-card);
  border: 1px solid var(--m-card-border);
  border-radius: 20px;
  padding: 14px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
  width: 100%;
  box-sizing: border-box;
  flex: 0 0 auto;
}

#page-analytics .panel--analytics-trend {
  grid-column: unset !important;
}

#page-analytics .panel-title {
  margin: 0 0 12px;
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--m-ink);
}

#page-analytics .panel-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 10px;
  margin-bottom: 10px;
}

#page-analytics .panel-head .panel-title {
  margin: 0;
  flex: 1 1 auto;
  min-width: 0;
}

#page-analytics .panel-pill {
  flex: 0 0 auto;
  font-size: 0.68rem;
  font-weight: 800;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(127, 183, 143, 0.2);
  color: #bbf7d0;
  border: 1px solid rgba(127, 183, 143, 0.35);
  white-space: nowrap;
  max-width: 100%;
}

#page-analytics .panel--analytics-trend .panel-head {
  margin-bottom: 6px;
}

#page-analytics .chart-wrap--analytics {
  min-height: 0;
  height: 170px;
  position: relative;
  padding: 0;
  margin-top: 2px;
}

#page-analytics .analytics-caption {
  margin: 8px 0 0;
  font-size: 0.75rem;
  color: var(--m-ink-soft);
  line-height: 1.4;
}

#page-analytics .analytics-caption--soft {
  margin-top: 8px;
}

#page-analytics .analytics-stats-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

#page-analytics .analytics-stat {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

#page-analytics .analytics-stat-icon {
  font-size: 1.2rem;
}

#page-analytics .analytics-stat-label {
  margin: 0;
  font-size: 0.68rem;
  color: var(--m-ink-soft);
  font-weight: 600;
}

#page-analytics .analytics-stat-value {
  margin: 4px 0 0;
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--m-ink);
}

#page-analytics .comparison-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

#page-analytics .comparison-card {
  padding: 14px 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
}

#page-analytics .comparison-card--current {
  background: rgba(127, 183, 143, 0.12);
  border-color: rgba(127, 183, 143, 0.3);
}

#page-analytics .comparison-card .label {
  margin: 6px 0 0;
  font-size: 0.68rem;
  color: var(--m-ink-soft);
}

#page-analytics .comparison-card .value {
  margin: 4px 0;
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--m-ink);
}

#page-analytics .comparison-card .sub {
  margin: 0;
  font-size: 0.68rem;
  color: var(--m-ink-soft);
}

#page-analytics .category-bars--gamified {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

#page-analytics .category-bars li {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto auto;
  gap: 6px 10px;
  align-items: center;
}

#page-analytics .category-name {
  grid-column: 1;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--m-ink);
}

#page-analytics .category-track {
  grid-column: 1 / -1;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

#page-analytics .category-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #5fa97e, #92caa2);
}

#page-analytics .category-pct {
  grid-column: 2;
  grid-row: 1;
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--m-accent);
}
