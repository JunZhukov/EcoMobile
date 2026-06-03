/**
 * Mobile Log tab — desktop log-activity layout, stacked for narrow screens.
 */

#page-log {
  --m-ink: #f0f5ef;
  --m-ink-soft: rgba(255, 255, 255, 0.65);
  --m-card: rgba(255, 255, 255, 0.07);
  --m-card-border: rgba(127, 183, 143, 0.2);
  --panel-bg: rgba(255, 255, 255, 0.08);
  --panel-bg-soft: rgba(255, 255, 255, 0.04);
  --card-bg: rgba(255, 255, 255, 0.06);
  --card-bg-2: rgba(255, 255, 255, 0.04);
  --ink: #f0f5ef;
  --ink-soft: rgba(255, 255, 255, 0.68);
  --accent: #7fb78f;
  --log-section-min: 248px;
  align-items: stretch !important;
  justify-content: flex-start !important;
}

#page-log .m-log-page {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 10px 14px calc(var(--mobile-nav-clearance, 88px) + 12px);
  width: 100%;
  max-width: 450px;
  margin: 0 auto;
  box-sizing: border-box;
}

#page-log .log-hero {
  flex-direction: column;
  align-items: stretch;
  background: var(--m-card);
  border: 1px solid var(--m-card-border);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
}

#page-log .log-back-link {
  display: none;
}

#page-log .log-layout {
  display: flex !important;
  flex-direction: column !important;
  grid-template-columns: none !important;
  gap: 14px;
  align-items: stretch;
}

#page-log .calculator-card {
  order: 0;
  position: static !important;
  top: auto !important;
  align-self: stretch !important;
  width: 100%;
  max-width: 100%;
  z-index: 0;
  background: var(--m-card);
  border: 1px solid var(--m-card-border);
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
}

[data-theme="dark"] #page-log .calculator-card {
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(127, 183, 143, 0.22);
}

#page-log .log-form {
  order: 1;
  position: relative;
  z-index: 1;
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
  max-height: none;
  overflow: visible;
}

#page-log .calculator-total {
  font-size: clamp(1.75rem, 7vw, 2.5rem);
  line-height: 1.1;
  word-break: break-word;
}

#page-log .calculator-total span {
  display: inline;
}

#page-log .calculator-note {
  margin-top: 0.85rem;
  position: relative;
  z-index: 0;
}

#page-log .log-form-help {
  position: relative;
  z-index: 1;
  margin: 0;
  width: 100%;
  box-sizing: border-box;
  background: var(--m-card);
  border: 1px solid var(--m-card-border);
  border-radius: 16px;
}

#page-log .log-section {
  position: relative;
  z-index: 1;
  overflow: visible;
  width: 100%;
  margin: 0;
  padding: 12px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

#page-log #logSectionFood .log-section-body,
#page-log #logSectionTransport .log-section-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: var(--log-section-min);
}

#page-log #logSectionElectricity .log-section-body {
  min-height: auto;
}

#page-log .log-empty {
  margin-top: auto;
  min-height: 52px;
  display: flex;
  align-items: center;
}

#page-log .log-section-head {
  flex-wrap: nowrap;
  align-items: center;
  min-height: 44px;
}

#page-log .log-section-title {
  flex: 1 1 160px;
  min-width: 0;
}

#page-log .log-section-title p {
  display: none;
}

#page-log .log-toggle {
  margin-left: auto;
}

[data-theme="dark"] #page-log .log-section {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.1);
}

#page-log .log-add-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  width: 100%;
}

#page-log .log-field,
#page-log .log-add-btn {
  width: 100%;
  box-sizing: border-box;
}

#page-log .log-field--narrow {
  max-width: none;
}

#page-log .log-add-btn {
  width: 100%;
  justify-content: center;
}

#page-log .log-actions {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
}

#page-log .log-save-btn {
  min-height: 48px;
}

#page-log .m-log-recent {
  background: var(--m-card);
  border: 1px solid var(--m-card-border);
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
}

#page-log .m-log-recent-title {
  margin: 0 0 12px;
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--m-ink);
}

#page-log .log-recent-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
  max-height: min(42vh, 360px);
  overflow-y: auto;
}

#page-log .log-entry--recent {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 10px;
  align-items: start;
  padding: 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

#page-log .log-entry-aside {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  text-align: right;
}

#page-log .log-entry-aside strong {
  font-size: 0.9rem;
  color: var(--m-ink);
}

#page-log .log-entry-remove--danger {
  font-size: 0.68rem;
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(248, 113, 113, 0.2);
  color: #fecaca;
  border: 1px solid rgba(248, 113, 113, 0.35);
}

#page-log .log-empty-recent {
  margin: 0;
  font-size: 0.82rem;
  color: var(--m-ink-soft);
}
