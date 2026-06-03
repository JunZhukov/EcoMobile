<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>EcoTrack Mobile</title>
  <meta name="theme-color" content="#0f2218" />
  <script src="theme.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <link rel="stylesheet" href="Navbar.css" />
  <link rel="stylesheet" href="Homepage.css" />
  <link rel="stylesheet" href="dashboard.css" />
  <link rel="stylesheet" href="dashboard-gamified.css" />
  <link rel="stylesheet" href="mobile-extra.css" />
  <link rel="stylesheet" href="mobile-polish.css" />
  <link rel="stylesheet" href="mobile-home.css" />
  <link rel="stylesheet" href="mobile-overview.css" />
  <link rel="stylesheet" href="mobile-analytics.css" />
  <link rel="stylesheet" href="activity-log.css" />
  <link rel="stylesheet" href="mobile-log.css" />
  <link rel="stylesheet" href="mobile-eco-scroll.css" />
  <link rel="stylesheet" href="mobile-touch.css" />
  <link rel="stylesheet" href="app.css" />
  <link rel="stylesheet" href="alerts.css" />
  <link rel="stylesheet" href="mobile-theme-light.css" />
  <link rel="stylesheet" href="mobile-sprout.css" />
  <link rel="stylesheet" href="redeem.css" />
  <link rel="stylesheet" href="mobile-redeem.css" />
  <link rel="stylesheet" href="mobile-shell.css" />
</head>
<body class="ecotrack-mobile-app no-floating-pet">
  <header class="topbar">
    <a class="topbar-brand" href="#" aria-label="EcoTrack home">
      <img src="Logo.png" alt="EcoTrack" />
    </a>
    <div class="topbar-actions">
      <div class="topbar-streak" role="button" aria-label="Daily streak">
        <span class="streak-flame">🔥</span>
        <span><span id="streakCount">1</span> day streak</span>
      </div>
      <button class="topbar-icon topbar-sprout-btn" id="topbarSproutBtn" type="button" aria-label="Open Sprout companion" title="Sprout">
        🌱
      </button>
      <a class="topbar-icon" href="./settings.html" aria-label="Settings">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.86l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.86-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.86.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.86l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.86.34h.04A1.7 1.7 0 0 0 10 3.04V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.86-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.04a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.03Z" />
        </svg>
      </a>
    </div>
  </header>

  <div class="mobile-pages-viewport" id="mobilePagesViewport">
  <main class="pages-container" id="pagesContainer">
    <section class="page eco-scroll" id="page-home">
      <div class="mobile-home-dashboard">
        <section class="home-hero m-home-hero" aria-labelledby="welcomeHeading">
          <div class="home-hero-leaves" aria-hidden="true">
            <span class="leaf leaf-1">🍃</span>
            <span class="leaf leaf-2">🌿</span>
            <span class="leaf leaf-3">🍀</span>
            <span class="leaf leaf-4">🌱</span>
          </div>
          <div class="home-hero-text">
            <p class="home-hero-eyebrow">Mission control</p>
            <h1 class="home-greeting" id="welcomeHeading">Welcome, <span id="welcomeName">User</span>!</h1>
            <p class="home-quote">&ldquo;Do not wait for a change of environment before you act. Cause a change of environment through action.&rdquo;</p>
          </div>
          <a href="#" class="home-log-fab" id="jumpToLog" aria-label="Log activity"><span aria-hidden="true">+</span></a>
        </section>

        <section class="home-stats m-home-stats" aria-label="Champion stats">
          <article class="stat-tile stat-tile--level">
            <span class="stat-tile-icon" aria-hidden="true">🏆</span>
            <div class="stat-tile-body">
              <p class="stat-tile-label">Level</p>
              <p class="stat-tile-value" id="statLevel">1</p>
            </div>
          </article>
          <article class="stat-tile stat-tile--xp">
            <span class="stat-tile-icon" aria-hidden="true">⚡</span>
            <div class="stat-tile-body">
              <p class="stat-tile-label">Total XP</p>
              <p class="stat-tile-value" id="statXp">0</p>
            </div>
          </article>
          <article class="stat-tile stat-tile--quests">
            <span class="stat-tile-icon" aria-hidden="true">🎯</span>
            <div class="stat-tile-body">
              <p class="stat-tile-label">Quests today</p>
              <p class="stat-tile-value" id="statQuests">0/4</p>
            </div>
          </article>
          <article class="stat-tile stat-tile--badges">
            <span class="stat-tile-icon" aria-hidden="true">🏅</span>
            <div class="stat-tile-body">
              <p class="stat-tile-label">Badges</p>
              <p class="stat-tile-value" id="statBadges">0/50</p>
            </div>
          </article>
        </section>

        <article class="home-card home-card--streak m-streak-card">
          <div class="home-card-head">
            <p class="home-card-label">Streak central</p>
            <span class="home-card-badge home-card-badge--mult" id="homeStreakMult" hidden>x1</span>
          </div>
          <p class="home-streak-days"><span id="homeStreakDays">0</span> <span class="home-streak-unit">Days</span></p>
          <p class="home-card-meta">Current daily action streak</p>
          <div class="streak-week" id="homeStreakWeek" aria-label="This week"></div>
        </article>

        <article class="home-card home-card--missions m-missions-card">
          <div class="home-card-head">
            <p class="home-card-label">Daily missions</p>
            <span class="home-card-badge" id="missionsBadge">0/4</span>
          </div>
          <div class="missions-progress" aria-hidden="true">
            <div class="missions-progress-fill" id="missionsProgressFill"></div>
          </div>
          <ul class="missions-list" id="missionsList"></ul>
          <a href="#" class="missions-cta" id="openOverview">
            <span>Open missions on dashboard</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
            </svg>
          </a>
        </article>

      <article class="home-card home-card--tip m-tip-card">
        <div class="home-card-head">
          <p class="home-card-label">Daily eco-tip</p>
          <span class="home-card-art home-card-art--small" aria-hidden="true">💡</span>
        </div>
        <span class="home-tip-chip" id="homeTipChip">Transportation tip</span>
        <p class="home-card-sub home-card-sub--strong" id="homeTipBody">
          Consider walking for trips under 1 km.
        </p>
      </article>
      </div>
    </section>

    <section class="page eco-scroll" id="page-overview">
      <div class="overview-content m-overview">
        <section class="db-hero m-db-hero" aria-label="Eco footprint summary">
          <div class="db-hero-leaves" aria-hidden="true">
            <span class="leaf leaf-1">🍃</span>
            <span class="leaf leaf-2">🌿</span>
            <span class="leaf leaf-3">🍀</span>
            <span class="leaf leaf-4">🌱</span>
          </div>
          <div class="db-hero-text">
            <p class="db-hero-eyebrow">Mission control</p>
            <h1 class="db-hero-title">Your Eco <span>Dashboard</span></h1>
            <p class="db-hero-sub">Track your monthly carbon footprint and keep the streak alive.</p>
          </div>
          <div class="db-hero-stat-block">
            <p class="db-hero-stat-label">Overall footprint this month</p>
            <p class="db-hero-stat" id="dbHeroStat">0.0<span class="db-hero-stat-unit">kg CO₂</span></p>
            <div class="db-hero-chips">
              <span class="db-chip db-chip--good" id="dbHeroVsChip" hidden>
                <span class="db-chip-arrow" id="dbHeroVsArrow" aria-hidden="true">▼</span>
                <span id="dbHeroVsText"><strong>0%</strong> vs last month</span>
              </span>
              <span class="db-chip db-chip--neutral">
                <span class="db-chip-icon" aria-hidden="true">🎯</span>
                <span>Goal: <strong>120 kg</strong></span>
              </span>
            </div>
          </div>
          <a href="#" class="dashboard-log-fab m-log-fab" id="overviewLogFab" aria-label="Log activity"><span aria-hidden="true">+</span></a>
        </section>

        <section class="db-stats m-db-stats" aria-label="Emission breakdown" id="dbStats">
          <article class="db-stat-tile db-stat-tile--transport" data-stat="transport">
            <span class="db-stat-tile-icon" aria-hidden="true">🚗</span>
            <div class="db-stat-tile-body">
              <p class="db-stat-tile-label">Transport</p>
              <p class="db-stat-tile-value"><span data-stat-value>0.0</span><span class="db-stat-tile-unit">kg</span></p>
              <div class="db-stat-tile-bar"><span data-stat-bar style="width: 0%"></span></div>
              <p class="db-stat-tile-sub" data-stat-sub>0% of total</p>
            </div>
          </article>
          <article class="db-stat-tile db-stat-tile--food" data-stat="food">
            <span class="db-stat-tile-icon" aria-hidden="true">🥗</span>
            <div class="db-stat-tile-body">
              <p class="db-stat-tile-label">Food</p>
              <p class="db-stat-tile-value"><span data-stat-value>0.0</span><span class="db-stat-tile-unit">kg</span></p>
              <div class="db-stat-tile-bar"><span data-stat-bar style="width: 0%"></span></div>
              <p class="db-stat-tile-sub" data-stat-sub>0% of total</p>
            </div>
          </article>
          <article class="db-stat-tile db-stat-tile--energy" data-stat="energy">
            <span class="db-stat-tile-icon" aria-hidden="true">💡</span>
            <div class="db-stat-tile-body">
              <p class="db-stat-tile-label">Energy</p>
              <p class="db-stat-tile-value"><span data-stat-value>0.0</span><span class="db-stat-tile-unit">kg</span></p>
              <div class="db-stat-tile-bar"><span data-stat-bar style="width: 0%"></span></div>
              <p class="db-stat-tile-sub" data-stat-sub>0% of total</p>
            </div>
          </article>
        </section>

        <div class="dashboard-grid dashboard-grid--gamified m-overview-grid">
          <section class="panel panel--improvement m-panel">
            <h2 class="panel-title">Comparison</h2>
            <div class="improvement-body m-improvement-body">
              <div class="chart-wrap m-chart-wrap">
                <canvas id="improvementChart" data-chart="eco-trend"></canvas>
              </div>
              <div class="improvement-stat improvement-stat--gamified" id="dbImproveStat">
                <span class="improvement-trophy" aria-hidden="true">🏆</span>
                <p class="label" id="dbImproveLabel">You improved by</p>
                <p class="big-stat" id="dbImprovePct">—</p>
                <p class="sub" id="dbImproveSub">Log activities to compare months</p>
              </div>
            </div>
          </section>

          <section class="panel panel--suggestions m-panel" id="eco-suggestions" data-ai-state="idle">
            <div class="suggestions-head">
              <h2 class="panel-title">Improve your Impact</h2>
              <div class="suggestions-meta">
                <span class="ai-status" data-ai-status hidden>Asking the EcoTrack AI…</span>
                <button type="button" class="ai-refresh" data-ai-refresh aria-label="Refresh AI suggestions"><span>Refresh</span></button>
              </div>
            </div>
            <div class="suggestion-cards">
              <article class="sugg-card sugg-card--transport">
                <span class="sugg-icon" aria-hidden="true">🚶</span>
                <div class="sugg-body">
                  <h3 class="sugg-title">Walk short trips</h3>
                  <p class="sugg-text">Swap short drives for walking when possible.</p>
                </div>
                <span class="sugg-reward">+40 XP</span>
              </article>
            </div>
          </section>

          <section class="panel panel--progress m-panel">
            <h2 class="panel-title">Your Progress</h2>
            <div class="progress-grid m-progress-grid">
              <div class="recent-activity-card m-recent-card" id="recentActivities">
                <div class="recent-activity-head">
                  <div>
                    <h3 class="recent-activity-title">Recent Activities</h3>
                    <p class="recent-activity-sub">Your latest logged footprint entries.</p>
                  </div>
                  <a href="#" class="recent-activity-add" id="overviewAddLog" aria-label="Log new activity"><span aria-hidden="true">+</span></a>
                </div>
                <div class="recent-activity-summary">
                  <span id="recentActivityCount">0 logs</span>
                  <strong id="recentActivityTotal">0.0 kg CO₂</strong>
                </div>
                <ul class="recent-activity-list eco-scroll" id="recentActivityList"></ul>
              </div>

              <div class="quests-badges-row m-quests-badges">
                <div class="quests-card m-quests-card" id="eco-quests">
                  <div class="quests-header">
                    <h3 class="quests-title">Today&rsquo;s Eco-Quests</h3>
                    <span class="quests-meta" id="questsMeta">0/4 completed today</span>
                  </div>
                  <ul class="quest-list" id="questList"></ul>
                  <div class="main-quests eco-scroll" aria-labelledby="mainQuestsHeading">
                    <div class="quests-header main-quests-header">
                      <h3 class="quests-title" id="mainQuestsHeading">Main quests</h3>
                      <span class="quests-meta" id="mainQuestsMeta">0/5</span>
                    </div>
                    <ul class="main-quest-list" id="mainQuestList"></ul>
                  </div>
                </div>

                <div class="badges-card m-badges-card">
                  <div class="badges-header">
                    <h3 class="badges-title">Badges</h3>
                    <span class="badges-meta" id="badgesMeta">0/50 earned</span>
                  </div>
                  <div class="badges-scroll eco-scroll">
                    <div class="badge-grid" id="badgeGrid"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page eco-scroll" id="page-analytics">
      <div class="m-analytics">
        <section class="db-hero db-hero--analytics" aria-label="Emissions analytics summary">
          <div class="db-hero-leaves" aria-hidden="true">
            <span class="leaf leaf-1">📈</span>
            <span class="leaf leaf-2">🌿</span>
            <span class="leaf leaf-3">📊</span>
            <span class="leaf leaf-4">🍃</span>
          </div>
          <div class="db-hero-text">
            <p class="db-hero-eyebrow">Insights &amp; trends</p>
            <h1 class="db-hero-title">Analytics <span>HQ</span></h1>
            <p class="db-hero-sub" id="analyticsHeroSub">See how your eco-actions are bending the curve, day over day.</p>
          </div>
          <div class="db-hero-stat-block">
            <p class="db-hero-stat-label" id="analyticsHeroLabel">Saved vs previous period</p>
            <p class="db-hero-stat" id="analyticsHeroStat">0<span class="db-hero-stat-unit">kg CO₂</span></p>
            <div class="db-hero-chips">
              <span class="db-chip db-chip--good" id="analyticsHeroChip">
                <span class="db-chip-arrow" aria-hidden="true">▼</span>
                <span><strong id="analyticsHeroPct">0%</strong> footprint</span>
              </span>
              <span class="db-chip db-chip--neutral">
                <span class="db-chip-icon" aria-hidden="true">📅</span>
                <span>Last <strong id="analyticsHeroRange">7 days</strong></span>
              </span>
            </div>
          </div>
        </section>

        <section class="analytics-toolbar" aria-label="Time range">
          <div class="analytics-range" role="tablist" aria-label="Pick a range">
            <button type="button" class="analytics-range-btn is-active" role="tab" aria-selected="true" data-range="7" aria-label="Last 7 days">7 days</button>
            <button type="button" class="analytics-range-btn" role="tab" aria-selected="false" data-range="30" aria-label="Last 30 days">30 days</button>
            <button type="button" class="analytics-range-btn" role="tab" aria-selected="false" data-range="90" aria-label="Last 90 days">90 days</button>
          </div>
        </section>

        <div class="dashboard-grid dashboard-grid--analytics">
          <section class="panel panel--analytics-trend">
            <div class="panel-head">
              <h2 class="panel-title">Daily emissions</h2>
              <span class="panel-pill" id="analyticsTotal">0.0 kg</span>
            </div>
            <div class="chart-wrap chart-wrap--analytics">
              <canvas id="analyticsDailyChart" data-chart="analytics-daily"></canvas>
            </div>
            <p class="analytics-caption" id="analyticsCaption">Log activities to see your daily emissions trend.</p>
          </section>

          <section class="panel panel--analytics-stats">
            <h2 class="panel-title">Quick stats</h2>
            <ul class="analytics-stats-grid" role="list">
              <li class="analytics-stat">
                <span class="analytics-stat-icon" aria-hidden="true">📊</span>
                <div>
                  <p class="analytics-stat-label">Daily average</p>
                  <p class="analytics-stat-value" id="analyticsAvg">0.0 kg</p>
                </div>
              </li>
              <li class="analytics-stat">
                <span class="analytics-stat-icon analytics-stat-icon--good" aria-hidden="true">🌱</span>
                <div>
                  <p class="analytics-stat-label">Best day (lowest)</p>
                  <p class="analytics-stat-value" id="analyticsBest">— kg</p>
                </div>
              </li>
              <li class="analytics-stat">
                <span class="analytics-stat-icon analytics-stat-icon--warn" aria-hidden="true">⚠️</span>
                <div>
                  <p class="analytics-stat-label">Highest day</p>
                  <p class="analytics-stat-value" id="analyticsWorst">— kg</p>
                </div>
              </li>
              <li class="analytics-stat">
                <span class="analytics-stat-icon" aria-hidden="true">📝</span>
                <div>
                  <p class="analytics-stat-label">Logs in range</p>
                  <p class="analytics-stat-value" id="analyticsCount">0</p>
                </div>
              </li>
            </ul>
          </section>

          <section class="panel panel--comparison">
            <h2 class="panel-title">Period comparison</h2>
            <div class="comparison-grid">
              <div class="comparison-card">
                <span class="comparison-icon" aria-hidden="true">📅</span>
                <p class="label" id="analyticsPrevLabel">Previous 7 days</p>
                <p class="value" id="analyticsPrevTotal">0.0 kg</p>
                <p class="sub">baseline</p>
              </div>
              <div class="comparison-card comparison-card--current">
                <span class="comparison-icon comparison-icon--good" aria-hidden="true">🌱</span>
                <p class="label" id="analyticsCurLabel">This 7 days</p>
                <p class="value" id="analyticsCurTotal">0.0 kg</p>
                <p class="sub" id="analyticsCompareSub">No data yet</p>
              </div>
            </div>
          </section>

          <section class="panel panel--category-mix">
            <h2 class="panel-title">Share by category</h2>
            <ul class="category-bars category-bars--gamified" id="analyticsCategoryBars">
              <li data-cat="transport">
                <span class="category-name"><span class="category-emoji" aria-hidden="true">🚗</span> Transport</span>
                <span class="category-track"><span class="category-fill" data-cat-fill="transport" style="width: 0%"></span></span>
                <span class="category-pct" data-cat-pct="transport">0%</span>
              </li>
              <li data-cat="energy">
                <span class="category-name"><span class="category-emoji" aria-hidden="true">💡</span> Energy</span>
                <span class="category-track"><span class="category-fill" data-cat-fill="energy" style="width: 0%"></span></span>
                <span class="category-pct" data-cat-pct="energy">0%</span>
              </li>
              <li data-cat="food">
                <span class="category-name"><span class="category-emoji" aria-hidden="true">🥗</span> Food</span>
                <span class="category-track"><span class="category-fill" data-cat-fill="food" style="width: 0%"></span></span>
                <span class="category-pct" data-cat-pct="food">0%</span>
              </li>
            </ul>
            <p class="analytics-caption analytics-caption--soft" id="analyticsCategoryCaption">Log a few activities to see how your footprint splits.</p>
          </section>
        </div>
      </div>
    </section>

    <section class="page eco-scroll" id="page-log">
      <div class="m-log-page">
        <section class="log-hero m-log-hero">
          <div>
            <p class="log-eyebrow">Carbon calculator</p>
            <h1>Log today's activity</h1>
            <p>Tell Ecotrack what you ate, how you travelled, and your electricity bill estimate.</p>
          </div>
        </section>
        <section class="log-layout m-log-layout">
<aside class="calculator-card" aria-live="polite">
              <p class="calculator-label">Estimated footprint</p>
              <p class="calculator-total"><span id="totalFootprint">0.0</span> kg CO₂</p>
              <div class="calculator-breakdown">
                <p data-row="food"><span>🥗 Food</span><strong id="foodFootprint">0.0 kg</strong></p>
                <p data-row="transport"><span>🚗 Transport</span><strong id="transportFootprint">0.0 kg</strong></p>
                <p data-row="electricity"><span>💡 Electricity (monthly)</span><strong id="electricFootprint">0.0 kg</strong></p>
              </div>
              <p class="calculator-note">
                This is an estimate for reflection, not an official carbon audit.
              </p>
            </aside>
<form class="log-form eco-scroll" id="activityLogForm">
              <p class="log-form-help">
                Toggle the categories you want to log today. Disabled categories won't be saved or counted.
              </p>

              <fieldset class="log-section" data-category="food" id="logSectionFood">
                <header class="log-section-head">
                  <div class="log-section-title">
                    <span class="log-section-icon" aria-hidden="true">🥗</span>
                    <div>
                      <h2>Food</h2>
                      <p>Pick what you ate and weigh it in grams. Add as many items as you want.</p>
                    </div>
                  </div>
                  <label class="log-toggle">
                    <input type="checkbox" id="enableFood" checked />
                    <span class="log-toggle-track" aria-hidden="true"></span>
                    <span class="log-toggle-label">Include</span>
                  </label>
                </header>
                <div class="log-section-body">
                  <div class="log-add-row">
                    <label class="log-field">
                      <span>Food item</span>
                      <div class="log-select-wrap">
                      <select id="foodChoice" class="eco-scroll">
                        <optgroup label="Meat &amp; seafood">
                          <option value="beef">🥩 Beef</option>
                          <option value="lamb">🍖 Lamb</option>
                          <option value="pork">🥓 Pork</option>
                          <option value="chicken">🍗 Chicken</option>
                          <option value="fish">🐟 Fish</option>
                          <option value="shrimp">🍤 Shrimp / shellfish</option>
                        </optgroup>
                        <optgroup label="Dairy &amp; eggs">
                          <option value="cheese">🧀 Cheese</option>
                          <option value="milk">🥛 Milk</option>
                          <option value="yogurt">🥣 Yogurt</option>
                          <option value="eggs">🥚 Eggs</option>
                          <option value="butter">🧈 Butter</option>
                        </optgroup>
                        <optgroup label="Grains &amp; carbs">
                          <option value="rice">🍚 Rice</option>
                          <option value="pasta">🍝 Pasta / noodles</option>
                          <option value="bread">🍞 Bread</option>
                          <option value="cereal">🥣 Cereal / oats</option>
                          <option value="corn">🌽 Corn</option>
                        </optgroup>
                        <optgroup label="Plant protein">
                          <option value="tofu">🟫 Tofu / tempeh</option>
                          <option value="beans">🫘 Beans / lentils</option>
                          <option value="nuts">🥜 Nuts</option>
                        </optgroup>
                        <optgroup label="Vegetables">
                          <option value="vegetables">🥦 Vegetables (mixed)</option>
                          <option value="potato">🥔 Potato</option>
                          <option value="tomato">🍅 Tomato</option>
                        </optgroup>
                        <optgroup label="Fruits">
                          <option value="fruits">🍎 Fruits (mixed)</option>
                          <option value="banana">🍌 Banana</option>
                          <option value="berries">🫐 Berries</option>
                        </optgroup>
                        <optgroup label="Drinks &amp; treats">
                          <option value="chocolate">🍫 Chocolate</option>
                          <option value="icecream">🍦 Ice cream</option>
                          <option value="coffee">☕ Coffee (brewed)</option>
                          <option value="tea">🍵 Tea</option>
                          <option value="soda">🥤 Soda / soft drink</option>
                          <option value="beer">🍺 Beer</option>
                        </optgroup>
                      </select>
                      <span class="log-select-chevron" aria-hidden="true"></span>
                      </div>
                    </label>
                    <label class="log-field log-field--narrow">
                      <span>Weight (grams)</span>
                      <div class="log-number-wrap">
                        <input id="foodGrams" type="number" min="0" step="10" value="200" />
                        <div class="log-number-arrows" aria-hidden="true">
                          <button type="button" class="log-step-btn" data-step="up" tabindex="-1" aria-label="Increase grams"></button>
                          <button type="button" class="log-step-btn" data-step="down" tabindex="-1" aria-label="Decrease grams"></button>
                        </div>
                      </div>
                    </label>
                    <button type="button" class="log-add-btn" id="addFoodBtn">
                      <span class="log-add-btn-icon" aria-hidden="true">+</span>
                      <span class="log-add-btn-label">Add food</span>
                    </button>
                  </div>
                  <ul class="log-entries" id="foodEntries" aria-label="Food items added today"></ul>
                  <p class="log-empty" id="foodEmpty">No food added yet — pick an item, set grams, and tap Add food.</p>
                </div>
              </fieldset>

              <fieldset class="log-section" data-category="transport" id="logSectionTransport">
                <header class="log-section-head">
                  <div class="log-section-title">
                    <span class="log-section-icon" aria-hidden="true">🚗</span>
                    <div>
                      <h2>Transport</h2>
                      <p>Log every trip — pick the mode and the distance in kilometres.</p>
                    </div>
                  </div>
                  <label class="log-toggle">
                    <input type="checkbox" id="enableTransport" checked />
                    <span class="log-toggle-track" aria-hidden="true"></span>
                    <span class="log-toggle-label">Include</span>
                  </label>
                </header>
                <div class="log-section-body">
                  <div class="log-add-row">
                    <label class="log-field">
                      <span>Transport used</span>
                      <div class="log-select-wrap">
                      <select id="transportChoice" class="eco-scroll">
                        <optgroup label="Active">
                          <option value="walk">🚶 Walk</option>
                          <option value="bike">🚲 Bike</option>
                        </optgroup>
                        <optgroup label="Low-carbon">
                          <option value="escooter">🛴 E-scooter / e-bike</option>
                          <option value="train">🚆 LRT / MRT / train</option>
                          <option value="ev">🔋 Electric car</option>
                        </optgroup>
                        <optgroup label="Public &amp; shared">
                          <option value="jeepney">🚐 Jeepney</option>
                          <option value="bus">🚌 Bus</option>
                          <option value="trike">🛺 Tricycle</option>
                          <option value="carpool">👥 Carpool (3+ riders)</option>
                        </optgroup>
                        <optgroup label="Private">
                          <option value="motor">🏍️ Motorcycle</option>
                          <option value="hybrid">🚙 Hybrid car</option>
                          <option value="car">🚗 Car (gasoline)</option>
                          <option value="cardiesel">🚙 Car (diesel)</option>
                        </optgroup>
                        <optgroup label="On-demand">
                          <option value="ridehail">🚕 Ride-hail (Grab)</option>
                          <option value="taxi">🚖 Taxi</option>
                        </optgroup>
                        <optgroup label="Long distance">
                          <option value="flight">✈️ Domestic flight</option>
                        </optgroup>
                      </select>
                      <span class="log-select-chevron" aria-hidden="true"></span>
                      </div>
                    </label>
                    <label class="log-field log-field--narrow">
                      <span>Distance (km)</span>
                      <div class="log-number-wrap">
                        <input id="distanceKm" type="number" min="0" step="0.1" value="5" />
                        <div class="log-number-arrows" aria-hidden="true">
                          <button type="button" class="log-step-btn" data-step="up" tabindex="-1" aria-label="Increase distance"></button>
                          <button type="button" class="log-step-btn" data-step="down" tabindex="-1" aria-label="Decrease distance"></button>
                        </div>
                      </div>
                    </label>
                    <button type="button" class="log-add-btn" id="addTransportBtn">
                      <span class="log-add-btn-icon" aria-hidden="true">+</span>
                      <span class="log-add-btn-label">Add trip</span>
                    </button>
                  </div>
                  <ul class="log-entries" id="transportEntries" aria-label="Trips added today"></ul>
                  <p class="log-empty" id="transportEmpty">No trips added yet — pick a mode, set the distance, and tap Add trip.</p>
                </div>
              </fieldset>

              <fieldset class="log-section" data-category="electricity" id="logSectionElectricity">
                <header class="log-section-head">
                  <div class="log-section-title">
                    <span class="log-section-icon" aria-hidden="true">💡</span>
                    <div>
                      <h2>Electricity</h2>
                      <p>Enter your monthly electricity usage in kWh.</p>
                    </div>
                  </div>
                  <label class="log-toggle">
                    <input type="checkbox" id="enableElectricity" checked />
                    <span class="log-toggle-track" aria-hidden="true"></span>
                    <span class="log-toggle-label">Include</span>
                  </label>
                </header>
                <div class="log-section-body">
                  <label class="log-field">
                      <span>Monthly electricity usage (kWh)</span>
                      <div class="log-number-wrap log-number-wrap--wide">
                        <input id="electricKwh" type="number" min="0" step="1" value="" />
                        <div class="log-number-arrows" aria-hidden="true">
                          <button type="button" class="log-step-btn" data-step="up" tabindex="-1" aria-label="Increase kWh"></button>
                          <button type="button" class="log-step-btn" data-step="down" tabindex="-1" aria-label="Decrease kWh"></button>
                        </div>
                      </div>
                    </label>
                </div>
              </fieldset>

              <label class="log-field">
                <span>Optional note</span>
                <input id="activityNote" type="text" maxlength="80" placeholder="Example: lunch + commute to school" />
              </label>

              <div class="log-actions">
                <button class="log-save-btn" type="submit">Save activity</button>
                <button class="log-secondary-btn" type="button" id="resetLogForm">Reset</button>
              </div>
            </form>
        </section>
        <section class="m-log-recent panel">
          <h2 class="m-log-recent-title">Recent logs</h2>
          <ul id="logList" class="log-recent-list eco-scroll" aria-live="polite"></ul>
        </section>
      </div>
    </section>

    <section class="page" id="page-rewards">
      <div class="m-redeem-page redeem-hero">
        <div class="redeem-points-head">
          <div class="redeem-balance-pill" aria-label="Eco points balance">
            <span class="redeem-balance-icon" aria-hidden="true">🌿</span>
            <span id="redeemPointsLabel">0 pts</span>
          </div>
        </div>
        <header class="redeem-page-head">
          <div class="redeem-heading">
            <p class="redeem-eyebrow">Rewards catalog</p>
            <h1>Redeem</h1>
            <p class="redeem-subtitle">Discover gift cards, donations, and sweepstakes — spend the eco points you earn from logging activities.</p>
          </div>
          <aside class="redeem-goal-card panel" id="redeemGoalCard" aria-label="Your reward goal"></aside>
        </header>
        <section class="redeem-earn" id="redeemEarnToday" aria-label="Today's point earning limits"></section>
        <nav class="redeem-tabs" id="redeemTabs" aria-label="Reward categories"></nav>
        <div id="redeemSections" class="redeem-sections"></div>
        <p id="redeemFeedback" class="redeem-feedback" hidden></p>
      </div>
    </section>
  </main>
  </div>

  <div class="nav-holder">
    <div class="navbar">
      <div class="nav-indicator" id="indicator"></div>
      <div class="nav-item active" data-page="0"><i class="fa-solid fa-house"></i><span>Home</span></div>
      <div class="nav-item" data-page="1"><i class="fa-solid fa-chart-pie"></i><span>Overview</span></div>
      <div class="nav-item" data-page="2"><i class="fa-solid fa-chart-line"></i><span>Analytics</span></div>
      <div class="nav-item" data-page="3"><i class="fa-solid fa-plus"></i><span>Log</span></div>
      <div class="nav-item" data-page="4"><i class="fa-solid fa-gift"></i><span>Rewards</span></div>
    </div>
  </div>

  <script src="mobile-api.js"></script>
  <script src="alerts.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js"></script>
  <script src="dashboard.js"></script>
  <script src="dashboard-overview.js"></script>
  <script src="quest-validation.js"></script>
  <script src="gamification.js"></script>
  <script src="redeem-catalog.js"></script>
  <script src="mobile-redeem.js"></script>
  <script src="ai-suggestions.js"></script>
  <script src="mobile-core.js"></script>
  <script src="analytics.js"></script>
  <script src="activity-log.js"></script>
  <script src="mobile-overview.js"></script>
  <script src="mobile-home-ui.js"></script>
</body>
</html>