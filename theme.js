<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
<title>Ecotrack Mobile</title>

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"/>
<link rel="stylesheet" href="Navbar.css"/>
<style>
/*
for scrolling
*/

body{
  overflow-y:auto;   /* change from hidden */
  overflow-x:hidden;
}

.page{
  overflow-y:auto;
  overflow-x:hidden;
  align-items:center; /* centers all sections */
  gap:20px;
}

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
      background:
        radial-gradient(circle at top left, #2ecc71 0%, transparent 40%),
        radial-gradient(circle at bottom right, #27ae60 0%, transparent 40%),
        linear-gradient(135deg, #08120d, #10251a, #08120d);
      color: #fff;
      font-family: 'Inter', sans-serif;
      overflow: hidden; /* Vital for app feel */
      height: 100vh;
      background-attachment: fixed; 
      background-size: cover;
      overflow: hidden;
    }
    
    .track {
    /* ... your other styles ... */
    user-select: none; /* Prevents text highlighting while swiping */
    -webkit-user-drag: none; /* Prevents image dragging ghosting */
}

.pages-container {
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  width: 400vw;
  height: 100%;
}
    

    .page {
      width: 100vw;
      height: 100vh;
      padding: 15px; /* Reduced padding for mobile */
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
    }

    /* ===================================================================
       COMPACT MOBILE GLASS CARD
       =================================================================== */
    .home-hero {

      position: relative;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      border-radius: 24px;
      padding: 20px;
      width: 100%;
      max-width: 450px; /* Mobile width cap */
      margin: 0 auto;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      display: flex;
      flex-direction: column; /* Stacked for mobile */
      gap: 1.2rem;
      animation: floatIn 0.4s ease-out forwards;
      margin-top: 200px;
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
    margin-top: 18px;
    display: flex;
    align-items: center;
    /* This pushes content to the far left and far right */
    justify-content: space-between; 
    
    /* Optional: Ensure the button has enough width to see the gap */
    width: 100%; 
    box-sizing: border-box;

    padding: 12px 16px; /* Increased side padding for a better look */
    border-radius: 12px;
    text-decoration: none;
    font-weight: 600;
    font-size: 13px;
    transition: 0.2s;
    background: #ffffff;
    color: #000;
}

/* This wrapper keeps the icon and text together on the left */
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
      grid-template-columns: 1fr 1fr; /* Side by side in mobile card */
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


.carousel-main-container {
  width: 100%;
  /* 1. CHANGE THIS to adjust the overall width of the carousel area */
  max-width: 450px; 
  margin: 20px auto 0 auto;
  margin-top: -5px;
}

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
  /* Adds a slight radius to match the cards */
  border-radius: 24px; 
}

.track {
  display: flex;
  /* 2. THE GAP between cards */
  gap: 15px; 
  transition: transform .45s cubic-bezier(.25, 1, .5, 1);
}

/* CARD SIZING */
.card {
  /* This ensures the card fills the viewport exactly */
  min-width: 100%; 
  /* 3. CHANGE THIS to adjust the height of the box */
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
    height: 6cap;
    background: None;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    backdrop-filter: blur(100px);
}

.topbar-brand img {
    height: 120px; /* Adjust based on your logo aspect ratio */
    width: auto;
    display: block;
    position: relative;
    left: -40px; /* Pull the logo slightly to the left */
}

/* Hide navigation links on mobile - they are already in your bottom Navbar */
.topbar-nav {
    display: none; 
}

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

.streak-flame {
    font-size: 0.9rem;
}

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

.topbar-icon svg {
    width: 20px;
    height: 20px;
}

.topbar-icon:active {
    transform: scale(0.9);
    background: rgba(255, 255, 255, 0.15);
}

/* --- TIP card ------------------------------------------------------ */

/* Update these in your <style> */
.home-card--tip {
  padding: 20px;
  width: 100%;
  max-width: 450px; /* Mobile width cap */
  margin: 0 auto;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  animation: floatIn 0.4s ease-out forwards;

  /* Use a subtle glass background if --card-bg isn't set */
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
  /* Gold/Amber theme for the tip */
  background: linear-gradient(120deg, #facc15, #f59e0b);
  color: #1d2b24; /* Dark green text on gold chip */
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
   BADGE SHOWCASE (MOBILE)
========================================================= */
.badge-showcase-container {
  width: 100%;
  max-width: 450px; 
  margin: 20px auto 0 auto;
}

.badge-viewport {
  width: 100%;
  overflow-x: auto;
  /* Hide scrollbar for a native app feel */
  scrollbar-width: none; 
  -ms-overflow-style: none;
}

.badge-viewport::-webkit-scrollbar {
  display: none;
}

.badge-strip {
  display: flex;
  gap: 12px;
  padding: 5px 0 15px 0;
  width: max-content; /* Allows items to flow off-screen horizontally */
}

.badge-tile {
  flex: 0 0 85px; /* Fixed width for mobile tiles */
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border-radius: 20px;
  padding: 16px 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15), inset 0 1px 1px rgba(255,255,255,0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.badge-tile:active {
  transform: scale(0.94);
}

.badge-tile-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 1.5rem;
  background: linear-gradient(140deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05));
  filter: grayscale(0.95) brightness(0.85);
  opacity: 0.5;
}

.badge-tile.is-earned .badge-tile-icon {
  filter: none;
  opacity: 1;
  background: linear-gradient(140deg, #fde68a, #f59e0b);
  box-shadow: 0 6px 18px rgba(245, 158, 11, 0.4);
}

.badge-tile-name {
  margin: 0;
  text-align: center;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #888;
  line-height: 1.2;
}

.badge-tile.is-earned .badge-tile-name {
  color: #fff;
}



</style>
</head>
<body>

<header class="topbar">
  <a class="topbar-brand" href="Navbar.html" aria-label="Ecotrack home">
    <img src="Logo.png" alt="Ecotrack" />
  </a>
  <div class="topbar-actions">
    <div class="topbar-streak" role="button" aria-label="Daily streak">
      <span class="streak-flame">🔥</span>
      <span><span id="streakCount">1</span></span>
    </div>
    <a class="topbar-icon" href="./settings.html" aria-label="Settings">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.86l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.86-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.86.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.86l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.86.34h.04A1.7 1.7 0 0 0 10 3.04V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.86-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.04a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.03Z" />
      </svg>
    </a>
  </div>
</header>
<div class="pages-container" id="pagesContainer">
  <section class="page">
  
    <div class="home-hero">
      <div class="hero-main-content">
        <p class="home-hero-eyebrow">Mission control</p>
        <h1 class="home-greeting">Welcome, <span>User !</span></h1>
        <p class="home-quote">"Do not wait for a change of environment before you act."</p>
        <a href="#" class="hero-pill"><i class="fa-solid fa-file-pen"></i> Log Activity</a>
      </div>
      <div class="hero-stats-sidebar">
        <div class="hero-stat-card">
          <div class="hero-stat-label">Level</div>
          <div class="hero-stat-value">1</div>
          <span class="xp-subtext">150/500 XP</span>
          <div class="hero-progress-bar"><div class="hero-progress-fill" style="width: 30%"></div></div>
        </div>
        <div class="hero-stat-card">
          <div class="hero-stat-label">Total XP</div>
          <div class="hero-stat-value">1,250</div>
          <span class="xp-subtext">Overall</span>
        </div>
      </div>
    </div>
    <div class="carousel-main-container">
    <div class="header">
        <span>DAILY MISSIONS</span>
        <span class="counter-pill" id="counter">1 / 3</span>
    </div>

    <div class="carousel-row">
        <button class="nav-btn" onclick="move(-1)">&#10094;</button>

        <div class="viewport">
            <div class="track" id="track">
                <div class="card">
                    <h2>Plant Care</h2>
                    <p>Log your watering schedule for succulents today.</p>
                    <div class="xp-pill">+50 XP</div>
                </div>

                <div class="card">
                    <h2>Community</h2>
                    <p>Leave a helpful comment on a fellow grower's photo.</p>
                    <div class="xp-pill">+30 XP</div>
                </div>

                <div class="card">
                    <h2>Eco-Shop</h2>
                    <p>Browse the newest sustainable seed collection.</p>
                    <div class="xp-pill">+20 XP</div>
                </div>
            </div>
        </div>

        <button class="nav-btn" onclick="move(1)">&#10095;</button>
    </div>
      <a href="#" class="Dashboard">
    <div class="left-content">
        <span>Open missions on dashboard</span>
    </div>
    <i class="fa-solid fa-chevron-right"></i>
</a>
</div> 

<article class="home-card home-card--tip">
                <div class="home-card-head">
                  <p class="home-card-label">Daily eco-tip</p>
                  <span class="home-card-art home-card-art--small" aria-hidden="true">💡</span>
                </div>
            <span class="home-tip-chip" id="homeTipChip">Transportation tip</span>
          <p class="home-card-sub home-card-sub--strong" id="homeTipBody">
            Consider walking for trips under 1 km.
          </p>
      </article>

      <div class="badge-showcase-container">
    <div class="header">
        <span>ACHIEVEMENT SHOWCASE</span>
        <span class="counter-pill" id="badgeCounter">See all</span>
    </div>

    <div class="badge-viewport">
        <div class="badge-strip" id="badgeStrip">
            </div>
    </div>
</div>
<div style="height: 100px; width: 100%;"></div>
  </section>
  <section class="page"><h1>Overview</h1></section>
  <section class="page"><h1>Analytics</h1></section>
  <section class="page"><h1>Log</h1></section>
</div>

<div class="nav-holder">
  <div class="navbar">
    <div class="nav-indicator" id="indicator"></div>
    <div class="nav-item active" onclick="moveHandler(0, this)">
      <i class="fa-solid fa-house"></i>
      <span>Home</span>
    </div>
    <div class="nav-item" onclick="moveHandler(1, this)">
      <i class="fa-solid fa-magnifying-glass"></i>
      <span>Overview</span>
    </div>
    <div class="nav-item" onclick="moveHandler(2, this)">
      <i class="fa-solid fa-bell"></i>
      <span>Analytics</span>
    </div>
    <div class="nav-item" onclick="moveHandler(3, this)">
      <i class="fa-solid fa-user"></i>
      <span>Log</span>
    </div>
  </div>
</div>


<script>
  const indicator = document.getElementById('indicator');
  const pagesContainer = document.getElementById('pagesContainer');
  const items = document.querySelectorAll('.nav-item');

  function moveHandler(index, el) {
    const moveX = index * 109.65; 
    indicator.style.transform = `translateX(${moveX}%)`;
    pagesContainer.style.transform = `translateX(-${index * 100}vw)`;
    items.forEach(item => item.classList.remove('active'));
    el.classList.add('active');
  }


let idx = 0;
const track = document.getElementById('track');
const counter = document.getElementById('counter');
const total = document.querySelectorAll('.card').length;

function move(dir) {
  idx += dir;

  if (idx < 0) {
    idx = total - 1;
  }
  if (idx >= total) {
    idx = 0;
  }

  // Calculate the movement based on the actual width of one card + the gap
  const cardWidth = document.querySelector('.card').offsetWidth;
  const gap = 15; // This must match the gap in your CSS .track
  
  const moveAmount = idx * (cardWidth + gap);

  track.style.transform = `translateX(-${moveAmount}px)`;

  counter.innerText = `${idx + 1} / ${total}`;
}

/* =========================================================
   BADGE SHOWCASE LOGIC
========================================================= */
const BADGES = [
  { id: "first-step", icon: "🌱", name: "First Step", earned: true }, // Set to true to show the glowing 'earned' state!
  { id: "cyclist", icon: "🚲", name: "Cyclist", earned: false },
  { id: "plant-power", icon: "🥗", name: "Plant Power", earned: false },
  { id: "saver", icon: "💡", name: "Energy Saver", earned: false },
  { id: "drip-defender", icon: "💧", name: "Drip Defender", earned: false },
  { id: "full-deck", icon: "✨", name: "Full Deck", earned: false },
  { id: "streak-3", icon: "🔥", name: "3-Day Streak", earned: false },
  { id: "streak-7", icon: "⭐", name: "Week Hero", earned: false },
  { id: "lvl-5", icon: "🏆", name: "Level 5", earned: false },
];

function initBadgeShowcase() {
  const strip = document.getElementById("badgeStrip");
  const counter = document.getElementById("badgeCounter");
  if (!strip || !counter) return;

  // Calculate earned badges vs total target (50)
  const earnedCount = BADGES.filter(b => b.earned).length;
  const TOTAL_BADGES = 50; 
  
  counter.innerText = `${earnedCount} / ${TOTAL_BADGES}`;
  strip.innerHTML = "";

  // Render the badges
  BADGES.forEach(badge => {
    const tile = document.createElement("div");
    tile.className = "badge-tile" + (badge.earned ? " is-earned" : "");
    
    tile.innerHTML = `
      <span class="badge-tile-icon">${badge.icon}</span>
      <p class="badge-tile-name">${badge.name}</p>
    `;
    
    strip.appendChild(tile);
  });
}

// Run the initialization
initBadgeShowcase();

function initBadgeShowcase() {
  const strip = document.getElementById("badgeStrip");
  if (!strip) return;

  // Clear out the strip before adding badges
  strip.innerHTML = "";

  // Render the badges
  BADGES.forEach(badge => {
    const tile = document.createElement("div");
    tile.className = "badge-tile" + (badge.earned ? " is-earned" : "");
    
    tile.innerHTML = `
      <span class="badge-tile-icon">${badge.icon}</span>
      <p class="badge-tile-name">${badge.name}</p>
    `;
    
    strip.appendChild(tile);
  });
}


</script>

</body>
</html>