/**
 * Mobile Redeem tab — desktop catalog inside #page-rewards.
 */
(function mobileRedeem() {
  "use strict";

  const C = () => window.EcoRedeemCatalog;
  const tabs = [
    { id: "featured", label: "Featured", sectionIds: ["giftcards", "donate", "sweepstakes", "recent"] },
    { id: "giftcards", label: "Gift cards", sectionIds: ["giftcards"] },
    { id: "donate", label: "Donate", sectionIds: ["donate"] },
    { id: "sweepstakes", label: "Sweepstakes", sectionIds: ["sweepstakes"] },
  ];

  let activeTab = "featured";
  let started = false;

  const page = document.getElementById("page-rewards");
  const tabsContainer = document.getElementById("redeemTabs");
  const sectionsContainer = document.getElementById("redeemSections");
  const goalCard = document.getElementById("redeemGoalCard");
  const earnTodayEl = document.getElementById("redeemEarnToday");
  const pointsLabel = document.getElementById("redeemPointsLabel");
  const feedback = document.getElementById("redeemFeedback");

  function getState() {
    return window.__ecoState || { ecoPoints: 0 };
  }

  function detailUrl(offerId, variantId) {
    const params = new URLSearchParams({ id: offerId });
    if (variantId) params.set("variant", variantId);
    return `./redeem-detail.html?${params.toString()}`;
  }

  function goToTab(index) {
    const nav = document.querySelector(`.nav-item[data-page="${index}"]`);
    if (nav) nav.click();
    else if (typeof window.setNav === "function") window.setNav(index);
  }

  function renderPricing(cost, originalCost) {
    const cat = C();
    const original =
      originalCost && originalCost > cost
        ? `<span class="redeem-points-original">${cat.formatNumber(originalCost)}</span>`
        : "";
    return `<div class="redeem-points"><span class="redeem-points-current">${cat.formatNumber(cost)} pts</span>${original}</div>`;
  }

  function renderProgress(balance, cost) {
    const cat = C();
    const { remaining, pct } = cat.progressMeta(balance, cost);
    if (remaining <= 0) return "";
    return `
      <div class="card-progress">
        <div class="redeem-progress-track"><div class="redeem-progress-fill" style="width:${pct}%"></div></div>
        <div class="redeem-progress-row"><span>${cat.formatNumber(remaining)} to go</span></div>
      </div>
    `;
  }

  function renderBigCard(hero, balance) {
    const cat = C();
    const offer = cat.normalizeOffer({ ...hero });
    if (!offer) return "";
    const { remaining } = cat.progressMeta(balance, offer.cost);
    const href = detailUrl(offer.id);
    return `
      <a class="redeem-big-card" href="${href}" aria-label="View ${offer.title}">
        <div class="card-art"><img src="${offer.image}" alt="" loading="lazy" referrerpolicy="no-referrer" /></div>
        <div class="card-body">
          <h3 class="card-title">${offer.title}</h3>
          <p class="card-copy">${offer.description}</p>
          <div class="card-pricing">${renderPricing(offer.cost, offer.originalCost)}</div>
          ${remaining > 0 ? renderProgress(balance, offer.cost) : ""}
        </div>
      </a>
    `;
  }

  function renderSmallCard(item, balance) {
    const cat = C();
    const offer = cat.normalizeOffer({ ...item });
    if (!offer) return "";
    const href = detailUrl(offer.id);
    return `
      <a class="redeem-small-card" href="${href}" aria-label="View ${offer.title}">
        <div class="card-art"><img src="${offer.image}" alt="" loading="lazy" referrerpolicy="no-referrer" /></div>
        <div class="card-body">
          <p class="card-title">${offer.title}</p>
          ${renderPricing(offer.cost, offer.originalCost)}
        </div>
      </a>
    `;
  }

  function renderSectionHead(title, showActions) {
    if (!showActions) {
      return `
        <div class="redeem-section-head">
          <h2>${title}</h2>
          <div class="redeem-section-actions">
            <button type="button" class="view-all-btn" data-action="history">Order history</button>
          </div>
        </div>
      `;
    }
    return `
      <div class="redeem-section-head">
        <h2>${title}</h2>
        <div class="redeem-section-actions">
          <button type="button" class="view-all-btn" data-action="view-all" data-section="${title}">View all</button>
        </div>
      </div>
    `;
  }

  function questProgress(state) {
    const quests = (state.quests && state.quests[new Date().toISOString().slice(0, 10)]) || {};
    const defs = window.__ecoDefaultQuests || [];
    const done = defs.filter((q) => quests[q.id]).length;
    return { done, max: defs.length || 4 };
  }

  function renderEarnToday() {
    if (!earnTodayEl) return;
    const state = getState();
    const earn = window.__ecoDailyEarn;
    const cat = C();
    if (!earn) {
      earnTodayEl.innerHTML = "";
      return;
    }
    const status = earn.getStatus(state);
    const log = status.activityLog;
    const qp = questProgress(state);
    const streak = Math.max(0, Number(state.streak || 0));

    const progressDots = (used, max) => {
      const dots = [];
      for (let i = 0; i < max; i += 1) {
        dots.push(`<span class="redeem-earn-dot${i < used ? " is-filled" : ""}"></span>`);
      }
      return dots.join("");
    };

    earnTodayEl.innerHTML = `
      <div class="redeem-earn-head">
        <h2>Earn today</h2>
        <p>Daily limits reset at midnight. Extra logs or repeat quests won't stack points.</p>
      </div>
      <div class="redeem-earn-grid">
        <article class="redeem-earn-stat panel">
          <span class="redeem-earn-stat-icon" aria-hidden="true">🌿</span>
          <div>
            <p class="redeem-earn-stat-label">Today's points</p>
            <p class="redeem-earn-stat-value">${cat.formatNumber(status.pointsToday)}</p>
          </div>
        </article>
        <article class="redeem-earn-stat panel">
          <span class="redeem-earn-stat-icon" aria-hidden="true">🔥</span>
          <div>
            <p class="redeem-earn-stat-label">Daily streak</p>
            <p class="redeem-earn-stat-value">${cat.formatNumber(streak)}</p>
          </div>
        </article>
        <button type="button" class="redeem-earn-card panel${log.done ? " is-done" : ""}" data-nav="3">
          <div class="redeem-earn-card-art" aria-hidden="true">📋</div>
          <h3>Log activity</h3>
          <p>Save your carbon log once per day for eco points.</p>
          <div class="redeem-earn-dots">${progressDots(log.used, log.max)}</div>
          <p class="redeem-earn-foot">${log.done ? "Completed" : "Log"} <strong>${log.used}/${log.max}</strong></p>
        </button>
        <button type="button" class="redeem-earn-card panel${qp.done >= qp.max ? " is-done" : ""}" data-nav="0">
          <div class="redeem-earn-card-art" aria-hidden="true">✅</div>
          <h3>Daily eco-quests</h3>
          <p>Complete missions on Home by logging activities.</p>
          <div class="redeem-earn-dots">${progressDots(qp.done, qp.max)}</div>
          <p class="redeem-earn-foot">${qp.done >= qp.max ? "Completed" : "Quests"} <strong>${qp.done}/${qp.max}</strong></p>
        </button>
      </div>
    `;

    earnTodayEl.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => goToTab(Number(btn.dataset.nav)));
    });
  }

  function renderGoalCard(balance) {
    if (!goalCard) return;
    const cat = C();
    const goal = cat.getGoal();
    const { remaining, pct } = cat.progressMeta(balance, goal.cost);
    goalCard.innerHTML = `
      <p class="redeem-goal-label">Your goal</p>
      <div class="redeem-goal-row">
        <img class="redeem-goal-thumb" src="${goal.image}" alt="" loading="lazy" referrerpolicy="no-referrer" />
        <p class="redeem-goal-title">${goal.title}</p>
      </div>
      <div class="redeem-goal-progress">
        <div class="redeem-progress-track"><div class="redeem-progress-fill" style="width:${pct}%"></div></div>
        <div class="redeem-goal-meta">
          <span>${remaining > 0 ? `<strong>${cat.formatNumber(remaining)}</strong> to go` : "<strong>Goal reached!</strong>"}</span>
        </div>
      </div>
      <p class="redeem-goal-link"><button type="button" data-action="manage-goal">Manage rewards ›</button></p>
    `;
  }

  function renderTabs() {
    if (!tabsContainer) return;
    tabsContainer.innerHTML = tabs
      .map(
        (tab) =>
          `<button type="button" class="redeem-tab ${tab.id === activeTab ? "is-active" : ""}" data-tab="${tab.id}">${tab.label}</button>`
      )
      .join("");

    tabsContainer.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        activeTab = button.dataset.tab;
        renderTabs();
        applyTabFilter();
      });
    });
  }

  function applyTabFilter() {
    if (!sectionsContainer) return;
    const config = tabs.find((t) => t.id === activeTab) || tabs[0];
    sectionsContainer.querySelectorAll(".redeem-section").forEach((el) => {
      const visible = config.sectionIds.includes(el.dataset.section);
      el.classList.toggle("is-hidden", !visible);
    });
  }

  function renderSections() {
    if (!page || !window.EcoRedeemCatalog) return;
    const cat = C();
    const sections = cat.sections;
    const balance = Math.max(0, Number(getState().ecoPoints || 0));

    if (pointsLabel) {
      pointsLabel.textContent = `${cat.formatNumber(balance)} pts`;
    }

    renderGoalCard(balance);
    renderEarnToday();

    const parts = sections.map((section) => {
      const hidden = !tabs.find((t) => t.id === activeTab)?.sectionIds.includes(section.id);
      const hiddenClass = hidden ? " is-hidden" : "";

      if (section.recent) {
        const orders = cat.getOrders();
        const cards =
          orders.length > 0
            ? orders
                .slice(0, 6)
                .map(
                  (order) => `
              <div class="redeem-small-card redeem-recent-card">
                <div class="card-art"><img src="${order.image}" alt="" loading="lazy" referrerpolicy="no-referrer" /></div>
                <div class="card-body">
                  <p class="card-title">${order.title}</p>
                  ${renderPricing(order.cost, order.originalCost)}
                </div>
              </div>
            `
                )
                .join("")
            : `<p class="redeem-empty-inline">No orders yet. Redeem a reward to see it here.</p>`;

        return `
          <section class="redeem-section${hiddenClass}" id="redeem-section-${section.id}" data-section="${section.id}">
            ${renderSectionHead(section.title, false)}
            <div class="redeem-recent-layout">${cards}</div>
          </section>
        `;
      }

      if (section.empty) {
        return `
          <section class="redeem-section${hiddenClass}" id="redeem-section-${section.id}" data-section="${section.id}">
            ${renderSectionHead(section.title, true)}
            <div class="redeem-empty" role="status">
              <div class="redeem-empty-icon" aria-hidden="true">🎴</div>
              <h3>Nothing to show right now</h3>
              <p>Rewards change often. Check back later for more options.</p>
            </div>
          </section>
        `;
      }

      return `
        <section class="redeem-section${hiddenClass}" id="redeem-section-${section.id}" data-section="${section.id}">
          ${renderSectionHead(section.title, true)}
          <div class="redeem-section-layout redeem-section-layout--mobile">
            ${renderBigCard(section.hero, balance)}
            <div class="redeem-card-grid">
              ${section.items.map((item) => renderSmallCard(item, balance)).join("")}
            </div>
          </div>
        </section>
      `;
    });

    sectionsContainer.innerHTML = parts.join("");
    bindSectionEvents();
  }

  function bindSectionEvents() {
    if (!sectionsContainer) return;
    sectionsContainer.querySelectorAll('[data-action="view-all"]').forEach((button) => {
      button.addEventListener("click", () => {
        updateFeedback(`View all ${button.dataset.section} — coming soon.`);
      });
    });

    const historyBtn = sectionsContainer.querySelector('[data-action="history"]');
    if (historyBtn) {
      historyBtn.addEventListener("click", () => {
        const count = C().getOrders().length;
        updateFeedback(
          count
            ? `You have ${count} recent order${count === 1 ? "" : "s"}.`
            : "No orders yet. Redeem a reward to see it here."
        );
      });
    }
  }

  function updateFeedback(message) {
    if (!feedback) return;
    if (!message) {
      feedback.hidden = true;
      return;
    }
    feedback.hidden = false;
    feedback.textContent = message;
  }

  function bindGoalCard() {
    if (!goalCard) return;
    goalCard.addEventListener("click", (event) => {
      const btn = event.target.closest('[data-action="manage-goal"]');
      if (!btn) return;
      const cat = C();
      const goal = cat.getGoal();
      updateFeedback(`Your goal: ${goal.title} (${cat.formatNumber(goal.cost)} pts). Open any reward to change it.`);
    });
  }

  function init() {
    if (!page || !window.EcoRedeemCatalog) return;
    renderTabs();
    renderSections();
    bindGoalCard();
  }

  function boot() {
    if (!page || !window.EcoRedeemCatalog) return;
    if (started) {
      renderSections();
      return;
    }
    started = true;
    init();
  }

  window.ecotrackRefreshRedeem = boot;

  window.addEventListener("ecoxp:change", boot);
  window.addEventListener("ecotrack:logs-changed", (e) => {
    const d = (e && e.detail) || {};
    if (d.source === "mobile-core") return;
    boot();
  });
  window.addEventListener("ecotrack:gamification-changed", boot);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      if (window.__ecoState) boot();
      else window.addEventListener("ecoxp:change", boot, { once: true });
    });
  } else if (window.__ecoState) {
    boot();
  } else {
    window.addEventListener("ecoxp:change", boot, { once: true });
  }
})();
