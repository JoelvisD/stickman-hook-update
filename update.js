<!DOCTYPE html>
<html>

<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Taro</title>

  <style>
    h1 {
  color: tomato;
}

  </style>

  
</head>
<body>
  <!DOCTYPE html>
<html lang="en" data-theme="oled">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#000000">
  <title>Taro</title>
  <link rel="manifest" href="./manifest.webmanifest">
  <link rel="icon" href="./icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="./icon.svg">

  <!-- Google Fonts: Poppins and Lexend -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">

  <!-- Three.js CDN -->
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

  <style>
    :root {
      --bg-color: #0d0d0d;
      --text-color: #f0f0f0;
      --accent-color: #ffffff;
      --border-color: #262626;
      --panel-bg: rgba(18, 18, 18, 0.85);
      --modal-bg: #141414;
      --muted-text: #888888;
      --font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      --border-radius: 8px;
      --font-scale: 1rem;
      /* Readability / Visual optimization variables */
      --read-weight: 400;
      --read-spacing: 0em;
      --read-line-height: 1.55;
      --read-shadow: none;
      --ui-scale: 1;
    }

    [data-theme="light"] {
      --bg-color: #f7f7f7;
      --text-color: #111111;
      --accent-color: #000000;
      --border-color: #e0e0e0;
      --panel-bg: rgba(255, 255, 255, 0.9);
      --modal-bg: #ffffff;
      --muted-text: #666666;
    }

    [data-theme="oled"] {
      --bg-color: #000000;
      --text-color: #ffffff;
      --accent-color: #ffffff;
      --border-color: #1a1a1a;
      --panel-bg: #050505;
      --modal-bg: #0a0a0a;
      --muted-text: #888888;
    }

    [data-theme="high-contrast"] {
      --bg-color: #000000;
      --text-color: #ffffff;
      --accent-color: #ffff00;
      --border-color: #ffffff;
      --panel-bg: #000000;
      --modal-bg: #000000;
      --muted-text: #cccccc;
    }

    /* Accent Color Presets */
    [data-accent="neon-green"] { --accent-color: #2ed573; }
    [data-accent="cyan-blue"] { --accent-color: #70a1ff; }
    [data-accent="purple-glow"] { --accent-color: #a55eea; }
    [data-accent="coral-pink"] { --accent-color: #ff6b81; }

    /* ===== READABILITY & VISUAL OPTIMIZATION MODES ===== */

    /* High Text Contrast — muted text becomes much brighter */
    [data-contrast="boost"] {
      --muted-text: #c8c8c8;
      --border-color: #4a4a4a;
      --panel-bg: rgba(24, 24, 24, 0.95);
      --modal-bg: #1a1a1a;
    }

    [data-theme="light"][data-contrast="boost"] {
      --muted-text: #333333;
      --border-color: #999999;
    }

    /* Bold Text everywhere */
    [data-bold-text="true"] { --read-weight: 700; }

    /* Wider letter spacing */
    [data-text-spacing="true"] { --read-spacing: 0.045em; }

    /* Relaxed line height */
    [data-line-height="relaxed"] { --read-line-height: 1.9; }

    /* Text shadow so text pops off backgrounds */
    [data-text-shadow="true"] {
      --read-shadow: 0 1px 3px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.7);
    }

    [data-theme="light"][data-text-shadow="true"] {
      --read-shadow: 0 1px 2px rgba(255,255,255,0.9), 0 0 3px rgba(0,0,0,0.25);
    }

    /* Larger UI chrome */
    [data-ui-scale="large"] { --ui-scale: 1.15; }
    [data-ui-scale="xlarge"] { --ui-scale: 1.3; }

    /* ===== VISUAL PRESETS (one-tap beginner-friendly) ===== */

    /* Minimal — clean, high clarity */
    [data-preset="minimal"] {
      --read-weight: 500;
      --read-spacing: 0.02em;
      --read-line-height: 1.9;
      --read-shadow: 0 1px 3px rgba(0,0,0,0.8);
      --muted-text: #b0b0b0;
      --border-color: #333333;
    }

    /* Classic — the default balanced look */
    [data-preset="classic"] {
      --read-weight: 400;
      --read-spacing: 0em;
      --read-line-height: 1.55;
      --read-shadow: none;
    }

    /* Comfort — relaxed spacing, slightly larger UI */
    [data-preset="comfort"] {
      --read-weight: 400;
      --read-spacing: 0.03em;
      --read-line-height: 1.85;
      --read-shadow: 0 1px 2px rgba(0,0,0,0.5);
    }

    /* Bold — maximum visibility for first-time users */
    [data-preset="bold"] {
      --read-weight: 700;
      --read-spacing: 0.04em;
      --read-line-height: 1.8;
      --read-shadow: 0 1px 3px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.6);
      --muted-text: #c8c8c8;
      --border-color: #4a4a4a;
      --ui-scale: 1.15;
    }

    [data-theme="light"][data-preset="minimal"],
    [data-theme="light"][data-preset="bold"] {
      --muted-text: #444444;
    }

    /* Dyslexia-Friendly Font Mode */
    [data-dyslexia="true"] {
      --font-family: 'Comic Sans MS', 'Chalkboard SE', 'Comic Neue', sans-serif !important;
    }

    /* Reduce Motion Mode */
    [data-reduce-motion="true"] * {
      animation: none !important;
      transition: none !important;
    }

    /* High Visibility Focus Ring */
    [data-focus-ring="true"] *:focus-visible {
      outline: 3px solid var(--accent-color) !important;
      outline-offset: 3px;
    }

    /* Sharp Radius Mode */
    [data-radius="sharp"] { --border-radius: 0px; }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html { font-size: var(--font-scale); }

    body {
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      font-weight: var(--read-weight);
      letter-spacing: var(--read-spacing);
      line-height: var(--read-line-height);
      text-shadow: var(--read-shadow);
      overflow-x: hidden;
      min-height: 100vh;
      transition: background-color 0.3s ease, color 0.3s ease;
      display: flex;
      flex-direction: column;
    }

    /* Custom Wallpaper / Background Layer */
    #custom-bg-layer {
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100vh;
      z-index: -1;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    /* 3D Canvas Background */
    #bg-canvas {
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100vh;
      z-index: 0;
      pointer-events: none;
    }

    /* Header Navigation */
    header {
      position: relative;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem calc(2.5rem * var(--ui-scale));
      border-bottom: 1px solid var(--border-color);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }

    .brand-title {
      font-size: calc(1.4rem * var(--ui-scale));
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--accent-color);
    }

    .header-clock {
      font-size: calc(0.85rem * var(--ui-scale));
      color: var(--muted-text);
      letter-spacing: 0.05em;
      font-weight: 400;
      border-left: 1px solid var(--border-color);
      padding-left: 1rem;
    }

    nav {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
      align-items: center;
    }

    .nav-link {
      background: none;
      border: none;
      color: var(--muted-text);
      font-family: var(--font-family);
      font-size: calc(0.92rem * var(--ui-scale));
      font-weight: var(--read-weight);
      cursor: pointer;
      transition: color 0.2s ease;
      padding: 0.25rem 0;
      position: relative;
    }

    .nav-link:hover, .nav-link.active { color: var(--accent-color); }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: var(--accent-color);
    }

    /* NAV DROPDOWNS (Entertainment & Tools) */
    .nav-dropdown {
      position: relative;
      display: inline-block;
    }

    .nav-drop-btn {
      background: none;
      border: none;
      color: var(--muted-text);
      font-family: var(--font-family);
      font-size: calc(0.92rem * var(--ui-scale));
      font-weight: var(--read-weight);
      cursor: pointer;
      transition: color 0.2s ease;
      padding: 0.25rem 0;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      position: relative;
    }

    .nav-drop-btn:hover, .nav-drop-btn.active { color: var(--accent-color); }

    .nav-drop-btn.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: var(--accent-color);
    }

    .nav-drop-arrow {
      font-size: 0.6rem;
      transition: transform 0.25s ease;
      display: inline-block;
    }

    .nav-dropdown.open .nav-drop-arrow { transform: rotate(180deg); }

    .dropdown-menu {
      position: absolute;
      top: calc(100% + 10px);
      left: 50%;
      transform: translateX(-50%) translateY(-6px);
      background-color: var(--modal-bg);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      min-width: 230px;
      padding: 0.4rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      z-index: 50;
      text-shadow: none;
    }

    .nav-dropdown.open .dropdown-menu {
      opacity: 1;
      pointer-events: auto;
      transform: translateX(-50%) translateY(0);
    }

    .dropdown-item {
      display: block;
      width: 100%;
      text-align: left;
      background: none;
      border: none;
      color: var(--muted-text);
      font-family: var(--font-family);
      font-size: calc(0.88rem * var(--ui-scale));
      font-weight: var(--read-weight);
      padding: 0.55rem 0.75rem;
      border-radius: calc(var(--border-radius) - 3px);
      cursor: pointer;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .dropdown-item:hover {
      background-color: rgba(255, 255, 255, 0.06);
      color: var(--accent-color);
    }

    .dropdown-item.active {
      background-color: rgba(255, 255, 255, 0.08);
      color: var(--accent-color);
      font-weight: 500;
    }

    /* Cog Button */
    .cog-btn {
      background: none;
      border: none;
      color: var(--text-color);
      cursor: pointer;
      padding: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: background-color 0.2s ease;
    }

    .cog-btn:hover { background-color: rgba(255, 255, 255, 0.08); }

    .cog-icon {
      width: 22px;
      height: 22px;
      fill: currentColor;
      transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .cog-btn.spin .cog-icon { transform: rotate(180deg); }

    /* Main Container */
    main {
      position: relative;
      z-index: 5;
      flex: 1;
      max-width: 1100px;
      width: 100%;
      margin: 0 auto;
      padding: 2.5rem 1.5rem;
    }

    .page-content { display: none; animation: fadeIn 0.3s ease; }
    .page-content.active { display: block; }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Buttons */
    .btn {
      background-color: transparent;
      color: var(--accent-color);
      border: 1px solid var(--accent-color);
      padding: calc(0.65rem * var(--ui-scale)) calc(1.5rem * var(--ui-scale));
      font-family: var(--font-family);
      font-size: calc(0.88rem * var(--ui-scale));
      font-weight: 500;
      border-radius: var(--border-radius);
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .btn:hover { background-color: var(--accent-color); color: var(--bg-color); }

    .btn-secondary {
      border-color: var(--border-color);
      color: var(--muted-text);
    }

    .btn-secondary:hover {
      border-color: var(--accent-color);
      color: var(--accent-color);
      background-color: transparent;
    }

    .hero { text-align: center; margin-top: 1rem; margin-bottom: 2.5rem; }
    .hero h1 {
      font-size: calc(2.8rem * var(--ui-scale));
      font-weight: 500;
      margin-bottom: 0.5rem;
      letter-spacing: -0.02em;
    }
    .hero p {
      color: var(--muted-text);
      font-size: calc(1.05rem * var(--ui-scale));
      max-width: 520px;
      margin: 0 auto 1.5rem auto;
      line-height: 1.6;
    }

    /* Stat Banner Badge */
    .stat-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      background: var(--panel-bg);
      border: 1px solid var(--border-color);
      padding: 0.5rem 1.25rem;
      border-radius: 20px;
      font-size: calc(0.88rem * var(--ui-scale));
      color: var(--muted-text);
      margin-bottom: 1.5rem;
    }

    .stat-badge-num {
      font-weight: 600;
      color: var(--accent-color);
      font-size: calc(1.05rem * var(--ui-scale));
    }

    .stat-badge-status {
      color: var(--muted-text);
      font-size: 0.78em;
    }

    .count-retry {
      padding: 0.25rem 0.5rem;
      font-size: 0.75rem;
    }

    .count-retry[hidden] { display: none; }

    /* Home Sections */
    .home-section { margin-top: 2rem; margin-bottom: 3rem; }

    .section-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      margin-bottom: 1.25rem;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 0.5rem;
    }

    .section-header h2 {
      font-size: calc(1.2rem * var(--ui-scale));
      font-weight: 500;
      color: var(--accent-color);
    }

    .section-sub {
      font-size: calc(0.8rem * var(--ui-scale));
      color: var(--muted-text);
    }

    /* STASH SELECTOR GRID */
    .stash-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }

    .stash-card {
      width: 100%;
      border: 1px solid var(--border-color);
      padding: 2rem 1.5rem;
      border-radius: var(--border-radius);
      background: rgba(0, 0, 0, 0.2);
      color: var(--text-color);
      font: inherit;
      text-align: center;
      cursor: pointer;
      transition: all 0.25s ease;
    }

    .stash-card:hover, .stash-card:focus-visible {
      border-color: var(--accent-color);
      transform: translateY(-4px);
      background: rgba(255, 255, 255, 0.03);
      outline: 2px solid var(--accent-color);
      outline-offset: 2px;
    }

    .stash-icon { display: block; font-size: 2.5rem; margin-bottom: 1rem; }

    .stash-title {
      display: block;
      font-size: calc(1.1rem * var(--ui-scale));
      font-weight: 500;
      margin-bottom: 0.5rem;
    }

    .stash-desc {
      display: block;
      font-size: calc(0.82rem * var(--ui-scale));
      color: var(--muted-text);
      line-height: 1.4;
    }

    /* GAME CATALOG & SEARCH TOOLBAR */
    .stash-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }

    .search-input, .tag-select {
      background-color: var(--modal-bg);
      border: 1px solid var(--border-color);
      color: var(--text-color);
      padding: calc(0.6rem * var(--ui-scale)) calc(1rem * var(--ui-scale));
      border-radius: var(--border-radius);
      font-family: var(--font-family);
      font-size: calc(0.85rem * var(--ui-scale));
      outline: none;
    }

    .search-input { flex: 1; min-width: 200px; }

    .games-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 1.25rem;
    }

    .game-card {
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      overflow: hidden;
      background-color: var(--modal-bg);
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative;
      display: flex;
      flex-direction: column;
    }

    .game-card:hover {
      border-color: var(--accent-color);
      transform: translateY(-3px);
    }

    .game-thumb {
      width: 100%;
      height: 120px;
      background-color: #181818;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    .game-thumb img { width: 100%; height: 100%; object-fit: cover; }
    .game-thumb .fallback-emoji { font-size: 2.5rem; }

    /* Favorite Button on Card */
    .fav-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      background: rgba(0, 0, 0, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #888;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.2s ease;
      z-index: 2;
      backdrop-filter: blur(4px);
      text-shadow: none;
    }

    .fav-btn:hover { transform: scale(1.15); color: #ff4757; }

    .fav-btn.is-favorite {
      color: #ff4757;
      border-color: #ff4757;
      background: rgba(0,0,0,0.85);
    }

    .recent-remove-btn {
      position: absolute;
      top: 8px;
      left: 8px;
      width: 36px;
      height: 36px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.72);
      color: #fff;
      font: inherit;
      font-size: 1.1rem;
      line-height: 1;
      cursor: pointer;
      z-index: 2;
      backdrop-filter: blur(4px);
    }

    .recent-remove-btn:hover { background: #b83232; }
    .recent-clear-btn { min-height: 36px; padding: 0.35rem 0.8rem; font-size: 0.78rem; }
    .recent-clear-btn[hidden] { display: none; }

    .game-popularity {
      color: var(--accent-color);
      font-size: calc(0.72rem * var(--ui-scale));
      font-variant-numeric: tabular-nums;
    }

    .game-info {
      padding: 0.85rem;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .game-title {
      font-size: calc(0.88rem * var(--ui-scale));
      font-weight: 500;
      color: var(--text-color);
      margin-bottom: 0.3rem;
      line-height: 1.3;
    }

    .game-source-badge {
      font-size: calc(0.7rem * var(--ui-scale));
      color: var(--muted-text);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .games-load-more {
      display: block;
      margin: 1.5rem auto 0;
    }

    .games-load-more[hidden] { display: none; }

    /* GAME POPUP MODAL OVERLAY */
    .game-popup-backdrop {
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100vh;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      z-index: 1000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }

    .game-popup-backdrop.active {
      display: flex;
      animation: fadeIn 0.25s ease forwards;
    }

    .game-popup-card {
      width: 100%;
      max-width: 1100px;
      height: 85vh;
      background-color: var(--modal-bg);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
    }

    .popup-player-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.85rem 1.25rem;
      background-color: var(--modal-bg);
      border-bottom: 1px solid var(--border-color);
    }

    .popup-player-title { font-size: 1rem; font-weight: 500; text-shadow: none; }
    .popup-player-actions { display: flex; gap: 0.75rem; }

    .game-iframe {
      width: 100%;
      height: 100%;
      border: none;
      background: #000;
    }

    /* PAGE EMBEDDED WORKSPACES */
    .embed-workspace {
      display: flex;
      flex-direction: column;
      height: 80vh;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      overflow: hidden;
      background-color: var(--modal-bg);
    }

    .embed-bar {
      padding: 0.85rem 1.25rem;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .embed-iframe {
      width: 100%;
      height: 100%;
      border: none;
      background: #fff;
    }

    /* YOUTUBE SEARCH PLAYER STYLING */
    .yt-card {
      background-color: var(--modal-bg);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      padding: 1.75rem;
      max-width: 720px;
      margin: 0 auto;
      text-align: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .yt-search-box {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 0.85rem;
    }

    .yt-api-key-box { margin-bottom: 1.25rem; }

    #player {
      width: 100%;
      height: 380px;
      border-radius: var(--border-radius);
      overflow: hidden;
      background: #000;
      margin-bottom: 1.25rem;
      border: 1px solid var(--border-color);
    }

    .results-list {
      list-style: none;
      padding: 0;
      margin: 1rem 0 0 0;
      text-align: left;
    }

    .result-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.6rem;
      border-bottom: 1px solid var(--border-color);
      cursor: pointer;
      border-radius: 4px;
      transition: background-color 0.2s ease;
    }

    .result-item:hover { background-color: rgba(255, 255, 255, 0.05); }

    .result-item img {
      width: 80px;
      border-radius: 4px;
      object-fit: cover;
    }

    .result-title {
      font-size: calc(0.88rem * var(--ui-scale));
      font-weight: 500;
      color: var(--text-color);
    }

    /* DRAWER & MODAL */
    .drawer-overlay, .modal-backdrop {
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100vh;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(4px);
      z-index: 100;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .drawer-overlay.open, .modal-backdrop.active {
      opacity: 1;
      pointer-events: auto;
    }

    .drawer {
      position: fixed;
      top: 0;
      right: -420px;
      width: 420px;
      max-width: 90vw;
      height: 100vh;
      background-color: var(--modal-bg);
      border-left: 1px solid var(--border-color);
      z-index: 101;
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      flex-direction: column;
    }

    .drawer.open { transform: translateX(-420px); }

    .drawer-header, .modal-header {
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .close-btn {
      background: none;
      border: none;
      color: var(--muted-text);
      font-size: 1.5rem;
      cursor: pointer;
    }

    .close-btn:hover { color: var(--text-color); }

    .drawer-body, .modal-body {
      padding: 1.5rem;
      overflow-y: auto;
      flex: 1;
    }

    .setting-group { margin-bottom: 2rem; }

    .setting-group-title {
      font-size: calc(0.75rem * var(--ui-scale));
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--muted-text);
      margin-bottom: 1rem;
      font-weight: 600;
    }

    .setting-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.25rem;
      gap: 1rem;
    }

    .setting-label { font-size: calc(0.88rem * var(--ui-scale)); }

    .setting-desc {
      font-size: calc(0.72rem * var(--ui-scale));
      color: var(--muted-text);
      margin-top: 0.15rem;
      line-height: 1.4;
    }

    select, input[type="range"], input[type="text"] { accent-color: var(--accent-color); }

    select {
      background-color: var(--bg-color);
      color: var(--text-color);
      border: 1px solid var(--border-color);
      padding: 0.4rem 0.75rem;
      border-radius: var(--border-radius);
      font-family: var(--font-family);
      font-size: calc(0.85rem * var(--ui-scale));
      outline: none;
    }

    .toggle-switch { position: relative; display: inline-block; width: 42px; height: 22px; flex-shrink: 0; }
    .toggle-switch input { opacity: 0; width: 0; height: 0; }

    .slider {
      position: absolute;
      cursor: pointer;
      top: 0; left: 0; right: 0; bottom: 0;
      background-color: #333;
      transition: .3s;
      border-radius: 22px;
    }

    .slider:before {
      position: absolute;
      content: "";
      height: 16px;
      width: 16px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: .3s;
      border-radius: 50%;
    }

    input:checked + .slider { background-color: var(--accent-color); }

    input:checked + .slider:before {
      transform: translateX(20px);
      background-color: var(--bg-color);
    }

    .modal {
      background-color: var(--modal-bg);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      width: 100%;
      max-width: 620px;
      max-height: 85vh;
      display: flex;
      flex-direction: column;
      margin: auto;
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%) scale(0.96);
      transition: transform 0.25s ease;
    }

    .modal-backdrop.active .modal { transform: translate(-50%, -50%) scale(1); }

    .info-modal-content { display: grid; gap: 1.25rem; }
    .info-modal-content section { padding-bottom: 1.1rem; border-bottom: 1px solid var(--border-color); }
    .info-modal-content section:last-child { padding-bottom: 0; border-bottom: 0; }
    .info-modal-content h3 { margin-bottom: 0.35rem; font-size: 0.95rem; font-weight: 600; color: var(--accent-color); }
    .info-modal-content p,
    .info-modal-content li { color: var(--muted-text); font-size: 0.84rem; line-height: 1.6; }
    .info-modal-content ul { display: grid; gap: 0.35rem; padding-left: 1.15rem; }
    .info-modal-content strong { color: var(--text-color); font-weight: 600; }
    .info-modal-content a { color: var(--accent-color); text-underline-offset: 0.18em; }
    .info-modal-content a:hover { text-decoration-thickness: 2px; }

    /* Toast Container & Notification */
    #tsts {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      z-index: 2000;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .tst {
      background-color: var(--accent-color);
      color: var(--bg-color);
      padding: 0.75rem 1.25rem;
      border-radius: var(--border-radius);
      font-size: 0.85rem;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      animation: tstIn 0.2s ease forwards;
      text-shadow: none;
    }

    .tst.out { animation: tstOut 0.21s ease forwards; }

    @keyframes tstIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes tstOut {
      from { opacity: 1; transform: translateY(0); }
      to { opacity: 0; transform: translateY(10px); }
    }

    /* Custom Importer Form */
    .custom-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: 1.25rem;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      margin-bottom: 1.5rem;
      background-color: rgba(0,0,0,0.2);
    }

    .custom-form input, .custom-form textarea, .custom-form select {
      background-color: var(--modal-bg);
      border: 1px solid var(--border-color);
      color: var(--text-color);
      padding: 0.6rem 0.8rem;
      border-radius: var(--border-radius);
      font-family: var(--font-family);
      font-size: 0.85rem;
      outline: none;
    }
  </style>
</head>
<body>

  <!-- Custom Background Image Layer -->
  <div id="custom-bg-layer"></div>

  <!-- 3D Canvas Background -->
  <canvas id="bg-canvas"></canvas>

  <!-- Top Header Navigation -->
  <header>
    <div class="brand">
      <span class="brand-title">Taro</span>
      <span class="header-clock" id="header-clock">--:--:--</span>
      <button class="sidebar-toggle" id="sidebar-toggle" type="button" aria-label="Collapse navigation" aria-controls="main-navigation" aria-expanded="true" title="Collapse navigation">
        <span id="sidebar-toggle-icon" aria-hidden="true">‹</span>
      </button>
    </div>

    <nav id="main-navigation" aria-label="Main navigation">
      <div class="nav-group">
        <span class="nav-section-label">YOUR SPACE</span>
        <button class="nav-link active" data-page="home" aria-label="Home" title="Home">Home</button>
        <button class="nav-link" data-page="games" aria-label="Games" title="Games">Games</button>
      </div>

      <div class="nav-group">
        <span class="nav-section-label">DISCOVER</span>
        <div class="nav-dropdown" id="nav-entertainment">
          <button class="nav-drop-btn" aria-haspopup="true" aria-expanded="false" aria-label="Discover" title="Discover">
            Discover <span class="nav-drop-arrow" aria-hidden="true">▼</span>
          </button>
          <div class="dropdown-menu" role="menu">
            <button class="dropdown-item" data-page="watchables" role="menuitem">📺 Watchables</button>
            <button class="dropdown-item" data-page="taro-doc" role="menuitem">📄 Taro</button>
            <button class="dropdown-item" data-page="games" role="menuitem">🎮 Games</button>
            <button class="dropdown-item" data-page="page3" role="menuitem">🌐 Browser</button>
            <button class="dropdown-item" data-page="page4" role="menuitem">▶️ YouTube</button>
          </div>
        </div>
        <button class="nav-link" data-page="page3" aria-label="Browser" title="Browser">Browser</button>
        <button class="nav-link" data-page="page4" aria-label="YouTube" title="YouTube">YouTube</button>
      </div>

      <div class="nav-group">
        <span class="nav-section-label">MORE</span>
        <div class="nav-dropdown" id="nav-tools">
          <button class="nav-drop-btn" aria-haspopup="true" aria-expanded="false" aria-label="Tools" title="Tools">
            Tools <span class="nav-drop-arrow">▼</span>
          </button>
          <div class="dropdown-menu" role="menu">
            <button class="dropdown-item" data-page="soundboard" role="menuitem">🔊 Soundboard</button>
            <button class="dropdown-item" data-page="turbowarp" role="menuitem">🐛 TurboWarp Scratch Editor</button>
          </div>
        </div>
        <button class="nav-link" data-page="page5" aria-label="Chatroom" title="Chatroom">Chatroom</button>
      </div>
    </nav>

    <!-- Cog Settings Button -->
    <button class="cog-btn" id="cog-btn" type="button" aria-label="Open Settings" aria-haspopup="dialog" aria-controls="settings-drawer" aria-expanded="false">
      <svg class="cog-icon" viewBox="0 0 24 24">
        <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
      </svg>
    </button>
  </header>
  <script>
    (() => {
      document.body.appendChild(document.getElementById('cog-btn'));
      const sidebarToggle = document.getElementById('sidebar-toggle');
      const sidebarCollapsed = localStorage.getItem('taro_sidebar_collapsed') === '1';
      document.documentElement.classList.toggle('sidebar-collapsed', sidebarCollapsed);
      sidebarToggle.setAttribute('aria-expanded', String(!sidebarCollapsed));
      sidebarToggle.setAttribute('aria-label', sidebarCollapsed ? 'Expand navigation' : 'Collapse navigation');
      sidebarToggle.title = sidebarCollapsed ? 'Expand navigation' : 'Collapse navigation';
      document.getElementById('sidebar-toggle-icon').textContent = sidebarCollapsed ? '›' : '‹';
    })();
  </script>

  <!-- Main Pages -->
  <main>
    <!-- HOME PAGE -->
    <div id="home" class="page-content active">
      <section class="hero">
        <div class="home-hero-layout">
          <div class="home-hero-copy">
            <span class="hero-kicker">"Hi Guys have a great time, Enjoy!" - Joelvis</span>
            <h1>Welcome to<br><span>Taro</span></h1>
            <p class="hero-lead">Just look around fr.</p>
            <div class="hero-actions home-primary-actions">
              <button class="btn home-explore-btn" type="button" data-home-page="games">
                Browse games <span aria-hidden="true">↗</span>
              </button>
              <button class="btn btn-secondary" id="open-docs-btn" type="button">Get to know Taro</button>
            </div>
          </div>

          <aside class="home-library-card" aria-label="Taro game library">
            <div class="home-library-card-top">
              <span class="home-library-mark" aria-hidden="true">t.</span>
              <span class="home-library-caption"></span>
            </div>
            <div class="home-library-total">
              <span class="home-library-label">Total Games</span>
              <span class="stat-badge-num" id="total-games-count" aria-live="polite">Loading...</span>
            </div>
            <span class="stat-badge-status" id="total-games-status" role="status"></span>
            <button class="btn btn-secondary count-retry" id="retry-game-count" type="button" hidden>Try again</button>
            <div class="home-library-note">
              <span class="home-library-dot" aria-hidden="true"></span>
              <span>We got too many games!</span>
            </div>
          </aside>
        </div>

        <div class="home-utility-row" aria-label="More about Taro">
          <span class="home-utility-prompt">A little more about this place</span>
          <div class="home-utility-links">
            <button class="home-text-link" id="open-changelog-btn" type="button">What’s new <span aria-hidden="true">↗</span></button>
            <button class="home-text-link" id="open-credits-btn" type="button">Credits <span aria-hidden="true">↗</span></button>
          </div>
        </div>
      </section>

      <section class="home-tools-row" aria-label="Taro shortcuts">
        <div>
          <span class="home-tools-title">Make yourself at home</span>
          <span class="home-tools-description">Open Taro the way that works best for you.</span>
        </div>
        <div class="home-tools-actions">
          <button class="home-tool-link" type="button" onclick="launchSiteNewTab()">Open in a new tab <span aria-hidden="true">↗</span></button>
          <button class="home-tool-link" type="button" onclick="launchSiteAboutBlank()">Open in a blank page <span aria-hidden="true">↗</span></button>
          <button class="btn btn-secondary home-install-btn" id="pwa-install-btn" type="button" hidden>Install Taro</button>
        </div>
        <p class="pwa-status" id="pwa-status" role="status" hidden></p>
      </section>

      <!-- RECENTLY PLAYED SECTION -->
      <section class="home-section" id="home-recent-section">
        <div class="section-header">
          <div>
            <span class="home-section-eyebrow">PICK UP WHERE YOU LEFT OFF</span>
            <h2>Recently played</h2>
          </div>
          <button class="btn btn-secondary recent-clear-btn" id="clear-recent-btn" type="button" hidden>Clear history</button>
        </div>
        <div class="games-grid" id="home-recent-grid"></div>
      </section>

      <!-- FAVORITES SECTION -->
      <section class="home-section" id="home-fav-section">
        <div class="section-header">
          <div>
            <span class="home-section-eyebrow">THE ONES YOU LOVE</span>
            <h2>Your favorites</h2>
          </div>
          <span class="section-sub">Saved for whenever you’re in the mood.</span>
        </div>
        <div class="games-grid" id="home-favorites-grid"></div>
      </section>

      <!-- FEATURED GN-MATH SECTION -->
      <section class="home-section">
        <div class="section-header">
          <h2>Featured GN-Math Games</h2>
          <span class="section-sub">Popular picks from the GN-Math stash</span>
        </div>
        <div class="games-grid" id="home-featured-grid"></div>
      </section>
    </div>

    <!-- GAMES PAGE -->
    <div id="games" class="page-content">
      <!-- Stash Selection View -->
      <div id="stash-select-view">
        <div style="text-align: center; margin-bottom: 2rem;">
          <h2 style="font-weight: 500;">Select Game Stash</h2>
          <p style="color: var(--muted-text); font-size: 0.9rem;">Choose a catalog to load games dynamically</p>
        </div>

        <div class="stash-grid">
          <button type="button" class="stash-card" onclick="selectStash('gnm')">
            <span class="stash-icon">📐</span>
            <span class="stash-title">GN-Math</span>
            <span class="stash-desc">Live streaming zones library with category tags, covers, and hit stats.</span>
          </button>

          <button type="button" class="stash-card" onclick="selectStash('ugs')">
            <span class="stash-icon">🕹️</span>
            <span class="stash-title">Ultimate Game Stash</span>
            <span class="stash-desc">Single-file web games fetched with jsDelivr & GitHub fallback engines.</span>
          </button>

          <button type="button" class="stash-card" onclick="selectStash('scratch')">
            <span class="stash-icon">🟠</span>
            <span class="stash-title">Scratch</span>
            <span class="stash-desc">Embedded Scratch project player with auto-rendered thumbnails.</span>
          </button>

          <button type="button" class="stash-card" onclick="selectStash('custom')">
            <span class="stash-icon">📁</span>
            <span class="stash-title" id="custom-stash-title-display">Custom Library</span>
            <span class="stash-desc">Import Flash (.swf), Retro ROMs, HTML code, Scratch IDs or web links.</span>
          </button>
        </div>
      </div>

      <!-- Catalog View -->
      <div id="catalog-view" style="display: none;">
        <div class="stash-toolbar">
          <button class="btn btn-secondary" onclick="backToStashSelect()">← Change Stash</button>
          <input type="text" class="search-input" id="game-search" placeholder="Search games..." oninput="filterGames()">
          <select class="tag-select" id="tsel" onchange="filterGames()">
            <option value="">All Categories</option>
          </select>
          <select class="tag-select" id="game-platform" aria-label="Filter by platform" onchange="filterGames()">
            <option value="">All Platforms</option>
          </select>
          <select class="tag-select" id="game-collection-filter" aria-label="Filter by collection" onchange="filterGames()">
            <option value="">All Games</option>
          </select>
          <select class="tag-select" id="game-collection-target" aria-label="Choose collection for adding games">
            <option value="">Add to collection…</option>
          </select>
          <button class="btn btn-secondary" id="create-collection-btn" type="button">New collection</button>
          <select class="tag-select" id="game-sort" aria-label="Sort games" onchange="filterGames()">
            <option value="default">Catalog Order</option>
            <option value="title-asc">Title: A to Z</option>
            <option value="title-desc">Title: Z to A</option>
            <option value="newest">Recently Added</option>
            <option value="popular">Most Popular (GN-Math)</option>
          </select>
        </div>
        <p class="catalog-result-count" id="catalog-result-count" aria-live="polite"></p>

        <!-- Custom Importer Form (Shown in Custom Stash only) -->
        <div class="custom-form" id="custom-importer" style="display: none;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3 style="font-size:0.95rem; font-weight:500;">Import Custom Game</h3>
            <button class="btn btn-secondary" style="padding:0.3rem 0.6rem; font-size:0.75rem;" onclick="renameCustomLibrary()">Rename Library</button>
          </div>
          <input type="text" id="cust-title" placeholder="Game Title">
          <select id="cust-type" onchange="toggleCustomInputs()">
            <option value="scratch">Scratch Project ID</option>
            <option value="swf">Flash (.swf URL via Ruffle)</option>
            <option value="rom">Retro ROM (EmulatorJS)</option>
            <option value="html">Raw HTML Code</option>
            <option value="url">External Web URL</option>
          </select>

          <!-- System selector for Retro ROMs -->
          <select id="cust-sys" style="display:none;">
            <option value="gba">Game Boy Advance (GBA)</option>
            <option value="gbc">Game Boy Color (GBC)</option>
            <option value="gb">Game Boy (GB)</option>
            <option value="nes">Nintendo (NES)</option>
            <option value="snes">Super Nintendo (SNES)</option>
            <option value="segaMD">Sega Genesis / MegaDrive</option>
          </select>

          <input type="text" id="cust-val" placeholder="Scratch Project ID (e.g. 292728003)">
          <textarea id="cust-html" placeholder="Paste HTML content here..." style="display:none; height:80px;"></textarea>
          <button class="btn" onclick="saveCustomGame()">Save to Library</button>
        </div>

        <div class="games-grid" id="games-grid"></div>
        <button class="btn btn-secondary games-load-more" id="games-load-more" type="button" onclick="loadMoreGames()" hidden>Load more games</button>
      </div>
    </div>

    <!-- WATCHABLES PAGE (Google Doc Embed) -->
    <div id="watchables" class="page-content">
      <div class="embed-workspace">
        <div class="embed-bar">
          <span style="font-size:0.9rem; font-weight:500;">📺 Watchables</span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-secondary" onclick="reloadEmbed('watchables-iframe')">Reload</button>
            <button class="btn btn-secondary" onclick="fullscreenEmbed('watchables-iframe')">Fullscreen</button>
            <button class="btn" onclick="openEmbedInNewTab('https://docs.google.com/document/d/1gKZzSRA8NrEAhwl71ZWgOvKKyn0XPFnZv4Oh8YmQx8o/preview', 'Watchables')">Open in New Tab</button>
          </div>
        </div>
        <iframe class="embed-iframe" id="watchables-iframe" loading="lazy"
          src="https://docs.google.com/document/d/1gKZzSRA8NrEAhwl71ZWgOvKKyn0XPFnZv4Oh8YmQx8o/preview"></iframe>
      </div>
    </div>

    <!-- TARO GOOGLE DOC EMBED -->
    <div id="taro-doc" class="page-content">
      <div class="embed-workspace">
        <div class="embed-bar">
          <span style="font-size:0.9rem; font-weight:500;">📄 Taro</span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-secondary" onclick="reloadEmbed('taro-doc-iframe')">Reload</button>
            <button class="btn btn-secondary" onclick="fullscreenEmbed('taro-doc-iframe')">Fullscreen</button>
            <button class="btn" onclick="openEmbedInNewTab('https://docs.google.com/document/d/1Phy3yXJga_sseVZSqFjUtFWwfiJ-JigqXANz4k2mjf8/preview', 'Taro')">Open in New Tab</button>
          </div>
        </div>
        <iframe class="embed-iframe" id="taro-doc-iframe" loading="lazy"
          src="https://docs.google.com/document/d/1Phy3yXJga_sseVZSqFjUtFWwfiJ-JigqXANz4k2mjf8/preview"
          title="Taro Google Doc"></iframe>
      </div>
    </div>

 
    <div id="page3" class="page-content">
      <div class="embed-workspace">
        <div class="embed-bar">
          <label for="browser-server-select" style="font-size:0.9rem; font-weight:500;">Browser
            <select id="browser-server-select" onchange="switchBrowserServer(this.value)" aria-label="Browser server">
              <option value="https://gnarp--empty-workload--ywrpy28b5p6k.code.run/apps/BglBrm/index.html">Boogle Brome</option>
              <option value="https://s3.us-east-2.amazonaws.com/educationate2026/study.html">Zaka</option>
              <option value="https://storage.googleapis.com/apushistory/study.html">Aether</option>
              <option value="https://storage.googleapis.com/aetherinstitution/study.html">Aether 2</option>
            </select>
          </label>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-secondary" onclick="reloadEmbed('page3-iframe')">Reload</button>
            <button class="btn btn-secondary" onclick="fullscreenEmbed('page3-iframe')">Fullscreen</button>
            <button class="btn" onclick="openBrowserServerInNewTab()">Open in about:blank</button>
          </div>
        </div>
        <iframe class="embed-iframe" id="page3-iframe" loading="lazy"
          src="https://gnarp--empty-workload--ywrpy28b5p6k.code.run/apps/BglBrm/index.html"></iframe>
      </div>
    </div>

    <!-- SOUNDBOARD PAGE (Tools) -->
    <div id="soundboard" class="page-content">
      <div class="embed-workspace">
        <div class="embed-bar">
          <span style="font-size:0.9rem; font-weight:500;">🔊 Soundboard</span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-secondary" onclick="reloadEmbed('soundboard-iframe')">Reload</button>
            <button class="btn btn-secondary" onclick="fullscreenEmbed('soundboard-iframe')">Fullscreen</button>
            <button class="btn" onclick="openEmbedInNewTab('https://cdn.jsdelivr.net/gh/bubblfan/soundboard@main/', 'Soundboard')">Open in New Tab</button>
          </div>
        </div>
        <iframe class="embed-iframe" id="soundboard-iframe" loading="lazy"
          src="https://cdn.jsdelivr.net/gh/bubblfan/soundboard@main/"></iframe>
      </div>
    </div>

    <!-- TURBOWARP SCRATCH EDITOR PAGE (Tools) -->
    <div id="turbowarp" class="page-content">
      <div class="embed-workspace">
        <div class="embed-bar">
          <span style="font-size:0.9rem; font-weight:500;">🐛 TurboWarp Scratch Editor</span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-secondary" onclick="launchTurboWarpTab()">Open in New Tab</button>
          </div>
        </div>

        <!-- Embeddable TurboWarp OS Loader: built as srcdoc so its internal
             boot sequence + base-href loader works inside Taro directly -->
        <iframe class="embed-iframe" id="turbowarp-iframe" loading="lazy" srcdoc="&lt;!DOCTYPE html&gt;
&lt;html lang=&quot;en&quot;&gt;
&lt;head&gt;
&lt;meta charset=&quot;UTF-8&quot; /&gt;
&lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1.0&quot; /&gt;
&lt;title&gt;TurboWarp OS - Loader&lt;/title&gt;
&lt;style&gt;
@import url(&quot;https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&amp;family=IBM+Plex+Sans:wght@700&amp;display=swap&quot;);
:root { --tw-red: #ff4c4c; --bg-dark: #0a0a0a; --glass: rgba(255,255,255,0.03); --border: rgba(255,255,255,0.1); }
html, body { margin: 0; padding: 0; height: 100%; background: var(--bg-dark); color: white; font-family: &quot;IBM Plex Sans&quot;, sans-serif; overflow: hidden; }
.glow { position: fixed; width: 40vw; height: 40vw; background: radial-gradient(circle, rgba(255,76,76,0.15) 0%, transparent 70%); top: -10vw; right: -10vw; z-index: 0; }
#launcher { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; z-index: 10; transition: transform 0.6s cubic-bezier(0.4,0,0.2,1), opacity 0.4s; }
#menu { background: var(--glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid var(--border); padding: 50px; border-radius: 30px; display: flex; flex-direction: column; gap: 15px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); text-align: center; }
h1 { font-size: 28px; margin-bottom: 30px; letter-spacing: -1px; color: var(--tw-red); }
button { background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: white; padding: 18px 30px; font-size: 16px; font-weight: 600; border-radius: 12px; cursor: pointer; transition: 0.3s; width: 280px; }
button:hover { background: var(--tw-red); border-color: var(--tw-red); transform: translateY(-2px); box-shadow: 0 10px 20px rgba(255,76,76,0.2); }
#boot-screen { position: fixed; inset: 0; background: #000; z-index: 100; display: none; padding: 40px; font-family: &quot;IBM Plex Mono&quot;, monospace; font-size: 14px; color: #00ff41; overflow: hidden; }
.line { margin-bottom: 5px; opacity: 0; transform: translateX(-10px); animation: lineIn 0.1s forwards; }
@keyframes lineIn { to { opacity: 1; transform: translateX(0); } }
iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: none; display: none; z-index: 50; background: #111; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;div class=&quot;glow&quot;&gt;&lt;/div&gt;
&lt;div id=&quot;launcher&quot;&gt;
  &lt;div id=&quot;menu&quot;&gt;
    &lt;h1&gt;SCRATCH LAUNCHER&lt;/h1&gt;
    &lt;button onclick=&quot;loadEditor()&quot;&gt;SCRATCH EDITOR&lt;/button&gt;
    &lt;button onclick=&quot;loadApp('packager/index.html')&quot;&gt;TURBOWARP PACKAGER&lt;/button&gt;
    &lt;button onclick=&quot;loadApp('unpackager/index.html')&quot;&gt;TURBOWARP UNPACKAGER&lt;/button&gt;
  &lt;/div&gt;
&lt;/div&gt;
&lt;div id=&quot;boot-screen&quot;&gt;&lt;/div&gt;
&lt;iframe id=&quot;viewer&quot;&gt;&lt;/iframe&gt;
&lt;script&gt;
  var BASE = &quot;https://cdn.jsdelivr.net/gh/Deformed-steve/the-chesse-stash@main/apps/Scratch/&quot;;
  var EDITOR_BASE = &quot;https://cdn.jsdelivr.net/gh/Deformed-steve/the-chesse-stash@main/apps/Scratch/main/&quot;;
  function loadEditor() { startBootSequence(&quot;Editor&quot;, function() { loadWithBase(&quot;index.html&quot;, EDITOR_BASE); }); }
  function loadApp(path) {
    var name = path.indexOf('unpack') !== -1 ? &quot;Unpackager&quot; : &quot;Packager&quot;;
    startBootSequence(name, function() { loadWithBase(path, BASE); });
  }
  function startBootSequence(appName, callback) {
    var launcher = document.getElementById(&quot;launcher&quot;);
    var bootScreen = document.getElementById(&quot;boot-screen&quot;);
    launcher.style.opacity = &quot;0&quot;;
    launcher.style.transform = &quot;scale(0.9)&quot;;
    setTimeout(function() {
      launcher.style.display = &quot;none&quot;;
      bootScreen.style.display = &quot;block&quot;;
      bootScreen.innerHTML = &quot;&quot;;
      bootScreen.style.opacity = &quot;1&quot;;
      var lines = [
        &quot;[SYSTEM] Initializing TurboWarp kernel...&quot;,
        &quot;[NETWORK] Connecting to jsdelivr CDN...&quot;,
        &quot;[FETCH] Requesting &quot; + appName + &quot; modules...&quot;,
        &quot;[LOADER] Patching Base HREF hooks...&quot;,
        &quot;[RENDER] Injecting Virtual DOM...&quot;,
        &quot;[SUCCESS] Kernel Handshake Complete.&quot;,
        &quot;[EXEC] Starting &quot; + appName.toUpperCase() + &quot;...&quot;
      ];
      lines.forEach(function(text, i) {
        setTimeout(function() {
          var div = document.createElement('div');
          div.className = 'line';
          div.textContent = '&gt; ' + text;
          bootScreen.appendChild(div);
        }, i * 250);
      });
      setTimeout(callback, lines.length * 280);
    }, 400);
  }
  function loadWithBase(path, base) {
    var iframe = document.getElementById(&quot;viewer&quot;);
    var bootScreen = document.getElementById(&quot;boot-screen&quot;);
    fetch(base + path)
      .then(function(res) { return res.text(); })
      .then(function(html) {
        var doc = iframe.contentDocument || iframe.contentWindow.document;
        doc.open();
        doc.write(html.replace(/(href|src)=([&quot;'])(?!https?:\/\/|data:|blob:)/g, &quot;$1=$2&quot; + base));
        doc.close();
        setTimeout(function() {
          bootScreen.style.opacity = &quot;0&quot;;
          setTimeout(function() {
            bootScreen.style.display = &quot;none&quot;;
            iframe.style.display = &quot;block&quot;;
          }, 500);
        }, 500);
      })
      .catch(function(err) {
        alert(&quot;CRITICAL SYSTEM ERROR&quot;);
      });
  }
&lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;"></iframe>
      </div>
    </div>

    <!-- PAGE 4 (YouTube Education Search Player) -->
    <div id="page4" class="page-content">
      <div class="yt-card">
        <h2 style="font-size: 1.2rem; font-weight: 500; margin-bottom: 1.25rem; color: var(--accent-color);">YouTube Education Search</h2>

        <!-- Search Inputs -->
        <div class="yt-search-box">
          <input type="text" class="search-input" id="searchInput" placeholder="Search keywords or paste YouTube URL/Video ID..." onkeydown="if(event.key==='Enter') handleSearch()">
          <button class="btn" onclick="handleSearch()">Search / Load</button>
        </div>

        <!-- Optional API Key Input for Keyword Searching -->
        <div class="yt-api-key-box">
          <input type="text" class="search-input" id="apiKeyInput" placeholder="Optional: Paste YouTube Data API Key for Keyword Search" style="width: 100%; font-size: 0.78rem;">
        </div>

        <!-- Video Player Container -->
        <div id="player"></div>

        <!-- Search Results Container -->
        <ul class="results-list" id="resultsList"></ul>
      </div>
    </div>

    <!-- PAGE 5 (Chatroom) -->
    <div id="page5" class="page-content">
      <div class="embed-workspace">
        <div class="embed-bar">
          <span style="font-size:0.9rem; font-weight:500;">Chatroom</span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-secondary" onclick="fullscreenEmbed('page5-chat-iframe')">Fullscreen</button>
            <button class="btn" onclick="launchChatroomAboutBlank()">Open in New Tab</button>
          </div>
        </div>
        <iframe class="embed-iframe" id="page5-chat-iframe" loading="lazy"
          src="https://script.google.com/a/macros/bsd48.org/s/AKfycbzI8-Zw8f7dJoZ7g23EpuSA87pmKFCds3S1OW8Cz5XnYzh0zV45ZYyBvsXLP9dcWMhM/exec"
          allow="microphone; camera; clipboard-read; clipboard-write"></iframe>
      </div>red
    </div>
  </main>

  <!-- GLOBAL GAME POPUP MODAL OVERLAY -->
  <div class="game-popup-backdrop" id="game-popup-backdrop">
    <div class="game-popup-card">
      <div class="popup-player-bar">
        <span class="popup-player-title" id="popup-game-title">Game Title</span>
        <div class="popup-player-actions">
          <button class="btn btn-secondary" onclick="toggleGameFullscreen('popup-game-iframe')">Fullscreen</button>
          <button class="btn btn-secondary" onclick="openGameNewTab()">New Tab</button>
          <button class="btn" onclick="closeGamePopup()">✕ Close</button>
        </div>
      </div>
        <div class="game-player-stage">
          <iframe class="game-iframe" id="popup-game-iframe" allowfullscreen></iframe>
          <div class="game-splash" id="game-splash" role="status" aria-live="polite">
            <div class="game-splash-mark">T</div>
            <p class="game-splash-brand">TARO</p>
            <h2 id="game-splash-title">Preparing your game</h2>
            <p id="game-splash-status">Loading game...</p>
            <button class="btn btn-secondary" id="game-splash-continue" type="button">Continue to game</button>
          </div>
        </div>
    </div>
  </div>

  <!-- Settings Drawer Overlay & Drawer -->
  <div class="drawer-overlay" id="drawer-overlay" aria-hidden="true"></div>
  <div class="drawer" id="settings-drawer" role="dialog" aria-modal="true" aria-hidden="true" inert aria-labelledby="settings-title">
    <div class="drawer-header">
      <div class="drawer-heading">
        <span class="drawer-eyebrow">YOUR TARO</span>
        <h2 id="settings-title">Make it yours</h2>
        <p>Small tweaks, a more comfortable space.</p>
      </div>
      <button class="close-btn" id="close-drawer-btn" type="button" aria-label="Close settings">&times;</button>
    </div>
    <div class="drawer-body">

      <nav class="settings-jump-nav" aria-label="Settings sections">
        <span class="settings-jump-label">Jump to</span>
        <button type="button" class="settings-jump-btn is-active" data-settings-target="settings-presets">Quick setup</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-appearance">Appearance</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-library">Library</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-readability">Readability</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-wallpaper">Wallpaper</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-accessibility">Accessibility</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-audio">Sound</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-background">Background</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-privacy">Privacy</button>
        <button type="button" class="settings-jump-btn" data-settings-target="settings-backup">Backup</button>
      </nav>

      <!-- ⭐ VISUAL PRESETS (NEW — one-tap beginner friendly) -->
      <div class="setting-group" id="settings-presets" data-settings-section>
        <div class="setting-group-title">Start with a look</div>
        <p class="setting-group-desc">Choose a starting point. You can fine-tune every detail below.</p>
        <div class="preset-grid">
          <button class="btn btn-secondary preset-btn" data-preset="minimal" aria-pressed="false">Minimal<span>Clear and simple</span></button>
          <button class="btn preset-btn" data-preset="classic" id="preset-classic-btn" aria-pressed="false">Classic<span>A balanced everyday look</span></button>
          <button class="btn btn-secondary preset-btn" data-preset="comfort" aria-pressed="false">Comfort<span>More breathing room</span></button>
          <button class="btn btn-secondary preset-btn" data-preset="bold" aria-pressed="false">Bold<span>Extra contrast and clarity</span></button>
        </div>
      </div>

      <!-- ⭐ READABILITY & VISUALS (NEW) -->
      <div class="setting-group" id="settings-readability" data-settings-section>
        <div class="setting-group-title">Make reading comfortable</div>
        <p class="setting-group-desc">Adjust contrast, spacing, and text weight to suit you.</p>

        <div class="setting-item">
          <div>
            <div class="setting-label">High Text Contrast</div>
            <div class="setting-desc">Makes grey text brighter and easier to read</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="contrast-toggle">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Bold Text</div>
            <div class="setting-desc">Thicker text across the entire site</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="bold-text-toggle">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Text Shadow</div>
            <div class="setting-desc">Adds outline so text pops off backgrounds</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="text-shadow-toggle">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Wider Letter Spacing</div>
            <div class="setting-desc">Space letters apart for easier scanning</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="text-spacing-toggle">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Relaxed Line Height</div>
            <div class="setting-desc">More space between lines of text</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="line-height-toggle">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Bigger Buttons & Menu</div>
            <div class="setting-desc">Larger click targets for nav and controls</div>
          </div>
          <select id="ui-scale-select">
            <option value="normal">Normal</option>
            <option value="large">Large</option>
            <option value="xlarge">Extra Large</option>
          </select>
        </div>
      </div>

      <!-- STEALTH & PRIVACY -->
      <div class="setting-group" id="settings-privacy" data-settings-section>
        <div class="setting-group-title">Privacy & quick exit</div>
        <p class="setting-group-desc">Choose what Taro does when you need to leave quickly.</p>

        <div class="setting-item">
          <div>
            <div class="setting-label">Panic Key Action</div>
            <div class="setting-desc">Double press <b>Escape</b> key to cloak</div>
          </div>
          <select id="panic-action-select">
            <option value="cloak-drive">Cloak: Google Drive</option>
            <option value="cloak-canvas">Cloak: Canvas</option>
            <option value="cloak-classroom">Cloak: Classroom</option>
            <option value="redirect">Redirect to Google</option>
            <option value="off">Disabled</option>
          </select>
        </div>

        <div style="margin-top: 0.5rem;">
          <button class="btn" style="width: 100%; justify-content: center;" onclick="launchSiteAboutBlank()">Launch Taro in about:blank</button>
        </div>
      </div>

      <!-- CUSTOM WALLPAPER -->
      <div class="setting-group" id="settings-wallpaper" data-settings-section>
        <div class="setting-group-title">Set the mood</div>
        <p class="setting-group-desc">Add a background image or keep things clean.</p>

        <div style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:1rem;">
          <input type="text" id="bg-url-input" class="search-input" placeholder="Image URL (https://...)" style="font-size:0.8rem;">
          <input type="file" id="bg-file-input" accept="image/*" style="font-size:0.8rem; color:var(--muted-text);">
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Wallpaper Opacity</div>
            <div class="setting-desc">Adjust background image visibility</div>
          </div>
          <input type="range" id="bg-opacity-slider" min="0" max="1" step="0.05" value="0.5" style="width:100px;">
        </div>
      </div>

      <!-- APPEARANCE SETTINGS -->
      <div class="setting-group" id="settings-appearance" data-settings-section>
        <div class="setting-group-title">Colors & details</div>
        <p class="setting-group-desc">Pick your colors, size, and preferred shape.</p>

        <div class="setting-item">
          <div>
            <div class="setting-label">Theme Mode</div>
            <div class="setting-desc">Changes page backgrounds, cards, menus, and accents.</div>
          </div>
          <select id="theme-select">
            <option value="dark">Dark</option>
            <option value="oled" selected>OLED Black</option>
            <option value="light">Light</option>
            <option value="high-contrast">High Contrast</option>
          </select>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Accent Color</div>
            <div class="setting-desc">Changes highlighted text, active controls, and primary buttons.</div>
          </div>
          <select id="accent-select">
            <option value="default">Taro Violet</option>
            <option value="neon-green">Neon Green</option>
            <option value="cyan-blue">Cyan Blue</option>
            <option value="purple-glow">Purple Glow</option>
            <option value="coral-pink">Coral Pink</option>
            <option value="tangerine">Tangerine</option>
            <option value="royal-blue">Royal Blue</option>
            <option value="gold">Gold</option>
            <option value="hot-pink">Hot Pink</option>
            <option value="ice-blue">Ice Blue</option>
            <option value="lime">Lime</option>
          </select>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Font Size Scale</div>
            <div class="setting-desc">Adjust UI element sizes</div>
          </div>
          <select id="font-scale-select">
            <option value="0.9rem">Compact (90%)</option>
            <option value="1rem" selected>Default (100%)</option>
            <option value="1.1rem">Large (110%)</option>
            <option value="1.2rem">Extra Large (120%)</option>
          </select>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Corner Style</div>
            <div class="setting-desc">Rounded vs sharp borders</div>
          </div>
          <select id="radius-select">
            <option value="rounded">Rounded (8px)</option>
            <option value="sharp">Sharp (0px)</option>
          </select>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Clock Format</div>
            <div class="setting-desc">Header clock display mode</div>
          </div>
          <select id="clock-select">
            <option value="12">12-Hour</option>
            <option value="24">24-Hour</option>
          </select>
        </div>
      </div>

      <div class="setting-group" id="settings-library" data-settings-section>
        <div class="setting-group-title">Library layout</div>
        <p class="setting-group-desc">Choose how many game cards fit across your catalog.</p>
        <div class="setting-item">
          <div>
            <div class="setting-label">Game Card Density</div>
            <div class="setting-desc">Compact cards show more games; roomy cards are easier to scan.</div>
          </div>
          <select id="card-density-select">
            <option value="compact">Compact</option>
            <option value="standard" selected>Standard</option>
            <option value="roomy">Roomy</option>
          </select>
        </div>
        <div class="setting-item">
          <div>
            <div class="setting-label">Default Catalog Sort</div>
            <div class="setting-desc">Choose the order used when browsing games.</div>
          </div>
          <select id="catalog-sort-select">
            <option value="default">Catalog Order</option>
            <option value="title-asc">Title: A to Z</option>
            <option value="title-desc">Title: Z to A</option>
            <option value="newest">Recently Added</option>
            <option value="popular">Most Popular (GN-Math)</option>
          </select>
        </div>
      </div>

      <!-- ACCESSIBILITY SETTINGS -->
      <div class="setting-group" id="settings-accessibility" data-settings-section>
        <div class="setting-group-title">Accessibility</div>
        <p class="setting-group-desc">Make Taro easier to use in the way that works for you.</p>

        <div class="setting-item">
          <div>
            <div class="setting-label">Dyslexia-Friendly Font</div>
            <div class="setting-desc">Try a rounded alternative font style</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="dyslexia-toggle">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Reduce Motion</div>
            <div class="setting-desc">Disable UI transitions</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="reduce-motion-toggle">
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">High Visibility Focus Ring</div>
            <div class="setting-desc">Highlight focused elements</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="focus-ring-toggle">
            <span class="slider"></span>
          </label>
        </div>
      </div>

      <!-- AUDIO & EFFECTS -->
      <div class="setting-group" id="settings-audio" data-settings-section>
        <div class="setting-group-title">Sound</div>
        <p class="setting-group-desc">A little feedback when you click around.</p>
        <div class="setting-item">
          <div>
            <div class="setting-label">UI Sound Clicks</div>
            <div class="setting-desc">Synthesized audio clicks</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="sound-toggle" checked>
            <span class="slider"></span>
          </label>
        </div>
      </div>

      <!-- 3D BACKGROUND -->
      <div class="setting-group" id="settings-background" data-settings-section>
        <div class="setting-group-title">Background effects</div>
        <p class="setting-group-desc">Turn down visual effects any time for a calmer page.</p>
        <div class="setting-item">
          <div>
            <div class="setting-label">Render 3D Model</div>
            <div class="setting-desc">Toggle background glasses</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="render-3d-toggle" checked>
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div>
            <div class="setting-label">Wireframe Mode</div>
            <div class="setting-desc">Display frame outlines</div>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="wireframe-toggle">
            <span class="slider"></span>
          </label>
        </div>
      </div>

      <!-- FULL DATA BACKUP & JSON -->
      <div class="setting-group" id="settings-backup" data-settings-section>
        <div class="setting-group-title">Keep a copy of your Taro</div>
        <p class="setting-group-desc">Save your favorites, collections, custom games, and preferences in a backup file.</p>
        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          <button class="btn" id="export-json-btn" onclick="exportFullBackup()">Export Full Site Backup JSON</button>
          <button class="btn btn-secondary" onclick="document.getElementById('import-json-input').click()">Import Backup JSON</button>
          <input type="file" id="import-json-input" accept=".json" style="display: none;" onchange="importFullBackup(event)">
          <button class="btn btn-secondary" id="reset-defaults-btn">Reset to Defaults</button>
        </div>
      </div>

    </div>
  </div>

  <!-- Documentation / Modals -->
  <div class="modal-backdrop" id="modal-backdrop">
    <div class="modal">
      <div class="modal-header">
        <h2 id="modal-title" style="font-size: 1.1rem; font-weight: 500;">Modal</h2>
        <button class="close-btn" id="close-modal-btn">&times;</button>
      </div>
      <div class="modal-body" id="modal-content"></div>
    </div>
  </div>

  <!-- Toast Container -->
  <div id="tsts"></div>
  <script>
    // --- HELPER FUNCTIONS ---
    function toTC(s) {
      return s.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());
    }

    function toast(msg, ms = 2300) {
      const container = document.getElementById('tsts');
      if (!container) return;
      const el = document.createElement('div');
      el.className = 'tst';
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => {
        el.classList.add('out');
        setTimeout(() => el.remove(), 210);
      }, ms);
    }

    const countAnimationFrames = new WeakMap();

    function animCount(el, n, dur = 650) {
      if (!el) return;
      const previousFrame = countAnimationFrames.get(el);
      if (previousFrame) cancelAnimationFrame(previousFrame);
      const s = parseInt(el.textContent) || 0;
      if (s === n) {
        el.textContent = n;
        countAnimationFrames.delete(el);
        return;
      }
      const t0 = performance.now();
      (function step(t) {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(s + (n - s) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) countAnimationFrames.set(el, requestAnimationFrame(step));
        else {
          el.textContent = n;
          countAnimationFrames.delete(el);
        }
      })(t0);
    }

    function escH(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    // --- GAME STASH ENGINES ---
    const UGS = {
      base: 'https://cdn.jsdelivr.net/gh/bubbls/ugs-singlefile@main/UGS-Files',
      repo: 'bubbls/ugs-singlefile',
      _make(fn) {
        const name = fn.replace(/\.html$/i, '');
        const enc = name.split('').map(c => /[A-Za-z0-9\-._~]/.test(c) ? c : encodeURIComponent(c)).join('');
        return {
          id: 'ugs_' + name,
          numId: null,
          title: toTC(name.replace(/[-_]/g, ' ').replace(/\s*\(\d+\)\s*$/, '').trim()),
          _url: this.base + '/' + enc + '.html',
          cover: null,
          source: 'ugs',
          srcLabel: 'UGS',
          tags: []
        };
      },
      async _jsd(signal) {
        for (const ref of ['main', 'latest']) {
          try {
            const r = await fetch('https://data.jsdelivr.com/v1/packages/gh/' + this.repo + '@' + ref + '?structure=flat', { signal });
            if (!r.ok) continue;
            const d = await r.json();
            const f = (d.files || []).map(x => typeof x === 'string' ? x : (x.name || ''))
              .filter(n => n.startsWith('/UGS-Files/') && n.endsWith('.html'))
              .map(n => n.replace('/UGS-Files/', ''));
            if (f.length) return f;
          } catch (e) {
            if (signal && signal.aborted) throw e;
          }
        }
        return null;
      },
      async _tree(signal) {
        const r = await fetch('https://api.github.com/repos/' + this.repo + '/git/trees/main?recursive=1', { signal });
        if (!r.ok) return null;
        const d = await r.json();
        if (d.truncated) return null;
        const f = (d.tree || []).filter(x => x.path && x.path.indexOf('UGS-Files/') === 0 && x.path.endsWith('.html'))
          .map(x => x.path.replace('UGS-Files/', ''));
        return f.length ? f : null;
      },
      async _cont(signal) {
        const all = [];
        let pg = 1;
        while (pg <= 30) {
          const r = await fetch('https://api.github.com/repos/' + this.repo + '/contents/UGS-Files?per_page=100&page=' + pg, { signal });
          if (!r.ok) break;
          const d = await r.json();
          if (!Array.isArray(d) || !d.length) break;
          all.push(...d.filter(x => x.type === 'file' && x.name.endsWith('.html')).map(x => x.name));
          if (d.length < 100) break;
          pg++;
        }
        return all.length ? all : null;
      },
      async fetch(signal) {
        let n = null;
        try { n = await this._tree(signal); } catch (e) { if (signal && signal.aborted) throw e; }
        if (!n || !n.length) { try { n = await this._jsd(signal); } catch (e) { if (signal && signal.aborted) throw e; } }
        if (!n || !n.length) { try { n = await this._cont(signal); } catch (e) { if (signal && signal.aborted) throw e; } }
        if (!n || !n.length) throw new Error('UGS failed');
        return n.map(f => this._make(f));
      }
    };

    const GNM = {
      urls: [
        "https://cdn.jsdelivr.net/gh/freebuisness/assets@main/zones.json",
        "https://cdn.jsdelivr.net/gh/freebuisness/assets@latest/zones.json",
        "https://cdn.jsdelivr.net/gh/freebuisness/assets@master/zones.json"
      ],
      coverURL: "https://cdn.jsdelivr.net/gh/freebuisness/covers@main",
      htmlURL: "https://cdn.jsdelivr.net/gh/freebuisness/html@main",
      pop: { year: {}, month: {} },
      popLoaded: { year: false, month: false },
      popPromises: { year: null, month: null },
      fetchPop(p) {
        if (this.popLoaded[p]) return Promise.resolve(true);
        if (this.popPromises[p]) return this.popPromises[p];
        this.popPromises[p] = (async () => {
          try {
            const r = await fetch('https://data.jsdelivr.com/v1/stats/gh/freebuisness/assets@main/zones.json?period=' + p);
            if (!r.ok) return false;
            const d = await r.json();
            if (!Array.isArray(d)) return false;
            d.forEach(f => {
              const m = f.name && f.name.match(/\/(\d+)\.html$/);
              if (m) this.pop[p][parseInt(m[1], 10)] = (f.hits && f.hits.total) || 0;
            });
            this.popLoaded[p] = true;
            return true;
          } catch (e) {
            return false;
          }
        })().finally(() => { this.popPromises[p] = null; });
        return this.popPromises[p];
      },
      getPop(id, p) { return (this.pop[p] && this.pop[p][id]) || 0; },
      async fetch(signal) {
        let zones = null;
        for (const url of this.urls) {
          try {
            const r = await fetch(url, { signal });
            if (!r.ok) continue;
            zones = await r.json();
            if (Array.isArray(zones) && zones.length) break;
          } catch (e) {
            if (signal && signal.aborted) throw e;
          }
        }
        if (!zones || !zones.length) throw new Error('All GNM URLs failed');
        const tags = new Set();
        zones.forEach(z => { if (Array.isArray(z.special)) z.special.forEach(t => tags.add(t)); });
        const sel = document.getElementById('tsel');
        if (sel) {
          sel.innerHTML = '<option value="">All Categories</option>';
          Array.from(tags).sort().forEach(t => {
            const o = document.createElement('option');
            o.value = t;
            o.textContent = t.charAt(0).toUpperCase() + t.slice(1);
            sel.appendChild(o);
          });
        }
        this.fetchPop('year');
        this.fetchPop('month');
        return zones.map(z => ({
          id: 'gn_' + z.id,
          numId: z.id,
          title: toTC(z.name || String(z.id)),
          _url: z.url,
          cover: z.cover
            ? z.cover.replace('{COVER_URL}', this.coverURL).replace('{HTML_URL}', this.htmlURL)
            : null,
          source: 'gnmath',
          srcLabel: 'GN-Math',
          tags: z.special || []
        })).filter(g => g.title.trim());
      },
      resolve(g) {
        if (g._url && g._url.indexOf('http') === 0) return { type: 'ext', url: g._url };
        return {
          type: 'fetch',
          url: g._url.replace('{COVER_URL}', this.coverURL).replace('{HTML_URL}', this.htmlURL)
        };
      }
    };

    const SCRATCH_LIST = [
      ["2 player battle",292728003],["2 Items",843033791],["4 Player Arcade",527821162],["3D Maneuver Gear",23652549],["Collect",799041766],["Candy Fall",1115428998],["3d Car",1196352893],["ANT",546133957],["Appel",60917032],["Agar.io",66146572],["Awesome Warfare",843563031],["Armenia Rush",611221133],["Avocado Pit",528528959],["AstroType",564696007],["Arena Tanks",437163896],["Aura Scrolling Platformer",74286300],["Arena",139025103],["Antidote Turn Based Combat",672935587],["Arrow",125775513],["Animal Tower Defense",831770064],["Aura RNG",1002474538],
      ["Blind Crossing",400705185],["BitVenturer",396213135],["Bloom Defender",358910525],["Big Tower Tiny Square",341323924],["Boxel Rebound",332602213],["Bank Bust",420127818],["Boomerang Kid",550043399],["Beach Volleyball",333452181],["Battle Simulator",544248133],["Banana Duty",1197174174],["Bald or Dash",138236884],["Bouncy Christmas v2",352726446],["Boat Dash",332428837],["Brawl Royale",1000502887],["Bouncy Heroes",173918262],["Bouncy Christmas",273304778],["Brawl Stars",953846392],["Buggy",46865736],["Buggy 2",81164310],["Beat Legends",404486600],["Bouncing My Way Up",845220709],["BMWU Fun Modpack",809581404],["BEET THIS",446940763],["Bullet Train",684137459],["Bullet Train II",114861627],["Blobots",552329648],["Block Blast",513518804],["Buggy Racer",374482500],["Blaster Fighter",707663281],["Bow Heroes",321345747],["Battlemage",1102118868],["Bendy and the Ink Machine",818677186],["Barugi",666582878],["Bedwars",522784675],["Boomerang",1259354360],["Broken Bricks",1166512223],["Blue Shirt Dance",1190601154],["Birthday",1251752542],["Between Limbos",1061779842],
      ["Candy Clicker 2",332026728],["Cubes Adventures",349679464],["CubeTale",366671186],["Cupcake Clicker",765615887],["Color Conflict",140078403],["Cubes",948573479],["Castle of Shadows",626428900],["Color Crusade",807524487],["Color Crusade Season 2",870039750],["Color Crusade Season 3",817231553],["Color Crusade Season 4",1185823612],["Color Crusade Season 5",1273362168],["Cursed Caverns",450092835],["Crystal Realms",392625903],["Crystal Realms 2",393434425],["Cobalt Scrolling Platformer",400946927],["Cactus Cowboy",598449480],["Catacloud Multiplayer",539691695],["Crossy Frog",659279230],["Chain Reaction",543567840],["Card Combat",461735164],["Choppy Knight",353873212],["Circle Catch",685813517],["Cold Shadow",74181438],["Coin Clicker",972237890],["CYBER SWITCH",883967399],["Cloud City",24242845],["Cyborg",2882015],["Compound 82",3116568],["Cyborg II",3221604],["City World Original",114155805],["City World 2",226891314],["City World Premier",431191301],["City World 4",1043518131],["City World Ultimate",1173801442],["Champions",384628374],["Catch",668529720],["Cookie Clicker 500",863782853],["Cookie Guardian",1251202591],["Crystal Seeker 3D",463553665],["Cube 3D",944680403],["Color Pointer",356189884],["Corona Simulator",377098605],["Crates of Chaos",475322518],["Cavern",372286057],["Come Together",146153876],["Color Jump 2.5D",156848473],["Crossy Duck",168512204],["Captain Rocket",170166098],["Climberman",171307849],["Cookie Clicker",1005025021],["Cave Platformer",221013461],["Cave Platformer 2",244213456],["Cave Platformer 3",669175915],["Color Switch",620700166],["Chef Rescue",652954378],["Coloured Chaos",1139742368],["Clara's Workarounds",1137750837],["Clara's Overdue Taxes",1155927111],["Clara Platformer",1192321822],["Cats of Crime",895026854],["Castlemania",1116655737],["Cloud Hop",1249446362],["Cursor Craze",1046510775],["Compass II",1116676139],["Caved V2",1271144643],
      ["DUNGEONS",437977906],["Dino Runner",571157255],["Doors Roblox",726546009],["Dungeon Journey 2",323172161],["Danger Drop",407623095],["Doom Dungeon",401874938],["Doom Dungeon 2",478784072],["Dunjo",416384234],["Dungeon Crawler",384689222],["Dungeon Dash Demon Slayer",327324647],["DREAMVALE",390908055],["Doodle Jump",399123680],["Demon Skies",168730174],["Dungeon Dash",178966496],["Devoid",43898852],["Ducky's Cozy Kitchen",842305088],["Duck Life ZERO",870933201],["Don't Touch The Spikes",736102693],["DODGE",356675442],["DODGE II",356887387],["DODGE 3",357048472],["DODGE 4",405457415],["Ducky Stomp",431284440],["Detonate",418708274],["Dunk Shot",471688706],["Drop the Ball",203422373],["Drop the Ball 2",210713906],["Dice Master",173169802],["Doors",733965471],["Doors The Mines",1068744527],["Double Down",873895531],["Descended Down The Loop",915747426],
      ["His Destiny",1207145601],["Elf Quest",777112739],["Evade Roblox",746501468],["Enchanted Tower",355883425],["Escaped",379964567],["Egg Quest",212838126],["EPNinjaObjective",2965126],["Extreme Christmas Ninja Parkour",16033871],["Extreme Ninja Parkour",11858411],["Extreme Ninja 1s1s Parkour",16168243],["Extreme Ninja Parkour Master",26126707],["Extreme Ninja Parkour Runner",45836888],["EVANESCENT 2022 RPG",622009465],["Epic Tower Defense",829610226],["Epic Tank Clash",831231112],["Evade The Nextbots",896302776],["Echoed Path",1257684630],
      ["FC 26 Draft Simulator",1230389802],["Flying Gorilla 3D",661914879],["Funkemon",320066386],["Fighting Engine",347842012],["Famished Fish",313916295],["Five Nights at Endros",728119149],["Five Nights at Endros 2",730841272],["Five Nights at Endros 3",727835221],["FNAE 4 Daylight",797829017],["Fortune Cookie Simulator",151954868],["Fight Fire With Fire",56534898],["Fight Fire With Fire 2",92319532],["Fight Fire With Fire 3",101444247],["Fruit Frenzy",602763882],["FROG-E",523697503],["Flappy Bird Remake",413829580],["FLYING HEROES",366631271],["FNAF 1",277317439],["FNAF 2",896505552],["FNAF 3",762073238],["FNAF 4",550235270],["FNAF Pizzeria Simulator",192455743],["FNAF Sister Location",226503974],["FNAF Ultimate Custom Night",238481745],["FNAF World",99016676],["Fire and Ice",798506899],["Frontier",10216423],["Frontier 2",58976080],["Froggy Volley",889686144],["Festive Farting",134227255],["FROG GAME",841246118],["Factory Cells",847205776],["Fill",367473344],["FLAPPY",502788959],["Fairies and Dragons",3088402],["For My Future",17588192],["Flower Run",358930255],["Flower Run 2",432078243],["Finger Driver",467355112],["Fisch Roblox",1109513755],["Fisch Update 1",1116458048],["Fill A Puzzle Game",255193919],["Fill 2 A Puzzle Game",259797336],["Fill Infinite",880309834],["Fireboy and Watergirl Forest",571560558],["Fireboy and Watergirl Fairy",625763926],["Fireboy and Watergirl Crystal",635433951],["Fireboy and Watergirl Water",711551990],["Fireboy and Watergirl Light",719100934],["Fishing Simulator",781681345],["Flappy Bird",727800268],["Funky Friday",753614260],
      ["Geometry Egg Dash",860151753],["Geometry Spooky Dash",914713215],["Geometry Pig Dash",1050118122],["Generic Red",292297781],["Guardian Ultimate Games",571844536],["Gem Slash",542596112],["Ghost Town Games",490235208],["Ghost Castle",507817030],["Glow Hockey",412211910],["Geometry Dash",105500895],["Geometry Dash v1.5",115668102],["Geometry Dash Meltdown",138127387],["Geometry Dash World",142385157],["Geometry Dash Subzero",195152066],["Geometry Dash v1.6",233074744],["Gladiators",342930438],["Getaway",158580252],["Generic Platformer",174983057],["Generic Platformer 2",246471852],["Garten of Banban",800974797],["Garten of Banban 2",822645851],["Garten of Banban 3",848882803],["Garten of Banban 4",884976752],["Garten of Banban 6",951016805],["Gun Shop Simulator",814144073],["Geometry Dash Bloodbath",566144804],["Gravity",505374888],["Getting Over It",389033324],["Geometry Jump",1231845112],["Goat Simulator",131002360],["Galaxy Run",1138855653],["Gumball The Pizza",1138837372],["Grind",1116671043],["Grapple",207038753],["Grabber",1031332029],["GunSpin",964344641],["Galaxy Dash",1251341852],["Galaxy Dash 2",1253018258],
      ["Hoverboarding",118830113],["Hoverboarding 2",157209703],["Howling Hack",335805213],["Hilly Trip",122557768],["Hill Climb Racing",484931980],["Hexagon Escape",163868095],["Hole.io",265007787],["Hardest Game",630444583],["Hardest Game Ever",896681021],
      ["Infinidash",115456457],["Into the Woods",121175654],["Interstellar",362638848],["In This Small Box",126939524],["Idle Clicker",1042732007],["Island Simulator",1054174312],["Inventory Quest",1153721389],
      ["Jumpy",236166547],["Journey",155490074],["Jump",174311893],["Jump It",132168545],["Just Keep Moving",382025700],["Jetpack Joyride",716912386],["Jelly Car",344078716],["Jungle Runner",138137387],["Jump Out",17581192],["Japanese School",1155921822],
      ["Level Devil",951912443],["Level Devil 2",970726715],["Lava Runner",146153876],["Labyrinth",630444583],["Lemonade Stand",332026728],["Legendary Warrior",347842012],["Life Simulator",1054174312],["Line Runner",502788959],["Light It Up",356189884],["Lost In Space",362638848],["Laser Dodge",356675442],["Lumberjack",1116671043],["Liminal Space",1061779842],
      ["Minecraft",10128407],["Minecraft 2D",43898852],["Minecraft Tower Defense",829610226],["Monster Hunter",323172161],["Marble Run",203422373],["Marble Run 2",210713906],["Moto X3M",484931980],["Moon Walk",122557768],["Mountain Climber",171307849],["Magic Cat Academy",490235208],["Maze Escape",507817030],["Mine Clicker",972237890],["Magnet Man",292297781],["Mega Man",74181438],["Mini Golf",333452181],["Missile Command",56534898],["Modern Warfare",843563031],["Monkey Mart",842305088],["Multiplayer Combat",292728003],["Music Maker",404486600],["My Future Self",17588192],["Mystery Box",151954868],["Maneuver Gear",23652549],["Melon Sandbox",843033791],["Mines Doors",1068744527],
      ["Nextbot Chase",896302776],["Ninja Parkour",11858411],["Ninja Parkour 2",16033871],["Ninja Quest",2965126],["One Button Games",132168545],["Orbital",356887387],["Overdue Taxes",1155927111],
      ["Paper Minecraft",10128407],["Parkour Run",45836888],["Penalty Shootout",1230389802],["Pizza Tower",845220709],["Pizza Tower Fun Modpack",809581404],["Pixel Art Maker",1137750837],["Pixel Dash",332428837],["Platformer Physics",221013461],["Platformer Starter",244213456],["Pointer Quest",1046510775],["Polytrack",1196352893],["Pool 8 Ball",412211910],["Pop It",528528959],["Portal 2D",126939524],["Potat-O",446940763],["Pressure",1061779842],["Project Aris",1116676139],["Puzzle Pipes",880309834],
      ["Quest for the Golden Apple",60917032],["Quest RPG Engine",1153721389],["Rabbit Run",777112739],["Racing Engine",158580252],["Random RNG",1002474538],["Red Ball",292297781],["Rhythm Doctor",753614260],["Road Trip",379964567],["Robot Riot",2882015],["Rocket Dash",170166098],["Rolling Sky",156848473],["RPG Battle",622009465],["Rush",611221133],
      ["Sand Tetris",847205776],["Scary Maze",896681021],["School Simulator",1155921822],["Scrolling Platformer Engine",400946927],["Shadow of the Beast",626428900],["Shootout",707663281],["Shop Simulator",814144073],["Skyblock",539691695],["Slope",505374888],["Snake.io",66146572],["Soccer Physics",889686144],["Space Invaders",92319532],["Space Jump",1138855653],["Spark",883967399],["Spider-Man",207038753],["Spin the Gun",964344641],["SpongeBob Pizza Delivery",1138837372],["Spooky Dash",914713215],["Square Run",341323924],["Stickman Fight",1000502887],["Super Mario Bros",1231845112],["Switch",620700166],
      ["Tank Battle",437163896],["Tank Clash",831231112],["Target Practice",668529720],["Taxes Simulator",1155927111],["Terraria 2D",43898852],["Tetris Sand",847205776],["The Bestest Game",1116671043],["The Impossible Game",630444583],["Tower Defense Animal",831770064],["Train Conductor",684137459],
      ["Ultimate Custom Night",238481745],["Underworld",366671186],
      ["Vector Platformer",74286300],["Volleyball Beach",333452181],["Volleyball Frog",889686144],
      ["Wall Jumper",845220709],["Warfare",843563031],["Watergirl and Fireboy",571560558],["World of Blocks",114155805],["Worm.io",66146572],
      ["X-Treme Parkour",11858411],
      ["Yellow Square Adventures",332602213],["Zero Gravity",505374888],["Zombie Survival",544248133]
    ].map(([name, id]) => ({ name, id }));

    const SCRATCH_EXTRA_IDS = [
      185346, 907856686, 11710850, 336338957, 115303217, 836040447, 10318822, 911281961, 141677189, 837539342,
      411210603, 120738613, 16598326, 103281839, 10059341, 918430269, 339374129, 157221, 10118230, 188805305,
      780204439, 93132, 1085596439, 12714608, 598463756, 400349603, 1066728200, 641795448, 561301500, 54669314,
      16586232, 1140186832, 200344930, 107472047, 169815972, 118590469, 563629907, 93774320, 778779051, 196319452,
      920785856, 324133277, 209955, 398511130, 1107467742, 429506919, 312455049, 131537751, 1167544034, 170299575,
      808325800, 3147273, 701350947, 16513696, 12878878, 1273813199, 2575267, 61888666, 103154312, 48926492,
      798495153, 385504991, 300773899, 64772040, 44354200, 593536589, 508340998, 302976767, 336974455, 2924899,
      640552897, 10726892, 876972949, 170009412, 122651381, 264679278, 435372295, 737287415, 203420953, 655951144,
      685142261, 1280104240, 912122835, 153699727, 1229457794, 333116683, 308791139, 66500524, 1047243587, 295400715,
      607672693, 100725592, 544124861, 651173, 116212194, 522940134, 639219601, 2798891, 181714, 170032348,
      456999999, 521622325, 211261132, 1113641457, 542588218, 80773948, 860810135, 235944386, 1385134134, 574640739,
      451054749, 26140290, 320955955, 753164503, 1218216947, 383830129, 108205171, 183608167, 951354044, 949503499,
      427162674, 156584084, 1191073007, 359146565, 167201750, 629619054, 477968225, 628351249, 647832294, 876857061,
      16030076, 327679240, 428510300, 407329986, 92169319, 884655015, 780699751, 1029862013, 412731220, 295853165,
      267026740, 242559721, 11531264, 57097926, 188626799, 302581653, 343565836, 885593924, 927792282, 601652866,
      954834169, 621184655, 860833134, 739855724, 398905211, 192762527, 600495462, 923504341, 114699219, 632735776,
      2017806, 126408753, 111001434, 744217269, 820640, 528353756, 333478146, 143068542, 114742859, 84905682,
      106494308, 354487531, 123701136, 325948758, 821752106, 137865796, 17076654, 979423027, 217898739, 63903980,
      874693690, 173710540, 118293600, 761516814, 581719941, 51462212, 617595052, 102307395, 889251925, 294154916,
      728043413, 37855090, 119594399, 430780096, 1121780712, 132319133, 112661145, 634511625, 12053016, 771444,
      72223930, 628699191, 222153103, 14884786, 432493497, 787757307, 878891218, 665719610, 101555892, 967881086,
      953046105, 366790889, 268740080, 532322698, 1113114501, 214123473, 873485230, 1326567163, 19519480, 529886012,
      138074098, 709388743, 171601797, 680085929, 650510, 36347932, 549515418, 238757463, 38342178, 363491297,
      153706787, 164577050, 790620180, 559035066, 144036095, 884343257, 712416677, 219408595, 63889722, 929879590,
      168691186, 155085212, 501908626, 559654967, 246923, 152427657, 11060892, 236548866, 63861190, 798735133,
      1210061611, 58220118, 485229830, 326129433, 1127322659, 377466828, 98506770, 117240994, 92884815, 485048627,
      22744555, 497611409, 171901607, 1505350, 564724837, 839648032, 43921106, 239705494, 1198298841, 891470179,
      166445012, 1146411543, 1010317531, 86198323, 707917000, 560159210, 404871539, 1801269, 666213144, 14284722,
      154601631, 265109, 288143300, 946987987, 306894231, 270806581, 666415274, 2120785, 271882121, 19856074,
      468677501, 464171224, 80253328, 28126844, 92195036, 478607339, 126601995, 60222948, 482708002, 456095607,
      422636576, 11077741, 166199506, 954771395, 836867, 21666057, 13042816, 314555764, 575025880, 355715735,
      117880696, 25397301, 339755263, 151305762, 586062533, 3237245, 228891503, 87402824, 66082716, 25956761,
      928241339, 29214560, 151019955, 1123669605, 1027237470, 229703935, 159330855, 568895146, 1045176470, 9397,
      151808479, 20619111, 496779085, 10140548, 149610906, 70884744, 1229757, 559977391, 450074108, 321140125,
      186687335, 163525943, 449077465, 96288753, 536697778, 324183498, 11700318, 327284084, 1363328419, 639081979,
      732390141, 488831729, 477925693, 628700448, 42854414, 390873073, 81748562, 339875080, 112528773, 282654980,
      319794452, 534594130, 12435906, 204661253, 25070561, 14148008, 118260586, 87816445, 1123705, 520185967,
      118124072, 24844278, 167859419, 59634302, 431980753, 634709846, 833444730, 139632285, 21186897, 1974091,
      647943115, 11646091, 828875275, 219942755, 84542318, 20526278, 200465853, 2833206, 851513, 65026136,
      803237314, 26650303, 255658728, 359988683, 293161841, 414970046, 192231447, 1038942901, 28571072, 101060139
    ];
    const ALL_SCRATCH_LIST = SCRATCH_LIST.concat(SCRATCH_EXTRA_IDS.map(id => ({ name: 'Scratch Project ' + id, id })));

    
    // --- FAVORITES STORE & RECENTLY PLAYED ---
    let favoritesList = [];
    let recentlyPlayedList = [];
    let collections = [];
    let targetCollectionId = '';
    function normalizeCollections(value) {
      if (!Array.isArray(value)) return [];
      return value
        .filter(collection => collection && typeof collection.id === 'string' &&
          typeof collection.name === 'string' && Array.isArray(collection.games))
        .map(collection => ({
          ...collection,
          games: collection.games.filter(game => game && game.id !== undefined && typeof game.title === 'string')
        }));
    }
    try { favoritesList = JSON.parse(localStorage.getItem('taro_favorites') || '[]'); } catch (e) {}
    try { recentlyPlayedList = JSON.parse(localStorage.getItem('taro_recent_played') || '[]'); } catch (e) {}
    try {
      const storedCollections = JSON.parse(localStorage.getItem('taro_collections') || '[]');
      collections = normalizeCollections(storedCollections);
    } catch (e) {}

    function collectionContainsGame(collection, gameId) {
      return collection.games.some(game => game.id === gameId);
    }

    function saveCollections() {
      localStorage.setItem('taro_collections', JSON.stringify(collections));
      populateCollectionSelects();
    }

    function isFav(id) { return favoritesList.some(f => f.id === id); }

    function toggleFavorite(e, game) {
      e.stopPropagation();
      if (isFav(game.id)) {
        favoritesList = favoritesList.filter(f => f.id !== game.id);
        toast('Removed ' + game.title + ' from favorites');
      } else {
        favoritesList.push(game);
        toast('Added ' + game.title + ' to favorites');
      }
      localStorage.setItem('taro_favorites', JSON.stringify(favoritesList));
      renderHomepageFavorites();
      document.querySelectorAll('.fav-btn[data-id="' + game.id + '"]').forEach(btn => {
        btn.classList.toggle('is-favorite', isFav(game.id));
      });
    }

    function recordRecentlyPlayed(game) {
      recentlyPlayedList = recentlyPlayedList.filter(g => g.id !== game.id);
      recentlyPlayedList.unshift(game);
      if (recentlyPlayedList.length > 10) recentlyPlayedList.pop();
      localStorage.setItem('taro_recent_played', JSON.stringify(recentlyPlayedList));
      renderHomepageRecentlyPlayed();
    }

    function removeRecentlyPlayed(gameId) {
      recentlyPlayedList = recentlyPlayedList.filter(game => game.id !== gameId);
      localStorage.setItem('taro_recent_played', JSON.stringify(recentlyPlayedList));
      renderHomepageRecentlyPlayed();
    }

    function clearRecentlyPlayed() {
      if (!recentlyPlayedList.length) return;
      recentlyPlayedList = [];
      localStorage.setItem('taro_recent_played', JSON.stringify(recentlyPlayedList));
      renderHomepageRecentlyPlayed();
      toast('Recently played history cleared');
    }

    // --- SOUND SYNTHESIZER ---
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let audioCtx = null;
    let soundEnabled = true;

    function playClickSound() {
      if (!soundEnabled) return;
      try {
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.04);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.04);
      } catch (e) {}
    }

    // --- CLICK SOUNDS ---
    function bindHoverSounds() {
      document.querySelectorAll('button, a, input, select, .stash-card, .game-card').forEach(el => {
        if (el.dataset.soundBound) return;
        el.dataset.soundBound = '1';
        el.addEventListener('click', playClickSound);
      });
    }
    bindHoverSounds();
    // Rebind after dynamic content renders
    const _origRenderGames = renderGames;
    function bindLater() { setTimeout(bindHoverSounds, 100); }

    // --- CLOCK ---
    let clockFormat = '12';
    function updateClock() {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      let ampm = '';
      if (clockFormat === '12') {
        ampm = hours >= 12 ? ' PM' : ' AM';
        hours = hours % 12 || 12;
      }
      document.getElementById('header-clock').textContent =
        String(hours).padStart(2, '0') + ':' + minutes + ':' + seconds + ampm;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // --- NAVIGATION (top links + dual dropdowns) ---
    const navLinks = document.querySelectorAll('.nav-link');
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    const pageContents = document.querySelectorAll('.page-content');
    const navDropdowns = document.querySelectorAll('.nav-dropdown');

    function setNavActive(pageId) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('data-page') === pageId));
      dropdownItems.forEach(d => d.classList.toggle('active', d.getAttribute('data-page') === pageId));
      document.querySelectorAll('.nav-drop-btn').forEach(btn => {
        const dd = btn.closest('.nav-dropdown');
        const hasActive = dd && dd.querySelector('.dropdown-item[data-page="' + pageId + '"]');
        btn.classList.toggle('active', !!hasActive);
      });
    }

    function switchPage(pageId) {
      pageContents.forEach(p => p.classList.remove('active'));
      const target = document.getElementById(pageId);
      if (target) target.classList.add('active');
      setNavActive(pageId);
      closeAllDropdowns();
    }

    function closeAllDropdowns() {
      navDropdowns.forEach(dd => {
        const menu = dd._dropdownMenu || dd.querySelector('.dropdown-menu');
        if (menu && menu.parentElement !== dd) dd.appendChild(menu);
        if (menu) {
          menu.style.position = '';
          menu.style.left = '';
          menu.style.top = '';
          menu.style.transform = '';
          menu.style.opacity = '';
          menu.style.pointerEvents = '';
        }
        dd.classList.remove('open');
        const b = dd.querySelector('.nav-drop-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }

    function positionDropdown(dd, button) {
      const menu = dd._dropdownMenu || dd.querySelector('.dropdown-menu');
      if (!menu) return;
      dd._dropdownMenu = menu;
      document.body.appendChild(menu);
      menu.style.position = 'fixed';
      menu.style.left = '0px';
      menu.style.top = '0px';
      menu.style.transform = 'none';
      menu.style.opacity = '1';
      menu.style.pointerEvents = 'auto';

      const buttonRect = button.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const mobile = window.matchMedia('(max-width: 760px)').matches;
      let left = mobile ? buttonRect.left : buttonRect.right + 8;
      let top = mobile ? buttonRect.bottom + 6 : buttonRect.top;
      if (left + menuRect.width > window.innerWidth - 8) {
        left = mobile ? window.innerWidth - menuRect.width - 8 : buttonRect.left - menuRect.width - 8;
      }
      left = Math.max(8, left);
      top = Math.max(8, Math.min(top, window.innerHeight - menuRect.height - 8));
      menu.style.left = left + 'px';
      menu.style.top = top + 'px';
    }

    document.querySelectorAll('.nav-drop-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const dd = btn.closest('.nav-dropdown');
        const wasOpen = dd.classList.contains('open');
        closeAllDropdowns();
        if (!wasOpen) {
          dd.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          positionDropdown(dd, btn);
        }
      });
    });

    document.addEventListener('click', (e) => {
      let inside = false;
      navDropdowns.forEach(dd => {
        if (dd.contains(e.target) || (dd._dropdownMenu && dd._dropdownMenu.contains(e.target))) inside = true;
      });
      if (!inside) closeAllDropdowns();
    });

    window.addEventListener('resize', closeAllDropdowns);

    navLinks.forEach(link => {
      link.addEventListener('click', () => switchPage(link.getAttribute('data-page')));
    });

    const sidebarToggle = document.getElementById('sidebar-toggle');
    sidebarToggle.addEventListener('click', () => {
      const collapsed = document.documentElement.classList.toggle('sidebar-collapsed');
      const label = collapsed ? 'Expand navigation' : 'Collapse navigation';
      sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
      sidebarToggle.setAttribute('aria-label', label);
      sidebarToggle.title = label;
      document.getElementById('sidebar-toggle-icon').textContent = collapsed ? '›' : '‹';
      localStorage.setItem('taro_sidebar_collapsed', collapsed ? '1' : '0');
      closeAllDropdowns();
    });

    document.querySelectorAll('[data-home-page]').forEach(button => {
      button.addEventListener('click', () => switchPage(button.getAttribute('data-home-page')));
    });

    dropdownItems.forEach(item => {
      item.addEventListener('click', () => switchPage(item.getAttribute('data-page')));
    });

    // --- CARD RENDERER ---
    const emojis = ['🎮', '🕹️', '👾', '🎯', '🎲', '🚀', '⚡'];
    function getEmoji(id) {
      let hash = 0;
      for (let i = 0; i < id.length; i++) hash += id.charCodeAt(i);
      return emojis[hash % emojis.length];
    }

    function createGameCard(g, clickHandler, options = {}) {
      const card = document.createElement('div');
      card.className = 'game-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'group');
      card.setAttribute('aria-label', g.title + '. Press Enter or Space to play.');
      const thumb = g.cover
        ? '<img src="' + escH(g.cover) + '" alt="' + escH(g.title) + '" loading="lazy" decoding="async" fetchpriority="low" onerror="this.style.display=\'none\'">'
        : '<div class="fallback-emoji">' + getEmoji(g.id) + '</div>';
      const favClass = isFav(g.id) ? 'is-favorite' : '';

      card.innerHTML =
        '<div class="game-thumb">' +
          '<button class="fav-btn ' + favClass + '" data-id="' + escH(g.id) + '" title="Toggle Favorite">♥</button>' +
          (document.getElementById('catalog-view').style.display !== 'none' && targetCollectionId
            ? '<button class="collection-game-btn" type="button" aria-label="' +
              (collections.find(collection => collection.id === targetCollectionId &&
                collectionContainsGame(collection, g.id)) ? 'Remove from' : 'Add to') +
              ' selected collection" title="Toggle selected collection">' +
              (collections.find(collection => collection.id === targetCollectionId &&
                collectionContainsGame(collection, g.id)) ? '✓' : '+') + '</button>'
            : '') +
          thumb +
        '</div>' +
        '<div class="game-info">' +
          '<div class="game-title">' + escH(g.title) + '</div>' +
          '<div class="game-source-badge">' + escH(g.srcLabel || g.source || 'GAME') + '</div>' +
          (g.popularityHits !== undefined
            ? '<div class="game-popularity">' + Number(g.popularityHits).toLocaleString() + ' hits ' +
              (g.popularityPeriod === 'month' ? 'this month' : 'this year') + '</div>'
            : '') +
        '</div>';

      if (options.showRecentRemove) {
        const removeButton = document.createElement('button');
        removeButton.className = 'recent-remove-btn';
        removeButton.type = 'button';
        removeButton.textContent = '×';
        removeButton.title = 'Remove from recently played';
        removeButton.setAttribute('aria-label', 'Remove ' + g.title + ' from recently played');
        removeButton.addEventListener('click', (e) => {
          e.stopPropagation();
          removeRecentlyPlayed(g.id);
        });
        card.querySelector('.game-thumb').appendChild(removeButton);
      }

      card.querySelector('.fav-btn').addEventListener('click', (e) => toggleFavorite(e, g));
      const collectionButton = card.querySelector('.collection-game-btn');
      if (collectionButton) {
        collectionButton.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleGameInCollection(g);
        });
      }
      card.addEventListener('click', () => clickHandler(g));
      card.addEventListener('keydown', (e) => {
        if (e.target !== card || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        clickHandler(g);
      });
      return card;
    }

    // --- STASH STATE & TOTAL COUNT ---
    let currentStash = null;
    let activeGamesList = [];
    let customGames = [];
    try {
      const storedCustomGames = JSON.parse(localStorage.getItem('taro_custom_games') || '[]');
      if (Array.isArray(storedCustomGames)) customGames = storedCustomGames;
    } catch (e) {}
    let customLibraryName = localStorage.getItem('taro_custom_name') || 'Custom Library';
    let gnmCache = [];
    let ugsCache = [];
    let gnmLoaded = false;
    let ugsLoaded = false;
    let gnmLoadPromise = null;
    let ugsLoadPromise = null;
    let totalCountPromise = null;
    const CATALOG_TIMEOUT_MS = 15000;
    const GAMES_PAGE_SIZE = 48;
    let displayedGames = [];
    let displayedGameCount = 0;
    let filterRequestId = 0;

    document.getElementById('custom-stash-title-display').textContent = customLibraryName;

    async function fetchCatalog(fetcher) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), CATALOG_TIMEOUT_MS);
      try {
        return await fetcher(controller.signal);
      } catch (error) {
        if (controller.signal.aborted) {
          throw new Error('Catalog request timed out. Please try again.');
        }
        throw error;
      } finally {
        clearTimeout(timeoutId);
      }
    }

    function loadGNMCatalog() {
      if (gnmLoaded) return Promise.resolve(gnmCache);
      if (!gnmLoadPromise) {
        gnmLoadPromise = fetchCatalog(signal => GNM.fetch(signal))
          .then(games => {
            gnmCache = games;
            gnmLoaded = true;
            return gnmCache;
          })
          .finally(() => { gnmLoadPromise = null; });
      }
      return gnmLoadPromise;
    }

    function loadUGSCatalog() {
      if (ugsLoaded) return Promise.resolve(ugsCache);
      if (!ugsLoadPromise) {
        ugsLoadPromise = fetchCatalog(signal => UGS.fetch(signal))
          .then(games => {
            ugsCache = games;
            ugsLoaded = true;
            return ugsCache;
          })
          .finally(() => { ugsLoadPromise = null; });
      }
      return ugsLoadPromise;
    }

    function loadAllTotalGamesCount() {
      if (totalCountPromise) return totalCountPromise;
      const countEl = document.getElementById('total-games-count');
      const statusEl = document.getElementById('total-games-status');
      const retryButton = document.getElementById('retry-game-count');
      const knownTotal = () => (gnmLoaded ? gnmCache.length : 0) +
        (ugsLoaded ? ugsCache.length : 0) + ALL_SCRATCH_LIST.length + customGames.length;
      const sourceStates = [
        { name: 'GN-Math', state: 'loading' },
        { name: 'UGS', state: 'loading' }
      ];
      const updateCount = () => {
        const loading = sourceStates.filter(source => source.state === 'loading').map(source => source.name);
        const failed = sourceStates.filter(source => source.state === 'failed').map(source => source.name);
        const total = knownTotal();

        if (loading.length || failed.length) {
          countEl.textContent = total + '+';
          countEl.title = 'At least this many games are available.';
        } else {
          animCount(countEl, total);
          countEl.title = '';
        }

        if (loading.length) {
          statusEl.textContent = 'Checking ' + loading.join(' and ') + '...';
          retryButton.hidden = true;
        } else if (failed.length) {
          statusEl.textContent = 'Could not load ' + failed.join(' and ') + '.';
          countEl.title = 'At least this many games are available; some catalogs could not be loaded.';
          retryButton.hidden = false;
        } else {
          statusEl.textContent = '';
          retryButton.hidden = true;
        }
      };
      retryButton.hidden = true;
      updateCount();

      const catalogPromises = [loadGNMCatalog(), loadUGSCatalog()];
      catalogPromises.forEach((promise, index) => {
        promise.then(
          () => { sourceStates[index].state = 'loaded'; updateCount(); },
          () => { sourceStates[index].state = 'failed'; updateCount(); }
        );
      });
      totalCountPromise = Promise.allSettled(catalogPromises)
        .then(updateCount)
        .finally(() => { totalCountPromise = null; });
      return totalCountPromise;
    }

    document.getElementById('retry-game-count').addEventListener('click', () => {
      loadAllTotalGamesCount();
    });

    async function initHomepageContent() {
      renderHomepageRecentlyPlayed();
      renderHomepageFavorites();
      loadAllTotalGamesCount();

      const grid = document.getElementById('home-featured-grid');
      grid.innerHTML = '<p style="color:var(--muted-text)">Loading featured games...</p>';
      try {
        await loadGNMCatalog();
        grid.innerHTML = '';
        gnmCache.slice(0, 6).forEach(g => {
          grid.appendChild(createGameCard(g, openGamePopup));
        });
      } catch (e) {
        grid.innerHTML = '<p style="color:var(--muted-text)">Unable to load featured games right now.</p>';
      }
      bindLater();
    }

    function renderHomepageRecentlyPlayed() {
      const grid = document.getElementById('home-recent-grid');
      if (!grid) return;
      const clearButton = document.getElementById('clear-recent-btn');
      clearButton.hidden = !recentlyPlayedList.length;
      grid.innerHTML = '';
      if (!recentlyPlayedList.length) {
        grid.innerHTML = '<p style="color:var(--muted-text); grid-column:1/-1; font-size:0.85rem;">No recently played games yet. Launch any game to view it here!</p>';
        return;
      }
      recentlyPlayedList.forEach(g => grid.appendChild(createGameCard(g, openGamePopup, { showRecentRemove: true })));
      bindLater();
    }

    document.getElementById('clear-recent-btn').addEventListener('click', clearRecentlyPlayed);

    function renderHomepageFavorites() {
      const grid = document.getElementById('home-favorites-grid');
      grid.innerHTML = '';
      if (!favoritesList.length) {
        grid.innerHTML = '<p style="color:var(--muted-text); grid-column:1/-1; font-size:0.85rem;">No favorite games added yet. Click the heart icon on any game card to add it here!</p>';
        return;
      }
      favoritesList.forEach(g => grid.appendChild(createGameCard(g, openGamePopup)));
      bindLater();
    }

    // --- POPUP GAME PLAYER ---
    let activeGameObj = null;
    let activeGameLoadController = null;
    let gameSplashToken = 0;
    let gameSplashTimer = null;
    let gameSplashLoaded = false;
    let gameSplashMinimumElapsed = false;

    function finishGameSplash(token) {
      if (token !== gameSplashToken || !gameSplashLoaded || !gameSplashMinimumElapsed) return;
      document.getElementById('game-splash').classList.remove('active');
      document.getElementById('popup-game-iframe').onload = null;
    }

    function showGameSplash(title) {
      const token = ++gameSplashToken;
      const iframe = document.getElementById('popup-game-iframe');
      document.getElementById('game-splash-title').textContent = title;
      document.getElementById('game-splash-status').textContent = 'Loading game...';
      document.getElementById('game-splash').classList.add('active');
      gameSplashLoaded = false;
      gameSplashMinimumElapsed = false;
      clearTimeout(gameSplashTimer);
      iframe.onload = () => {
        gameSplashLoaded = true;
        finishGameSplash(token);
      };
      gameSplashTimer = setTimeout(() => {
        gameSplashMinimumElapsed = true;
        finishGameSplash(token);
      }, 900);
    }

    document.getElementById('game-splash-continue').addEventListener('click', () => {
      ++gameSplashToken;
      clearTimeout(gameSplashTimer);
      document.getElementById('popup-game-iframe').onload = null;
      document.getElementById('game-splash').classList.remove('active');
    });

    async function openGamePopup(g) {
      if (activeGameLoadController) activeGameLoadController.abort();
      const loadController = new AbortController();
      activeGameLoadController = loadController;
      activeGameObj = g;
      recordRecentlyPlayed(g);

      const backdrop = document.getElementById('game-popup-backdrop');
      const iframe = document.getElementById('popup-game-iframe');
      document.getElementById('popup-game-title').textContent = g.title;
      showGameSplash(g.title);
      backdrop.classList.add('active');

      if (g.source === 'scratch') {
        iframe.removeAttribute('srcdoc');
        iframe.src = 'https://scratch.mit.edu/projects/' + g.scratchId + '/embed';
      } else if (g.source === 'gnmath') {
        const res = GNM.resolve(g);
        if (res.type === 'ext') {
          iframe.removeAttribute('srcdoc');
          iframe.src = res.url;
        } else {
          try {
            const r = await fetch(res.url, { signal: loadController.signal });
            const html = await r.text();
            if (!loadController.signal.aborted) iframe.srcdoc = html;
          } catch (e) {
            if (loadController.signal.aborted) return;
            iframe.srcdoc = '<p style="color:#f77;padding:2rem">Failed to load game.</p>';
          }
        }
      } else if (g.source === 'ugs') {
        try {
          const r = await fetch(g._url, { signal: loadController.signal });
          const html = await r.text();
          if (!loadController.signal.aborted) iframe.srcdoc = html;
        } catch (e) {
          if (loadController.signal.aborted) return;
          iframe.srcdoc = '<p style="color:#f77;padding:2rem">Failed to load game.</p>';
        }
      } else if (g.type === 'swf') {
        iframe.removeAttribute('src');
        iframe.srcdoc =
          '<!DOCTYPE html><html><head>' +
          '<script src="https://unpkg.com/@ruffle-rs/ruffle"><\/script>' +
          '<style>body,html{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#000;display:flex;align-items:center;justify-content:center;}</style>' +
          '</head><body><div id="ruffle-container" style="width:100%;height:100%;"></div>' +
          '<script>window.RufflePlayer=window.RufflePlayer||{};window.addEventListener("load",function(){' +
          'var r=window.RufflePlayer.newest();var p=r.createPlayer();' +
          'var c=document.getElementById("ruffle-container");c.appendChild(p);' +
          'p.style.width="100%";p.style.height="100%";p.load(' + JSON.stringify(g.val) + ');});<\/script>' +
          '</body></html>';
      } else if (g.type === 'rom') {
        iframe.removeAttribute('src');
        iframe.srcdoc =
          '<!DOCTYPE html><html><head>' +
          '<style>body,html{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#000;}</style>' +
          '</head><body><div style="width:100%;height:100%" id="game"></div>' +
          '<script>EJS_player="#game";EJS_core=' + JSON.stringify(g.system || 'gba') +
          ';EJS_gameUrl=' + JSON.stringify(g.val) +
          ';EJS_pathtodata="https://cdn.emulatorjs.org/stable/data/";<\/script>' +
          '<script src="https://cdn.emulatorjs.org/stable/data/loader.js"><\/script>' +
          '</body></html>';
      } else if (g.type === 'html') {
        iframe.removeAttribute('src');
        iframe.srcdoc = g.val;
      } else {
        iframe.removeAttribute('srcdoc');
        iframe.src = g.val;
      }
    }

    function closeGamePopup() {
      if (activeGameLoadController) {
        activeGameLoadController.abort();
        activeGameLoadController = null;
      }
      const backdrop = document.getElementById('game-popup-backdrop');
      const iframe = document.getElementById('popup-game-iframe');
      ++gameSplashToken;
      clearTimeout(gameSplashTimer);
      iframe.onload = null;
      document.getElementById('game-splash').classList.remove('active');
      backdrop.classList.remove('active');
      iframe.removeAttribute('srcdoc');
      iframe.src = 'about:blank';
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' &&
          document.getElementById('game-popup-backdrop').classList.contains('active')) {
        closeGamePopup();
      }
    });

    function toggleGameFullscreen(iframeId) {
      const iframe = document.getElementById(iframeId || 'popup-game-iframe');
      if (iframe.requestFullscreen) iframe.requestFullscreen();
    }

    function openGameNewTab() {
      if (!activeGameObj) return;
      const iframe = document.getElementById('popup-game-iframe');
      const win = window.open('about:blank', '_blank');
      const embed = iframe.srcdoc
        ? iframe.srcdoc
        : '<iframe src="' + escH(iframe.src) + '" style="width:100%;height:100%;border:none;"></iframe>';
      win.document.write(
        '<!DOCTYPE html><html style="height:100%;overflow:hidden"><head><title>' +
        escH(activeGameObj.title) + '</title></head>' +
        '<body style="margin:0;height:100%;overflow:hidden">' + embed + '</body></html>'
      );
      win.document.close();
    }

    // --- STASH & CATALOG ---
    async function selectStash(stashKey) {
      currentStash = stashKey;
      document.getElementById('tsel').innerHTML = '<option value="">All Categories</option>';
      document.getElementById('game-search').value = '';
      document.getElementById('stash-select-view').style.display = 'none';
      document.getElementById('catalog-view').style.display = 'block';
      document.getElementById('games-grid').innerHTML = '<p style="color:var(--muted-text)">Loading stash games...</p>';
      document.getElementById('games-load-more').hidden = true;
      document.getElementById('custom-importer').style.display = (stashKey === 'custom') ? 'flex' : 'none';
      if (stashKey === 'gnm' || stashKey === 'ugs') loadAllTotalGamesCount();
      populateCollectionSelects();

      try {
        if (stashKey === 'gnm') {
          activeGamesList = await loadGNMCatalog();
        } else if (stashKey === 'ugs') {
          activeGamesList = await loadUGSCatalog();
        } else if (stashKey === 'scratch') {
          activeGamesList = ALL_SCRATCH_LIST.map(s => ({
            id: 'scratch_' + s.id,
            numId: s.id,
            title: s.name,
            scratchId: s.id,
            source: 'scratch',
            srcLabel: 'Scratch',
            cover: 'https://uploads.scratch.mit.edu/get_image/project/' + s.id + '_480x360.png'
          }));
        } else if (stashKey === 'custom') {
          activeGamesList = customGames;
        }
        populateCatalogFilters(activeGamesList);
        filterGames();
        toast('Loaded ' + activeGamesList.length + ' games');
        loadAllTotalGamesCount();
      } catch (e) {
        document.getElementById('games-grid').innerHTML =
          '<p style="color:#f77">Failed to load stash: ' + escH(e.message) + '</p>';
        toast('Error loading stash: ' + e.message);
      }
      bindLater();
    }

    function backToStashSelect() {
      closeGamePopup();
      document.getElementById('catalog-view').style.display = 'none';
      document.getElementById('stash-select-view').style.display = 'block';
    }

    function renderGames(list) {
      const grid = document.getElementById('games-grid');
      grid.innerHTML = '';
      displayedGames = list;
      displayedGameCount = 0;
      document.getElementById('catalog-result-count').textContent =
        list.length.toLocaleString() + (list.length === 1 ? ' game' : ' games');
      const loadMoreButton = document.getElementById('games-load-more');
      if (!list.length) {
        grid.innerHTML = '<p style="color:var(--muted-text); grid-column:1/-1;">No games found.</p>';
        loadMoreButton.hidden = true;
        return;
      }
      appendNextGamesPage(grid);
    }

    function appendNextGamesPage(grid) {
      const fragment = document.createDocumentFragment();
      const nextCount = Math.min(displayedGameCount + GAMES_PAGE_SIZE, displayedGames.length);
      for (; displayedGameCount < nextCount; displayedGameCount++) {
        fragment.appendChild(createGameCard(displayedGames[displayedGameCount], openGamePopup));
      }
      grid.appendChild(fragment);

      const remaining = displayedGames.length - displayedGameCount;
      const loadMoreButton = document.getElementById('games-load-more');
      loadMoreButton.hidden = remaining === 0;
      if (remaining > 0) loadMoreButton.textContent = 'Load more games (' + remaining + ' remaining)';
      bindLater();
    }

    function loadMoreGames() {
      appendNextGamesPage(document.getElementById('games-grid'));
    }

    function populateCatalogFilters(games) {
      const tagSelect = document.getElementById('tsel');
      const platformSelect = document.getElementById('game-platform');
      const previousTag = tagSelect.value;
      const previousPlatform = platformSelect.value;
      const tags = new Set();
      const platforms = new Map();
      games.forEach(game => {
        (Array.isArray(game.tags) ? game.tags : []).forEach(tag => tags.add(tag));
        const platform = game.type || game.source || game.srcLabel || 'other';
        const label = game.type ? game.type.toUpperCase() :
          (game.srcLabel || game.source || 'Other');
        platforms.set(platform, label);
      });
      tagSelect.innerHTML = '<option value="">All Categories</option>';
      Array.from(tags).sort((a, b) => String(a).localeCompare(String(b))).forEach(tag => {
        const option = document.createElement('option');
        option.value = tag;
        option.textContent = String(tag).charAt(0).toUpperCase() + String(tag).slice(1);
        tagSelect.appendChild(option);
      });
      platformSelect.innerHTML = '<option value="">All Platforms</option>';
      Array.from(platforms.entries()).sort((a, b) => a[1].localeCompare(b[1])).forEach(([value, label]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = label;
        platformSelect.appendChild(option);
      });
      tagSelect.value = Array.from(tagSelect.options).some(option => option.value === previousTag) ? previousTag : '';
      platformSelect.value = Array.from(platformSelect.options).some(option => option.value === previousPlatform) ? previousPlatform : '';
    }

    function populateCollectionSelects() {
      const filterSelect = document.getElementById('game-collection-filter');
      const targetSelect = document.getElementById('game-collection-target');
      if (!filterSelect || !targetSelect) return;
      const previousFilter = filterSelect.value;
      const previousTarget = targetCollectionId || targetSelect.value;
      filterSelect.innerHTML = '<option value="">All Games</option>';
      targetSelect.innerHTML = '<option value="">Add to collection…</option>';
      collections.forEach(collection => {
        [filterSelect, targetSelect].forEach(select => {
          const option = document.createElement('option');
          option.value = collection.id;
          option.textContent = collection.name;
          select.appendChild(option);
        });
      });
      filterSelect.value = collections.some(collection => collection.id === previousFilter) ? previousFilter : '';
      targetCollectionId = collections.some(collection => collection.id === previousTarget) ? previousTarget : '';
      targetSelect.value = targetCollectionId;
    }

    function createCollection() {
      const name = prompt('Name your game collection:');
      if (name === null) return;
      const trimmedName = name.trim();
      if (!trimmedName) {
        toast('Enter a collection name first');
        return;
      }
      if (collections.some(collection => collection.name.toLowerCase() === trimmedName.toLowerCase())) {
        toast('A collection with that name already exists');
        return;
      }
      const collection = {
        id: 'collection_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
        name: trimmedName,
        games: []
      };
      collections.push(collection);
      targetCollectionId = collection.id;
      saveCollections();
      document.getElementById('game-collection-filter').value = '';
      toast('Created collection: ' + trimmedName);
      filterGames();
    }

    function toggleGameInCollection(game) {
      const collection = collections.find(item => item.id === targetCollectionId);
      if (!collection) {
        toast('Choose a collection first');
        return;
      }
      if (collectionContainsGame(collection, game.id)) {
        collection.games = collection.games.filter(item => item.id !== game.id);
        toast('Removed from ' + collection.name);
      } else {
        collection.games.push(game);
        toast('Added to ' + collection.name);
      }
      saveCollections();
      filterGames();
    }

    document.getElementById('create-collection-btn').addEventListener('click', createCollection);
    document.getElementById('game-collection-target').addEventListener('change', event => {
      targetCollectionId = event.target.value;
      filterGames();
    });

    async function filterGames() {
      const requestId = ++filterRequestId;
      const q = document.getElementById('game-search').value.trim().toLowerCase();
      const collectionId = document.getElementById('game-collection-filter').value;
      const sort = document.getElementById('game-sort').value;
      const selectedCollection = collections.find(collection => collection.id === collectionId);
      const sourceGames = selectedCollection ? selectedCollection.games : activeGamesList;
      populateCatalogFilters(sourceGames);
      const tag = document.getElementById('tsel').value;
      const platform = document.getElementById('game-platform').value;
      let filteredGames = sourceGames.filter(g => {
        const mQ = String(g.title || '').toLowerCase().includes(q);
        const mT = !tag || (Array.isArray(g.tags) && g.tags.includes(tag));
        const gamePlatform = g.type || g.source || g.srcLabel || 'other';
        const mP = !platform || gamePlatform === platform;
        return mQ && mT && mP;
      });
      if (sort === 'title-asc' || sort === 'title-desc') {
        const direction = sort === 'title-asc' ? 1 : -1;
        filteredGames.sort((a, b) => direction * String(a.title || '').localeCompare(
          String(b.title || ''), undefined, { numeric: true, sensitivity: 'base' }
        ));
      } else if (sort === 'newest') {
        const addedAt = game => {
          const timestamp = Date.parse(game.addedAt || '');
          if (Number.isFinite(timestamp)) return timestamp;
          return Number.isFinite(Number(game.numId)) ? Number(game.numId) : -1;
        };
        filteredGames.sort((a, b) => addedAt(b) - addedAt(a));
      } else if (sort === 'popular') {
        if (currentStash === 'gnm' || filteredGames.some(game => game.source === 'gnmath')) {
          await Promise.all([GNM.fetchPop('month')]);
          filteredGames = filteredGames.map(game => ({
            ...game,
            popularityHits: GNM.getPop(game.numId, 'month'),
            popularityPeriod: 'month'
          }));
          if (requestId !== filterRequestId) return;
        }
        filteredGames.sort((a, b) => (b.popularityHits || 0) - (a.popularityHits || 0));
      }
      if (requestId !== filterRequestId) return;
      renderGames(filteredGames);
    }

    // --- CUSTOM LIBRARY ---
    function toggleCustomInputs() {
      const type = document.getElementById('cust-type').value;
      document.getElementById('cust-sys').style.display = (type === 'rom') ? 'block' : 'none';
      document.getElementById('cust-val').style.display = (type === 'html') ? 'none' : 'block';
      document.getElementById('cust-html').style.display = (type === 'html') ? 'block' : 'none';
      const ph = {
        scratch: 'Scratch Project ID (e.g. 292728003)',
        swf: 'Direct Flash .swf URL (https://.../game.swf)',
        rom: 'Direct ROM Download URL (https://.../game.gba)',
        url: 'External Web Game URL (https://...)'
      };
      if (ph[type]) document.getElementById('cust-val').placeholder = ph[type];
    }

    function saveCustomGame() {
      const title = document.getElementById('cust-title').value.trim();
      const type = document.getElementById('cust-type').value;
      const sys = document.getElementById('cust-sys').value;
      const val = (type === 'html')
        ? document.getElementById('cust-html').value
        : document.getElementById('cust-val').value.trim();

      if (!title || !val) { alert('Please enter a title and game source.'); return; }

      const newGame = {
        id: 'cust_' + Date.now(),
        addedAt: new Date().toISOString(),
        numId: null,
        title: title,
        type: type,
        system: sys,
        val: val,
        source: 'custom',
        srcLabel: type.toUpperCase(),
        scratchId: (type === 'scratch') ? val : null,
        cover: (type === 'scratch')
          ? 'https://uploads.scratch.mit.edu/get_image/project/' + val + '_480x360.png'
          : null
      };
      customGames.push(newGame);
      localStorage.setItem('taro_custom_games', JSON.stringify(customGames));
      document.getElementById('cust-title').value = '';
      document.getElementById('cust-val').value = '';
      document.getElementById('cust-html').value = '';
      activeGamesList = customGames;
      populateCatalogFilters(activeGamesList);
      filterGames();
      toast('Custom game saved!');
      loadAllTotalGamesCount();
    }

    function renameCustomLibrary() {
      const name = prompt('Enter new Custom Library name:', customLibraryName);
      if (name) {
        customLibraryName = name;
        localStorage.setItem('taro_custom_name', name);
        document.getElementById('custom-stash-title-display').textContent = name;
        toast('Library renamed');
      }
    }

    // ============================================================
    // NOTE: The Panic Key / tab-cloak logic from earlier versions is
    // intentionally not included here. The "Panic Key Action" select
    // exists in settings; wire your own handler if desired.
    // ============================================================

    function launchSiteAboutBlank() {
      const win = window.open('about:blank', '_blank');
      if (!win) {
        toast('Allow pop-ups to open Taro in about:blank');
        return;
      }
      win.document.write('<!DOCTYPE html>' + document.documentElement.outerHTML);
      win.document.close();
    }

    function launchSiteNewTab() {
      window.open(window.location.href, '_blank', 'noopener');
    }

    // --- EMBED HELPERS (Watchables / Page3 / Soundboard) ---
    function reloadEmbed(iframeId) {
      const iframe = document.getElementById(iframeId);
      const src = iframe.src;
      iframe.src = 'about:blank';
      setTimeout(() => { iframe.src = src; }, 60);
      toast('Reloaded');
    }

    function switchBrowserServer(url) {
      document.getElementById('page3-iframe').src = url;
    }

    function openBrowserServerInNewTab() {
      openEmbedInNewTab(document.getElementById('page3-iframe').src, 'Browser');
    }

    function openEmbedInNewTab(url, title) {
      const win = window.open('about:blank', '_blank');
      win.document.write(
        '<!DOCTYPE html><html style="height:100%;overflow:hidden"><head><title>' +
        escH(title || 'Taro') + '</title></head>' +
        '<body style="margin:0;height:100%;overflow:hidden">' +
        '<iframe src="' + escH(url) + '" style="border:none;width:100%;height:100%;" allowfullscreen></iframe>' +
        '</body></html>'
      );
      win.document.close();
    }

    function fullscreenEmbed(iframeId) {
      const iframe = document.getElementById(iframeId);
      if (iframe.requestFullscreen) iframe.requestFullscreen();
    }

    function launchTurboWarpTab() {
      openEmbedInNewTab('https://turbowarp.org/editor', 'TurboWarp Editor');
      toast('TurboWarp opened in new tab');
    }

    function launchChatroomAboutBlank() {
      window.open("https://script.google.com/a/macros/bsd48.org/s/AKfycbzI8-Zw8f7dJoZ7g23EpuSA87pmKFCds3S1OW8Cz5XnYzh0zV45ZYyBvsXLP9dcWMhM/exec", "_blank");
    }

    // --- CUSTOM WALLPAPER ---
    function applyWallpaper(url, opacity) {
      const layer = document.getElementById('custom-bg-layer');
      layer.style.backgroundImage = url ? 'url("' + url + '")' : 'none';
      layer.style.opacity = opacity ?? '0.5';
    }

    document.getElementById('bg-url-input').addEventListener('change', (e) => {
      const url = e.target.value.trim();
      localStorage.setItem('taro_bg_url', url);
      applyWallpaper(url, document.getElementById('bg-opacity-slider').value);
      toast(url ? 'Wallpaper updated' : 'Wallpaper cleared');
    });

    document.getElementById('bg-file-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        localStorage.setItem('taro_bg_url', evt.target.result);
        applyWallpaper(evt.target.result, document.getElementById('bg-opacity-slider').value);
        toast('Local wallpaper applied');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('bg-opacity-slider').addEventListener('input', (e) => {
      localStorage.setItem('taro_bg_opacity', e.target.value);
      applyWallpaper(localStorage.getItem('taro_bg_url'), e.target.value);
    });

    const savedBgUrl = localStorage.getItem('taro_bg_url') || '';
    const savedBgOpacity = localStorage.getItem('taro_bg_opacity') ?? '0.5';
    if (savedBgUrl) {
      document.getElementById('bg-url-input').value = savedBgUrl;
      document.getElementById('bg-opacity-slider').value = savedBgOpacity;
      applyWallpaper(savedBgUrl, savedBgOpacity);
    }

    // ============================================================
    // READABILITY & VISUAL SETTINGS (NEW) — with persistence
    // ============================================================
    const READ_BOOL_IDS = ['contrast','bold-text','text-shadow','text-spacing','line-height'];
    const READ_BOOL_ATTRS = {
      'contrast': 'data-contrast',
      'bold-text': 'data-bold-text',
      'text-shadow': 'data-text-shadow',
      'text-spacing': 'data-text-spacing',
      'line-height': 'data-line-height'
    };

    function applyReadability(name, on) {
      const attr = READ_BOOL_ATTRS[name];
      if (!attr) return;
      if (on) document.documentElement.setAttribute(attr, 'true');
      else document.documentElement.removeAttribute(attr);
    }

    function applyUiScale(val) {
      if (val === 'normal') document.documentElement.removeAttribute('data-ui-scale');
      else document.documentElement.setAttribute('data-ui-scale', val);
    }

    function updatePresetButtons(name) {
      document.querySelectorAll('.preset-btn').forEach(button => {
        const selected = button.getAttribute('data-preset') === name;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    }

    function clearSelectedPreset() {
      document.documentElement.removeAttribute('data-preset');
      localStorage.removeItem('taro_preset');
      updatePresetButtons(null);
    }

    function setPreset(name) {
      if (name === 'classic') document.documentElement.removeAttribute('data-preset');
      else document.documentElement.setAttribute('data-preset', name);

      // Sync individual toggles to match preset
      const presets = {
        minimal:    { contrast: true,  'bold-text': false, 'text-shadow': true,  'text-spacing': true,  'line-height': true,  'ui-scale': 'normal' },
        classic:    { contrast: false, 'bold-text': false, 'text-shadow': false, 'text-spacing': false, 'line-height': false, 'ui-scale': 'normal' },
        comfort:    { contrast: false, 'bold-text': false, 'text-shadow': true,  'text-spacing': true,  'line-height': true,  'ui-scale': 'normal' },
        bold:       { contrast: true,  'bold-text': true,  'text-shadow': true,  'text-spacing': true,  'line-height': true,  'ui-scale': 'large' }
      };
      const p = presets[name] || presets.classic;
      READ_BOOL_IDS.forEach(id => {
        const short = id; // e.g. 'bold-text'
        const el = getReadToggle(short);
        if (el) el.checked = !!p[short];
        applyReadability(short, !!p[short]);
        localStorage.setItem('taro_read_' + short, p[short] ? '1' : '0');
      });
      document.getElementById('ui-scale-select').value = p['ui-scale'];
      applyUiScale(p['ui-scale']);
      localStorage.setItem('taro_ui_scale', p['ui-scale']);
      localStorage.setItem('taro_preset', name);
      updatePresetButtons(name);
      toast('Visual preset applied: ' + name);
    }

    function getReadToggle(name) {
      // Map names to actual checkbox ids in the drawer
      const map = {
        'contrast': 'contrast-toggle',
        'bold-text': 'bold-text-toggle',
        'text-shadow': 'text-shadow-toggle',
        'text-spacing': 'text-spacing-toggle',
        'line-height': 'line-height-toggle'
      };
      return document.getElementById(map[name]);
    }

    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => setPreset(btn.getAttribute('data-preset')));
    });

    READ_BOOL_IDS.forEach(name => {
      const el = getReadToggle(name);
      if (!el) return;
      el.checked = localStorage.getItem('taro_read_' + name) === '1';
      applyReadability(name, el.checked);
      el.addEventListener('change', () => {
        clearSelectedPreset();
        applyReadability(name, el.checked);
        localStorage.setItem('taro_read_' + name, el.checked ? '1' : '0');
        toast(el.checked ? 'Enabled: ' + name.replace(/-/g,' ') : 'Disabled: ' + name.replace(/-/g,' '));
      });
    });

    const uiScaleSelect = document.getElementById('ui-scale-select');
    const savedUiScale = localStorage.getItem('taro_ui_scale') || 'normal';
    uiScaleSelect.value = savedUiScale;
    applyUiScale(savedUiScale);
    uiScaleSelect.addEventListener('change', (e) => {
      clearSelectedPreset();
      applyUiScale(e.target.value);
      localStorage.setItem('taro_ui_scale', e.target.value);
      toast('UI scale updated');
    });

    const cardDensitySelect = document.getElementById('card-density-select');
    const catalogSortSelect = document.getElementById('catalog-sort-select');
    const gameSortSelect = document.getElementById('game-sort');
    function applyCardDensity(value) {
      const density = ['compact', 'standard', 'roomy'].includes(value) ? value : 'standard';
      cardDensitySelect.value = density;
      if (density === 'standard') document.documentElement.removeAttribute('data-card-density');
      else document.documentElement.setAttribute('data-card-density', density);
    }
    function applyCatalogSort(value) {
      const sort = Array.from(gameSortSelect.options).some(option => option.value === value) ? value : 'default';
      catalogSortSelect.value = sort;
      gameSortSelect.value = sort;
      return sort;
    }
    applyCardDensity(localStorage.getItem('taro_card_density') || 'standard');
    applyCatalogSort(localStorage.getItem('taro_catalog_sort') || 'default');
    cardDensitySelect.addEventListener('change', () => {
      applyCardDensity(cardDensitySelect.value);
      localStorage.setItem('taro_card_density', cardDensitySelect.value);
      toast('Library layout updated');
    });
    catalogSortSelect.addEventListener('change', () => {
      const sort = applyCatalogSort(catalogSortSelect.value);
      localStorage.setItem('taro_catalog_sort', sort);
      filterGames();
      toast('Default catalog sort updated');
    });
    gameSortSelect.addEventListener('change', () => {
      const sort = applyCatalogSort(gameSortSelect.value);
      localStorage.setItem('taro_catalog_sort', sort);
    });

    // Restore saved preset on load
    const savedPreset = localStorage.getItem('taro_preset');
    updatePresetButtons(savedPreset || 'classic');
    if (savedPreset && savedPreset !== 'classic') {
      document.documentElement.setAttribute('data-preset', savedPreset);
    }

    // --- FULL BACKUP & RESTORE (now includes visual settings) ---
    function exportFullBackup() {
      const readState = {};
      READ_BOOL_IDS.forEach(n => { readState[n] = localStorage.getItem('taro_read_' + n) === '1'; });
      const backupData = {
        version: "3.0",
        exportDate: new Date().toISOString(),
        settings: {
          theme: document.getElementById('theme-select').value,
          accent: document.getElementById('accent-select').value,
          fontScale: document.getElementById('font-scale-select').value,
          radius: document.getElementById('radius-select').value,
          clock: document.getElementById('clock-select').value,
          uiScale: uiScaleSelect.value,
          cardDensity: cardDensitySelect.value,
          catalogSort: catalogSortSelect.value,
          preset: localStorage.getItem('taro_preset') || 'classic',
          readability: readState,
          dyslexia: document.getElementById('dyslexia-toggle').checked,
          reduceMotion: document.getElementById('reduce-motion-toggle').checked,
          focusRing: document.getElementById('focus-ring-toggle').checked,
          sound: soundEnabled,
          render3d: document.getElementById('render-3d-toggle').checked,
          wireframe: document.getElementById('wireframe-toggle').checked,
          wallpaperUrl: localStorage.getItem('taro_bg_url') || '',
          wallpaperOpacity: localStorage.getItem('taro_bg_opacity') ?? '0.5'
        },
        favorites: favoritesList,
        customGames: customGames,
        customLibraryName: customLibraryName,
        recentlyPlayed: recentlyPlayedList,
        collections: collections
      };
      const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'taro_full_backup_' + Date.now() + '.json';
      a.click();
      URL.revokeObjectURL(url);
      toast('Full backup file downloaded!');
    }

    function importFullBackup(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const data = JSON.parse(evt.target.result);
          if (data.favorites) {
            favoritesList = data.favorites;
            localStorage.setItem('taro_favorites', JSON.stringify(favoritesList));
          }
          if (Array.isArray(data.customGames)) {
            customGames = data.customGames;
            localStorage.setItem('taro_custom_games', JSON.stringify(customGames));
          }
          if (Array.isArray(data.collections)) {
            collections = normalizeCollections(data.collections);
            localStorage.setItem('taro_collections', JSON.stringify(collections));
            targetCollectionId = '';
            populateCollectionSelects();
          }
          if (data.customLibraryName) {
            customLibraryName = data.customLibraryName;
            localStorage.setItem('taro_custom_name', customLibraryName);
            document.getElementById('custom-stash-title-display').textContent = customLibraryName;
          }
          if (data.recentlyPlayed) {
            recentlyPlayedList = data.recentlyPlayed;
            localStorage.setItem('taro_recent_played', JSON.stringify(recentlyPlayedList));
          }
          if (data.settings) {
            const s = data.settings;
            if (s.theme) {
              document.getElementById('theme-select').value = s.theme;
              document.documentElement.setAttribute('data-theme', s.theme);
              localStorage.setItem('taro_theme', s.theme);
            }
            if (s.accent) {
              document.getElementById('accent-select').value = s.accent;
              if (s.accent === 'default') document.documentElement.removeAttribute('data-accent');
              else document.documentElement.setAttribute('data-accent', s.accent);
              localStorage.setItem('taro_accent', s.accent);
            }
            if (s.fontScale) {
              document.getElementById('font-scale-select').value = s.fontScale;
              document.documentElement.style.setProperty('--font-scale', s.fontScale);
              localStorage.setItem('taro_font_scale', s.fontScale);
            }
            if (s.uiScale) { uiScaleSelect.value = s.uiScale; applyUiScale(s.uiScale); localStorage.setItem('taro_ui_scale', s.uiScale); }
            if (s.cardDensity) {
              applyCardDensity(s.cardDensity);
              localStorage.setItem('taro_card_density', cardDensitySelect.value);
            }
            if (s.catalogSort) {
              const sort = applyCatalogSort(s.catalogSort);
              localStorage.setItem('taro_catalog_sort', sort);
            }
            if (s.preset) {
              if (s.preset === 'classic') document.documentElement.removeAttribute('data-preset');
              else document.documentElement.setAttribute('data-preset', s.preset);
              localStorage.setItem('taro_preset', s.preset);
              updatePresetButtons(s.preset);
            }
            if (s.readability) {
              READ_BOOL_IDS.forEach(n => {
                if (s.readability[n] !== undefined) {
                  const el = getReadToggle(n);
                  if (el) el.checked = !!s.readability[n];
                  applyReadability(n, !!s.readability[n]);
                  localStorage.setItem('taro_read_' + n, s.readability[n] ? '1' : '0');
                }
              });
            }
            [
              ['dyslexia', 'dyslexia-toggle', 'data-dyslexia'],
              ['reduceMotion', 'reduce-motion-toggle', 'data-reduce-motion'],
              ['focusRing', 'focus-ring-toggle', 'data-focus-ring']
            ].forEach(([key, id, attribute]) => {
              if (typeof s[key] !== 'boolean') return;
              const toggle = document.getElementById(id);
              toggle.checked = s[key];
              document.documentElement.setAttribute(attribute, String(s[key]));
              localStorage.setItem('taro_backup_' + key, String(s[key]));
            });
            if (s.radius) {
              document.getElementById('radius-select').value = s.radius;
              document.documentElement.setAttribute('data-radius', s.radius);
              localStorage.setItem('taro_radius', s.radius);
            }
            if (s.clock) {
              document.getElementById('clock-select').value = s.clock;
              clockFormat = s.clock;
              localStorage.setItem('taro_clock', s.clock);
              updateClock();
            }
            if (typeof s.sound === 'boolean') {
              soundEnabled = s.sound;
              document.getElementById('sound-toggle').checked = s.sound;
              localStorage.setItem('taro_sound', String(s.sound));
            }
            if (typeof s.render3d === 'boolean') {
              document.getElementById('render-3d-toggle').checked = s.render3d;
              localStorage.setItem('taro_render_3d', String(s.render3d));
              schedule3DFrame();
            }
            if (typeof s.wireframe === 'boolean') {
              document.getElementById('wireframe-toggle').checked = s.wireframe;
              localStorage.setItem('taro_wireframe', String(s.wireframe));
              if (glassesMaterial) glassesMaterial.wireframe = s.wireframe;
              schedule3DFrame();
            }
            if (s.wallpaperUrl !== undefined) {
              const opacity = s.wallpaperOpacity !== undefined ? s.wallpaperOpacity : '0.5';
              localStorage.setItem('taro_bg_url', s.wallpaperUrl);
              localStorage.setItem('taro_bg_opacity', opacity);
              applyWallpaper(s.wallpaperUrl, opacity);
            }
          }
          renderHomepageFavorites();
          renderHomepageRecentlyPlayed();
          populateCollectionSelects();
          if (currentStash === 'custom') activeGamesList = customGames;
          filterGames();
          loadAllTotalGamesCount();
          toast('Full site backup restored!');
        } catch (err) {
          alert('Invalid JSON backup file.');
        }
      };
      reader.readAsText(file);
    }

    document.getElementById('reset-defaults-btn').addEventListener('click', () => {
      if (!confirm('Reset all settings to defaults? This clears favorites, collections, custom games and preferences.')) return;
      Object.keys(localStorage).filter(k => k.indexOf('taro_') === 0).forEach(k => localStorage.removeItem(k));
      location.reload();
    });

    // --- SETTINGS DRAWER ---
    const cogBtn = document.getElementById('cog-btn');
    const drawer = document.getElementById('settings-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');

    const settingsJumpButtons = Array.from(drawer.querySelectorAll('.settings-jump-btn'));
    const settingsSections = Array.from(drawer.querySelectorAll('[data-settings-section]'));
    settingsJumpButtons.forEach(button => {
      button.addEventListener('click', () => {
        const section = document.getElementById(button.dataset.settingsTarget);
        if (!section) return;
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        settingsJumpButtons.forEach(item => {
          const active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-current', active ? 'location' : 'false');
        });
      });
    });

    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        settingsJumpButtons.forEach(button => {
          const active = button.dataset.settingsTarget === visible.target.id;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-current', active ? 'location' : 'false');
        });
      }, { root: drawer.querySelector('.drawer-body'), rootMargin: '-100px 0px -60% 0px', threshold: [0, 0.15, 0.4] });
      settingsSections.forEach(section => sectionObserver.observe(section));
    }

    drawer.querySelectorAll('.setting-item').forEach(row => {
      const toggle = row.querySelector('.toggle-switch input[type="checkbox"]');
      const label = row.querySelector('.setting-label');
      const description = row.querySelector('.setting-desc');
      const accessibleName = [label && label.textContent, description && description.textContent]
        .filter(Boolean).join('. ');
      if (toggle && accessibleName) toggle.setAttribute('aria-label', accessibleName);
      const control = row.querySelector('select, input[type="range"]');
      if (control && accessibleName) control.setAttribute('aria-label', accessibleName);
      const text = row.querySelector(':scope > div');
      if (!toggle || !text) return;
      text.classList.add('setting-item-copy');
      text.addEventListener('click', () => {
        toggle.checked = !toggle.checked;
        toggle.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });

    drawer.querySelector('#bg-url-input').setAttribute('aria-label', 'Wallpaper image URL');
    drawer.querySelector('#bg-file-input').setAttribute('aria-label', 'Choose a wallpaper image file');
    drawer.querySelector('#import-json-input').setAttribute('aria-label', 'Choose a Taro backup file');

    cogBtn.addEventListener('click', () => {
      cogBtn.classList.add('spin');
      drawer.classList.add('open');
      drawerOverlay.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      drawer.inert = false;
      drawerOverlay.setAttribute('aria-hidden', 'false');
      cogBtn.setAttribute('aria-expanded', 'true');
      document.getElementById('close-drawer-btn').focus();
      setTimeout(() => cogBtn.classList.remove('spin'), 600);
    });

    function closeDrawer() {
      drawer.classList.remove('open');
      drawerOverlay.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      drawer.inert = true;
      drawerOverlay.setAttribute('aria-hidden', 'true');
      cogBtn.setAttribute('aria-expanded', 'false');
      cogBtn.focus();
    }

    document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });

    // --- APPEARANCE HANDLERS ---
    function restoreAppearanceSettings() {
      const root = document.documentElement;
      const themeSelect = document.getElementById('theme-select');
      const accentSelect = document.getElementById('accent-select');
      const fontScaleSelect = document.getElementById('font-scale-select');
      const savedTheme = localStorage.getItem('taro_theme');
      const savedAccent = localStorage.getItem('taro_accent');
      const savedFontScale = localStorage.getItem('taro_font_scale');

      if (savedTheme && Array.from(themeSelect.options).some(option => option.value === savedTheme)) {
        themeSelect.value = savedTheme;
        root.setAttribute('data-theme', savedTheme);
      }
      if (savedAccent && Array.from(accentSelect.options).some(option => option.value === savedAccent)) {
        accentSelect.value = savedAccent;
        if (savedAccent === 'default') root.removeAttribute('data-accent');
        else root.setAttribute('data-accent', savedAccent);
      }
      if (savedFontScale && Array.from(fontScaleSelect.options).some(option => option.value === savedFontScale)) {
        fontScaleSelect.value = savedFontScale;
        root.style.setProperty('--font-scale', savedFontScale);
      }
      const radius = localStorage.getItem('taro_radius');
      const radiusSelect = document.getElementById('radius-select');
      if (radius && Array.from(radiusSelect.options).some(option => option.value === radius)) {
        radiusSelect.value = radius;
        root.setAttribute('data-radius', radius);
      }
      const clock = localStorage.getItem('taro_clock');
      const clockSelect = document.getElementById('clock-select');
      if (clock && Array.from(clockSelect.options).some(option => option.value === clock)) {
        clockSelect.value = clock;
        clockFormat = clock;
        updateClock();
      }
      [
        ['dyslexia', 'dyslexia-toggle', 'data-dyslexia'],
        ['reduceMotion', 'reduce-motion-toggle', 'data-reduce-motion'],
        ['focusRing', 'focus-ring-toggle', 'data-focus-ring']
      ].forEach(([key, id, attribute]) => {
        const enabled = localStorage.getItem('taro_backup_' + key) === 'true';
        document.getElementById(id).checked = enabled;
        root.setAttribute(attribute, String(enabled));
      });
      const savedSound = localStorage.getItem('taro_sound');
      if (savedSound !== null) {
        soundEnabled = savedSound === 'true';
        document.getElementById('sound-toggle').checked = soundEnabled;
      }
      const savedCardDensity = localStorage.getItem('taro_card_density');
      if (savedCardDensity) applyCardDensity(savedCardDensity);
      const savedRender3d = localStorage.getItem('taro_render_3d');
      if (savedRender3d !== null) {
        document.getElementById('render-3d-toggle').checked = savedRender3d === 'true';
      }
      const savedWireframe = localStorage.getItem('taro_wireframe');
      if (savedWireframe !== null) {
        document.getElementById('wireframe-toggle').checked = savedWireframe === 'true';
      }
    }

    document.getElementById('theme-select').addEventListener('change', (e) => {
      document.documentElement.setAttribute('data-theme', e.target.value);
      localStorage.setItem('taro_theme', e.target.value);
      toast('Theme set to ' + e.target.value);
    });

    document.getElementById('accent-select').addEventListener('change', (e) => {
      if (e.target.value === 'default') document.documentElement.removeAttribute('data-accent');
      else document.documentElement.setAttribute('data-accent', e.target.value);
      localStorage.setItem('taro_accent', e.target.value);
      toast('Accent color set to ' + e.target.value);
    });

    document.getElementById('font-scale-select').addEventListener('change', (e) => {
      document.documentElement.style.setProperty('--font-scale', e.target.value);
      localStorage.setItem('taro_font_scale', e.target.value);
      toast('Font scale updated');
    });

    document.getElementById('radius-select').addEventListener('change', (e) => {
      document.documentElement.setAttribute('data-radius', e.target.value);
      localStorage.setItem('taro_radius', e.target.value);
      toast('Corner style updated');
    });

    document.getElementById('clock-select').addEventListener('change', (e) => {
      clockFormat = e.target.value;
      updateClock();
      localStorage.setItem('taro_clock', e.target.value);
      toast('Clock format updated');
    });

    // --- ACCESSIBILITY HANDLERS ---
    document.getElementById('dyslexia-toggle').addEventListener('change', (e) => {
      document.documentElement.setAttribute('data-dyslexia', e.target.checked);
      localStorage.setItem('taro_backup_dyslexia', String(e.target.checked));
      toast(e.target.checked ? 'Dyslexia font enabled' : 'Default font restored');
    });

    document.getElementById('reduce-motion-toggle').addEventListener('change', (e) => {
      document.documentElement.setAttribute('data-reduce-motion', e.target.checked);
      localStorage.setItem('taro_backup_reduceMotion', String(e.target.checked));
      schedule3DFrame();
      toast(e.target.checked ? 'Reduced motion active' : 'Animations restored');
    });

    document.getElementById('focus-ring-toggle').addEventListener('change', (e) => {
      document.documentElement.setAttribute('data-focus-ring', e.target.checked);
      localStorage.setItem('taro_backup_focusRing', String(e.target.checked));
      toast(e.target.checked ? 'High focus ring enabled' : 'Focus ring restored');
    });

    document.getElementById('sound-toggle').addEventListener('change', (e) => {
      soundEnabled = e.target.checked;
      localStorage.setItem('taro_sound', String(soundEnabled));
      toast(soundEnabled ? 'UI sounds enabled' : 'UI sounds muted');
    });

    document.getElementById('wireframe-toggle').addEventListener('change', (e) => {
      localStorage.setItem('taro_wireframe', String(e.target.checked));
      if (typeof glassesMaterial !== 'undefined' && glassesMaterial) {
        glassesMaterial.wireframe = e.target.checked;
        schedule3DFrame();
        toast(e.target.checked ? 'Wireframe mode active' : 'Solid mode restored');
      }
    });

    document.getElementById('render-3d-toggle').addEventListener('change', (e) => {
      localStorage.setItem('taro_render_3d', String(e.target.checked));
      schedule3DFrame();
    });

    // --- MODAL SYSTEM ---
    const modalBackdrop = document.getElementById('modal-backdrop');
    const closeModalBtn = document.getElementById('close-modal-btn');

    function openModal(title, html) {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-content').innerHTML = html;
      modalBackdrop.classList.add('active');
    }

    function closeModal() { modalBackdrop.classList.remove('active'); }
    closeModalBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });

    document.getElementById('open-docs-btn').addEventListener('click', () => {
      openModal('Taro Guide', `
        <div class="info-modal-content">
          <section>
            <h3>Browse and play</h3>
            <p>Choose <strong>Games</strong>, then select a stash: GN-Math and Ultimate Game Stash load catalogs online; Scratch lists hosted projects; Custom Library lets you add your own entries. Select a game card to play it in the player window.</p>
            <ul>
              <li>Search by title, filter by category or platform, and sort by title, recent additions, or GN-Math popularity. Large catalogs load in pages.</li>
              <li>Create collections, choose one as the add target, then use the plus button on game cards. Select a collection filter to browse its games.</li>
              <li>Use the heart on a card to save it to <strong>Favorites</strong>. Played titles appear in <strong>Recently Played</strong> on Home.</li>
              <li>In Custom Library, choose a source type, enter its project ID, URL, or HTML, then select <strong>Save to Library</strong>.</li>
            </ul>
          </section>
          <section>
            <h3>Explore</h3>
            <p><strong>Discover</strong> includes Watchables, Games, Browser, and YouTube. <strong>Chatroom</strong> is available from the main navigation. Open <strong>Tools</strong> for Soundboard or TurboWarp.</p>
            <p>YouTube accepts a video URL or ID directly. Keyword search requires a YouTube Data API key for that session.</p>
          </section>
          <section>
            <h3>Make it yours</h3>
            <p>Open the gear menu for themes, text and motion accessibility options, wallpaper, and backup or restore. The <strong>Visual Presets</strong> provide quick readability configurations. Your favorites, collections, custom games, and preferences are stored in this browser.</p>
            <p>Use <strong>Export Full Site Backup JSON</strong> to keep a copy before moving to another browser or device. Install Taro from the Home page to keep its app shell available offline; online catalogs and external games still require a connection.</p>
          </section>
          <section>
            <h3>Player controls</h3>
            <p>Use <strong>Fullscreen</strong> to expand an embedded player, <strong>New Tab</strong> when available to open it separately, or <strong>Close</strong> to return to Taro. Some external sites may block embedding; use their new-tab option when provided.</p>
          </section>
        </div>`);
    });

    document.getElementById('open-changelog-btn').addEventListener('click', () => {
      openModal('Beta Changelog', `
        <div class="info-modal-content">
          <section>
            <h3>Taro Beta 1.0 · Launch</h3>
            <p>Taro is now available as a beta. Core features are ready to try, but catalogs and embedded services rely on third parties and may occasionally change or be unavailable.</p>
            <ul>
              <li>Browse GN-Math, Ultimate Game Stash, Scratch, and custom game libraries.</li>
              <li>Filter games by category and platform, sort by popularity, and create personal collections.</li>
              <li>Install Taro as a PWA and reopen its app shell offline; connected game content still requires internet.</li>
              <li>Use favorites, recently played games, and full JSON backup/restore including collections.</li>
              <li>Open Watchables, Browser, YouTube, Chatroom, Soundboard, and TurboWarp.</li>
              <li>Customize the interface with themes, visual presets, accessibility options, and wallpaper; export or restore a site backup.</li>
              <li>Game catalogs now load more reliably, with a live count and retry feedback.</li>
            </ul>
          </section>
          <section>
            <h3>Development history</h3>
            <ul>
              <li><strong>v2.9:</strong> Added a newest GN-Math games section and highlighted GN-Math in the stash selector.</li>
              <li><strong>v2.8:</strong> Added Random Game, game suggestions, favorites sharing, and additional themes.</li>
              <li><strong>v2.7:</strong> Added Tools, the TurboWarp editor, and Readability & Visuals presets.</li>
              <li><strong>v2.6:</strong> Added the Discover menu and Watchables.</li>
              <li><strong>v2.5:</strong> Added Recently Played, Flash and retro players, wallpaper, and backup/restore.</li>
            </ul>
          </section>
        </div>`);
    });

    document.getElementById('open-credits-btn').addEventListener('click', () => {
      openModal('Credits', `
        <div class="info-modal-content">
          <section>
            <h3>Project</h3>
            <p><strong>Taro</strong> is created and maintained by <strong>Tar0</strong>.</p>
          </section>
          <section>
            <h3>Libraries and player technology</h3>
            <ul>
              <li><a href="https://threejs.org/" target="_blank" rel="noopener noreferrer">Three.js</a> for the optional 3D background.</li>
              <li><a href="https://fonts.google.com/specimen/Poppins" target="_blank" rel="noopener noreferrer">Poppins</a> via Google Fonts.</li>
              <li><a href="https://ruffle.rs/" target="_blank" rel="noopener noreferrer">Ruffle</a> and <a href="https://emulatorjs.org/" target="_blank" rel="noopener noreferrer">EmulatorJS</a> for custom Flash and retro game playback.</li>
              <li><a href="https://developers.google.com/youtube/iframe_api_reference" target="_blank" rel="noopener noreferrer">YouTube IFrame Player API</a> for video playback.</li>
            </ul>
          </section>
          <section>
            <h3>Catalogs and services</h3>
            <ul>
              <li><a href="https://github.com/freebuisness/assets" target="_blank" rel="noopener noreferrer">GN-Math</a> catalog and related hosted game assets.</li>
              <li><a href="https://github.com/bubbls/ugs-singlefile" target="_blank" rel="noopener noreferrer">Ultimate Game Stash</a> catalog.</li>
              <li><a href="https://scratch.mit.edu/" target="_blank" rel="noopener noreferrer">Scratch</a> project embeds and thumbnails.</li>
              <li><a href="https://www.jsdelivr.com/" target="_blank" rel="noopener noreferrer">jsDelivr</a> and <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a> deliver catalog and game files.</li>
              <li>Embedded services include <a href="https://turbowarp.org/" target="_blank" rel="noopener noreferrer">TurboWarp</a>, Google Docs and Forms, and the <a href="https://github.com/bubblfan/soundboard" target="_blank" rel="noopener noreferrer">Soundboard project</a>.</li>
            </ul>
          </section>
          <section>
            <p>Third-party names, projects, and content belong to their respective creators. Their inclusion does not imply endorsement by those creators.</p>
          </section>
        </div>`);
    });

    // --- PAGE 4: YOUTUBE SEARCH PLAYER ---
    var ytApiTag = document.createElement('script');
    ytApiTag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(ytApiTag);

    var ytPlayer;
    function onYouTubeIframeAPIReady() {
      ytPlayer = new YT.Player('player', {
        videoId: 'Zsk6JfdOGIc',
        host: 'https://www.youtube-nocookie.com',
        playerVars: { 'rel': 0, 'modestbranding': 1, 'iv_load_policy': 3, 'playsinline': 1, 'controls': 1 }
      });
    }

    function extractVideoId(input) {
      var regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      var match = input.match(regExp);
      if (match && match[2].length === 11) return match[2];
      return input.length === 11 ? input : null;
    }

    function handleSearch() {
      var query = document.getElementById('searchInput').value.trim();
      var apiKey = document.getElementById('apiKeyInput').value.trim();
      var resultsList = document.getElementById('resultsList');
      resultsList.innerHTML = '';
      if (!query) return;

      var detectedId = extractVideoId(query);
      if (detectedId) {
        if (ytPlayer && ytPlayer.loadVideoById) ytPlayer.loadVideoById(detectedId);
        return;
      }

      if (!apiKey) {
        alert("To search YouTube by keywords, please paste a YouTube Data API Key below. Otherwise, paste a direct YouTube URL or Video ID.");
        return;
      }

      fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=5&q=' +
            encodeURIComponent(query) + '&key=' + apiKey)
        .then(r => r.json())
        .then(data => {
          if (!data.items || !data.items.length) {
            resultsList.innerHTML = '<li style="padding:10px;color:var(--muted-text)">No results found.</li>';
            return;
          }
          data.items.forEach(item => {
            var li = document.createElement('li');
            li.className = 'result-item';
            li.onclick = function() {
              if (ytPlayer && ytPlayer.loadVideoById) ytPlayer.loadVideoById(item.id.videoId);
            };
            li.innerHTML =
              '<img src="' + item.snippet.thumbnails.default.url + '" alt="thumbnail">' +
              '<span class="result-title">' + escH(item.snippet.title) + '</span>';
            resultsList.appendChild(li);
          });
        })
        .catch(err => {
          alert("Error fetching YouTube search results. Check your API Key.");
          console.error(err);
        });
    }

    // --- THREE.JS 3D BACKGROUND ---
    let scene, camera, renderer, glassesGroup, glassesMaterial;
    let animationFrameId = null;

    function init3D() {
      const canvas = document.getElementById('bg-canvas');
      if (typeof THREE === 'undefined') {
        canvas.hidden = true;
        console.warn('3D background is unavailable because Three.js did not load.');
        return;
      }
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
      } catch (error) {
        canvas.hidden = true;
        console.warn('3D background is unavailable in this browser.', error);
        return;
      }
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.set(0, 0, 11);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);

      scene.add(new THREE.AmbientLight(0xffffff, 0.8));
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
      dirLight.position.set(5, 10, 7);
      scene.add(dirLight);

      glassesGroup = new THREE.Group();
      glassesMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xc9fff5,
        roughness: 0.08,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        transmission: 0.72,
        thickness: 0.6,
        ior: 1.28,
        wireframe: document.getElementById('wireframe-toggle').checked || false
      });

      // 1. Rectangular frame rims
      function createRim() {
        const shape = new THREE.Shape();
        shape.moveTo(-1.3, -0.75);
        shape.lineTo(1.3, -0.75);
        shape.lineTo(1.3, 0.75);
        shape.lineTo(-1.3, 0.75);
        shape.closePath();
        const hole = new THREE.Path();
        hole.moveTo(-1.1, -0.58);
        hole.lineTo(1.1, -0.58);
        hole.lineTo(1.1, 0.58);
        hole.lineTo(-1.1, 0.58);
        hole.closePath();
        shape.holes.push(hole);
        return new THREE.Mesh(
          new THREE.ExtrudeGeometry(shape, { depth: 0.15, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03 }),
          glassesMaterial
        );
      }

      const lRim = createRim(); lRim.position.x = -1.6;
      const rRim = createRim(); rRim.position.x = 1.6;
      glassesGroup.add(lRim);
      glassesGroup.add(rRim);

      // 2. Nose bridge
      const bridgeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.32, 0.25, 0.07),
        new THREE.Vector3(0, 0.42, 0.07),
        new THREE.Vector3(0.32, 0.25, 0.07)
      ]);
      glassesGroup.add(new THREE.Mesh(new THREE.TubeGeometry(bridgeCurve, 12, 0.07, 8, false), glassesMaterial));

      // 3. Temple arms
      function createArm(isLeft) {
        const x = isLeft ? -2.9 : 2.9;
        const armCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(x, 0.35, 0.07),
          new THREE.Vector3(x * 1.02, 0.35, -2.8),
          new THREE.Vector3(x * 1.03, -0.1, -4.0),
          new THREE.Vector3(x * 1.04, -0.7, -4.4)
        ]);
        return new THREE.Mesh(new THREE.TubeGeometry(armCurve, 24, 0.06, 8, false), glassesMaterial);
      }

      glassesGroup.add(createArm(true));
      glassesGroup.add(createArm(false));
      scene.add(glassesGroup);
      schedule3DFrame();
    }

    function schedule3DFrame() {
      if (!renderer || animationFrameId !== null || document.hidden) return;
      animationFrameId = requestAnimationFrame(animate);
    }

    function animate() {
      animationFrameId = null;
      if (!renderer || document.hidden) return;
      if (!document.getElementById('render-3d-toggle').checked) {
        renderer.clear();
        return;
      }
      const reduceMotion = document.documentElement.getAttribute('data-reduce-motion') === 'true';
      if (!reduceMotion) {
        const t = performance.now() * 0.001;
        glassesGroup.rotation.y = Math.sin(t * 0.4) * 0.5;
        glassesGroup.rotation.x = 0.25 + Math.sin(t * 0.3) * 0.12;
        glassesGroup.position.y = Math.sin(t * 1.2) * 0.2;
      }
      renderer.render(scene, camera);
      if (!reduceMotion) schedule3DFrame();
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) schedule3DFrame();
    });

    window.addEventListener('resize', () => {
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      schedule3DFrame();
    });

    window.addEventListener('DOMContentLoaded', () => {
      initHomepageContent();
      init3D();
    });
  </script>
  <script>
    (function initializePwa() {
      const installButton = document.getElementById('pwa-install-btn');
      const status = document.getElementById('pwa-status');
      let installPrompt = null;

      function showPwaStatus(message) {
        status.textContent = message;
        status.hidden = !message;
      }

      window.addEventListener('beforeinstallprompt', event => {
        event.preventDefault();
        installPrompt = event;
        installButton.hidden = false;
      });

      installButton.addEventListener('click', async () => {
        if (!installPrompt) return;
        installButton.disabled = true;
        try {
          installPrompt.prompt();
          const choice = await installPrompt.userChoice;
          installPrompt = null;
          installButton.hidden = true;
          if (choice.outcome === 'accepted') showPwaStatus('Taro was installed.');
        } catch (error) {
          console.error('Taro installation prompt failed:', error);
          installPrompt = null;
          installButton.hidden = true;
          showPwaStatus('The install prompt could not be opened. Use your browser menu to install Taro.');
        } finally {
          installButton.disabled = false;
        }
      });

      window.addEventListener('appinstalled', () => {
        installButton.hidden = true;
        showPwaStatus('Taro is installed. Its app shell is available offline.');
      });

      window.addEventListener('offline', () => {
        showPwaStatus('You are offline. Taro is available, but game catalogs and external games may need internet.');
      });
      window.addEventListener('online', () => showPwaStatus('Back online.'));
      if (!navigator.onLine) {
        showPwaStatus('You are offline. Taro is available, but game catalogs and external games may need internet.');
      }

      if (!('serviceWorker' in navigator)) {
        showPwaStatus('Offline app support is unavailable in this browser.');
        return;
      }
      navigator.serviceWorker.register('./sw.js').catch(error => {
        console.error('Taro service worker registration failed:', error);
        showPwaStatus('Offline support could not be enabled. Serve Taro over HTTPS or localhost.');
      });
    })();
  </script>
</body>
<style>
  /* Stash card favorite badge */
  .stash-card { position: relative; }
  .stash-star-badge {
    position: absolute;
    top: 10px; right: 12px;
    background: var(--accent-color);
    color: var(--bg-color);
    font-size: 0.68rem;
    font-weight: 600;
    padding: 0.2rem 0.55rem;
    border-radius: 12px;
    letter-spacing: 0.03em;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
  }
  .stash-card.is-starred {
    border-color: var(--accent-color);
    box-shadow: 0 0 0 1px var(--accent-color) inset;
  }
</style>

<script>
  (function () {

    // ============================================================
    // A) REMOVE "Featured GN-Math" SECTION FROM HOME
    // ============================================================
    (function removeFeatured() {
      // Find the section whose h2 says "Featured GN-Math Games"
      document.querySelectorAll('#home .home-section').forEach(sec => {
        const h2 = sec.querySelector('h2');
        if (h2 && h2.textContent.indexOf('Featured GN-Math') !== -1) sec.remove();
      });
    })();

    // ============================================================
    // B) STAR GN-MATH AS PERSONAL FAVORITE IN STASH SELECTOR
    // ============================================================
    (function starGNM() {
      document.querySelectorAll('.stash-card').forEach(card => {
        const title = card.querySelector('.stash-title');
        if (title && title.textContent.trim() === 'GN-Math') {
          card.classList.add('is-starred');
          const badge = document.createElement('span');
          badge.className = 'stash-star-badge';
          badge.textContent = '⭐ Favorite';
          card.appendChild(badge);
        }
      });
    })();

    // ============================================================
    // C) Show the newest GN-Math entries by their numeric catalog IDs.
    // ============================================================
    const NEW_GNM_GAME_COUNT = 8;

    async function initTrendingGames() {
      const home = document.getElementById('home');
      if (!home || document.getElementById('home-trending-section')) return;
      const hero = home.querySelector('.hero') || home.firstElementChild;
      const section = document.createElement('section');
      section.className = 'home-section';
      section.id = 'home-trending-section';
      section.innerHTML =
        '<div class="section-header">' +
          '<div><h2>Trending GN-Math Games</h2>' +
          '<span class="section-sub" id="home-trending-caption">Most played this month</span></div>' +
          '<div role="group" aria-label="Trending period">' +
            '<button class="btn btn-secondary trending-period-btn" type="button" data-period="month" aria-pressed="true">Month</button>' +
            '<button class="btn btn-secondary trending-period-btn" type="button" data-period="year" aria-pressed="false">Year</button>' +
          '</div>' +
        '</div>' +
        '<div class="games-grid" id="home-trending-grid"></div>';
      home.insertBefore(section, hero.nextSibling);

      const grid = section.querySelector('#home-trending-grid');
      const caption = section.querySelector('#home-trending-caption');
      const buttons = Array.from(section.querySelectorAll('.trending-period-btn'));
      const render = period => {
        buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.period === period)));
        caption.textContent = period === 'month' ? 'Most played this month' : 'Most played this year';
        const trendingGames = gnmCache
          .map(game => ({
            ...game,
            popularityHits: GNM.getPop(game.numId, period),
            popularityPeriod: period
          }))
          .filter(game => game.popularityHits > 0)
          .sort((a, b) => b.popularityHits - a.popularityHits)
          .slice(0, 8);

        grid.innerHTML = '';
        if (!trendingGames.length) {
          grid.innerHTML = '<p style="color:var(--muted-text); grid-column:1/-1;">Popularity data is unavailable for this period right now.</p>';
          return;
        }
        trendingGames.forEach(game => grid.appendChild(createGameCard(game, openGamePopup)));
        if (typeof bindLater === 'function') bindLater();
      };

      buttons.forEach(button => button.addEventListener('click', () => render(button.dataset.period)));
      grid.innerHTML = '<p style="color:var(--muted-text); grid-column:1/-1;">Loading popularity data...</p>';
      try {
        await loadGNMCatalog();
        await Promise.all([GNM.fetchPop('month'), GNM.fetchPop('year')]);
        render('month');
      } catch (e) {
        grid.innerHTML = '<p style="color:var(--muted-text); grid-column:1/-1;">Unable to load trending games right now.</p>';
      }
    }

    async function fetchNewGNMGames() {
      try {
        let zones = gnmLoaded ? gnmCache : await loadGNMCatalog();
        if (!zones.length) return [];
        return zones
          .filter(game => Number.isFinite(Number(game.numId)))
          .sort((a, b) => Number(b.numId) - Number(a.numId))
          .slice(0, NEW_GNM_GAME_COUNT);
      } catch (e) {
        return [];
      }
    }

    async function initNewThisWeek() {
      // Build the section in Home, right after the hero
      const home = document.getElementById('home');
      if (!home) return;
      const hero = home.querySelector('.hero') || home.firstElementChild;

      const section = document.createElement('section');
      section.className = 'home-section';
      section.id = 'home-new-section';
      section.innerHTML =
        '<div class="section-header">' +
          '<h2>🆕 Newest GN-Math Games</h2>' +
          '<span class="section-sub">Highest catalog numbers, newest first</span>' +
        '</div>' +
        '<div class="games-grid" id="home-new-grid"></div>';
      home.insertBefore(section, hero.nextSibling);

      const grid = section.querySelector('#home-new-grid');
      grid.innerHTML = '<p style="color:var(--muted-text); font-size:0.85rem;">Checking for fresh arrivals...</p>';

      const newGames = await fetchNewGNMGames();

      if (!newGames.length) {
        grid.innerHTML = '<p style="color:var(--muted-text); font-size:0.85rem;">No GN-Math games are available right now.</p>';
        return;
      }

      grid.innerHTML = '';
      newGames.forEach(g => grid.appendChild(createGameCard(g, openGamePopup)));
      if (typeof bindLater === 'function') bindLater();
      toast('Showing the ' + newGames.length + ' newest GN-Math games');
    }

    // Run after the page's own DOMContentLoaded init
    window.addEventListener('DOMContentLoaded', () => {
      // Slight delay so the main script's init has created its sections first
      setTimeout(() => {
        removeFeaturedSectionGuard(); // in case main script rebuilt Home after us
        initTrendingGames();
        initNewThisWeek();
        starGNM();
      }, 250);

      // Also re-check periodically in case stash data arrived later
      setTimeout(reRemoveFeaturedIfBack, 3000);

      function reRemoveFeaturedIfBack() {
        document.querySelectorAll('#home .home-section').forEach(sec => {
          const h2 = sec.querySelector('h2');
          if (h2 && h2.textContent.indexOf('Featured GN-Math') !== -1) sec.remove();
        });
      }
    });

    function removeFeaturedSectionGuard() {
      document.querySelectorAll('#home .home-section').forEach(sec => {
        const h2 = sec.querySelector('h2');
        if (h2 && h2.textContent.indexOf('Featured GN-Math') !== -1) sec.remove();
      });
    }

  })();
</script>
<!-- ================== END v2.9 ADD-ON ================== -->
<style>
  /* ---- NEW THEMES ---- */
  [data-theme="spongebob"] {
    --bg-color: #1462c8;
    --text-color: #ffffff;
    --accent-color: #ffe135;
    --border-color: #0d4799;
    --panel-bg: rgba(10, 60, 130, 0.9);
    --modal-bg: #0f53b0;
    --muted-text: #a8cdf5;
  }
  [data-theme="bubblegum"] {
    --bg-color: #fff0f5;
    --text-color: #4a1a3a;
    --accent-color: #e84393;
    --border-color: #f5c6d8;
    --panel-bg: rgba(255, 240, 245, 0.95);
    --modal-bg: #ffffff;
    --muted-text: #a05a80;
  }
  [data-theme="sunset"] {
    --bg-color: #1a0e0e;
    --text-color: #ffe8d6;
    --accent-color: #ff6b35;
    --border-color: #3d1f1a;
    --panel-bg: rgba(40, 18, 15, 0.9);
    --modal-bg: #241210;
    --muted-text: #d09070;
  }
  [data-theme="mint"] {
    --bg-color: #eaf6ef;
    --text-color: #14352a;
    --accent-color: #16845b;
    --border-color: #c4dfcf;
    --panel-bg: rgba(250, 255, 251, 0.94);
    --modal-bg: #ffffff;
    --muted-text: #547464;
  }
  [data-theme="ocean"] {
    --bg-color: #071c24;
    --text-color: #eaf7f7;
    --accent-color: #43d9c2;
    --border-color: #173943;
    --panel-bg: rgba(10, 38, 47, 0.94);
    --modal-bg: #0c2831;
    --muted-text: #92b6bb;
  }
  [data-theme="arcade"] {
    --bg-color: #17112b;
    --text-color: #fbf7ff;
    --accent-color: #ffcd4a;
    --border-color: #3a2d56;
    --panel-bg: rgba(33, 24, 58, 0.94);
    --modal-bg: #21183a;
    --muted-text: #bdb0d8;
  }
  [data-theme="paper"] {
    --bg-color: #f4f1e8;
    --text-color: #1f2925;
    --accent-color: #d34c32;
    --border-color: #d7d1c2;
    --panel-bg: rgba(250, 248, 242, 0.96);
    --modal-bg: #fffdf8;
    --muted-text: #6b706c;
  }

  /* ---- Home action buttons row ---- */
  #home-actions { display: flex; justify-content: center; gap: 0.8rem; flex-wrap: wrap; margin-top: 1.25rem; }

  /* ---- Favorites share modal bits ---- */
  .share-box {
    width: 100%; min-height: 90px;
    background: var(--bg-color); color: var(--text-color);
    border: 1px solid var(--border-color); border-radius: var(--border-radius);
    font-family: monospace; font-size: 0.75rem; padding: 0.6rem;
    outline: none; resize: vertical;
  }
</style>

<script>
  // ============================================================
  // 1) RANDOM GAME BUTTON 🎲
  // ============================================================
  window.pickRandomGame = async function () {
    // Build a pool from every source we can get (cached first, fetched if needed)
    let pool = [...customGames, ...activeGamesList];
    try { pool.push(...await loadGNMCatalog()); } catch (e) {}
    try { pool.push(...await loadUGSCatalog()); } catch (e) {}

    // Scratch stash is tiny but free to add
    pool.push(...ALL_SCRATCH_LIST.map(s => ({
      id: 'scratch_' + s.id, numId: s.id, title: s.name, scratchId: s.id,
      source: 'scratch', srcLabel: 'Scratch',
      cover: 'https://uploads.scratch.mit.edu/get_image/project/' + s.id + '_480x360.png'
    })));

    if (!pool.length) { toast('No games available yet — try again in a moment'); return; }

    const g = pool[Math.floor(Math.random() * pool.length)];
    toast('🎲 Random pick: ' + g.title);
    // Switch to Home so the popup is visible over it
    switchPage('home');
    openGamePopup(g);
  };

  // Insert Random button + suggestions button into the Home hero button row
  (function injectHomeButtons() {
    const row = document.querySelector('#home .hero-actions');
    if (!row) return;
    const rb = document.createElement('button');
    rb.className = 'btn';
    rb.textContent = '🎲 Random Game';
    rb.addEventListener('click', pickRandomGame);
    row.insertBefore(rb, row.firstChild);

    const sb = document.createElement('button');
    sb.className = 'btn btn-secondary';
    sb.textContent = '💡 Suggest a Game';
    sb.addEventListener('click', () => switchPage('suggestions'));
    row.insertBefore(sb, row.firstChild);
  })();

  // ============================================================
  // 2) GAME SUGGESTIONS PAGE (Google Form embed)
  // ============================================================
  // a) Create the page markup dynamically so no body edit is needed
  (function injectSuggestionsPage() {
    const main = document.querySelector('main');
    if (!main) return;
    const page = document.createElement('div');
    page.id = 'suggestions';
    page.className = 'page-content';
    page.innerHTML =
      '<div class="embed-workspace">' +
        '<div class="embed-bar">' +
          '<span style="font-size:0.9rem; font-weight:500;">💡 Suggest a Game</span>' +
          '<div style="display:flex; gap:0.5rem;">' +
            '<button class="btn btn-secondary" onclick="fullscreenEmbed(\'suggestions-iframe\')">Fullscreen</button>' +
            '<button class="btn" onclick="openEmbedInNewTab(\'https://forms.gle/fMQ2ZahgHWvxeWfp7\', \'Suggest a Game\')">Open in New Tab</button>' +
          '</div>' +
        '</div>' +
        '<iframe class="embed-iframe" id="suggestions-iframe" src="https://forms.gle/fMQ2ZahgHWvxeWfp7"></iframe>' +
      '</div>';
    main.appendChild(page);

    // Add "Suggestions" to the nav (top-level, after Chatroom)
    const nav = document.querySelector('nav');
    const b = document.createElement('button');
    b.className = 'nav-link';
    b.setAttribute('data-page', 'suggestions');
    b.textContent = 'Suggestions';
    b.addEventListener('click', () => switchPage('suggestions'));
    nav.appendChild(b);
    // re-register with the existing nav system
    const nl = nav.querySelectorAll('.nav-link');
    nl.forEach(l => {
      if (l.getAttribute('data-page') === 'suggestions' && !l.dataset.switchBound) {
        l.dataset.switchBound = '1';
      }
    });
  })();

  // ============================================================
  // 3) FAVORITES SHARE — export/import via a short clipboard code
  // ============================================================
  // Adds buttons into the Backup & Restore settings group
  (function injectFavShare() {
    const group = document.querySelector('#import-json-input').closest('.setting-group > div');
    if (!group) return;

    const exportBtn = document.createElement('button');
    exportBtn.className = 'btn btn-secondary';
    exportBtn.textContent = ' EXPORT: Copy Favorites Share Code';
    exportBtn.addEventListener('click', () => {
      if (!favoritesList.length) { toast('No favorites to share yet'); return; }
      // Keep it small: only id + title + source needed to re-launch favorites of known stashes
      const slim = favoritesList.map(f => ({ id: f.id, title: f.title, source: f.source, numId: f.numId || null, scratchId: f.scratchId || null, type: f.type || null, system: f.system || null, val: f.val || null, srcLabel: f.srcLabel || 'FAV' }));
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(slim))));
      navigator.clipboard.writeText('TAROFAV1:' + code)
        .then(() => toast('Favorites code copied to clipboard!'))
        .catch(() => {
          // clipboard blocked — show it in a box instead
          openModal('Your Favorites Share Code',
            '<p style="color:var(--muted-text);font-size:0.8rem;">Copy everything below and send it to a friend.</p>' +
            '<textarea class="share-box" readonly onclick="this.select()">TAROFAV1:' + code + '</textarea>');
        });
    });

    const importBtn = document.createElement('button');
    importBtn.className = 'btn btn-secondary';
    importBtn.textContent = 'IMPORT: Paste Favorites Share Code';
    importBtn.addEventListener('click', () => {
      openModal('Import Favorites',
        '<p style="color:var(--muted-text);font-size:0.8rem;">Paste a friends\' TAROFAV1 code below (it starts with TAROFAV1:).</p>' +
        '<textarea class="share-box" id="fav-share-input" placeholder="TAROFAV1:..."></textarea>' +
        '<button class="btn" style="margin-top:0.75rem;width:100%;justify-content:center;" id="fav-share-go">Add to Favorites</button>');
      document.getElementById('fav-share-go').addEventListener('click', () => {
        const raw = document.getElementById('fav-share-input').value.trim();
        if (!raw.startsWith('TAROFAV1:')) { toast('Not a valid favorites code'); return; }
        try {
          const arr = JSON.parse(decodeURIComponent(escape(atob(raw.slice(9)))));
          let added = 0;
          arr.forEach(f => {
            if (!f.id || isFav(f.id)) return;
            favoritesList.push(Object.assign({ cover: null }, f));
            added++;
          });
          localStorage.setItem('taro_favorites', JSON.stringify(favoritesList));
          renderHomepageFavorites();
          closeModal();
          toast('Imported ' + added + ' new favorites!');
        } catch (e) {
          toast('Code was corrupted — check you copied all of it');
        }
      });
    });

    group.appendChild(exportBtn);
    group.appendChild(importBtn);
  })();

  // ============================================================
  // 4) NEW THEMES — add to the theme dropdown
  // ============================================================
  (function injectThemes() {
    const sel = document.getElementById('theme-select');
    if (!sel) return;
    const opts = [
      ['spongebob', '🧽 Spongebob'],
      ['bubblegum', '🍬 Bubblegum'],
      ['sunset', '🌅 Sunset'],
      ['mint', '🌿 Mint'],
      ['ocean', '🌊 Ocean'],
      ['arcade', '🕹️ Arcade'],
      ['paper', '📄 Paper'],
      ['lavender', '💜 Lavender'],
      ['forest', '🌲 Forest'],
      ['cherry', '🍒 Cherry'],
      ['midnight', '🌌 Midnight'],
      ['solar', '☀️ Solar'],
      ['terminal', '🟩 Terminal']
    ];
    opts.forEach(([v, label]) => {
      if (sel.querySelector('option[value="' + v + '"]')) return;
      const o = document.createElement('option');
      o.value = v; o.textContent = label;
      sel.appendChild(o);
    });
    restoreAppearanceSettings();
    // The existing theme handler reacts to any .value via setAttribute,
    // and our [data-theme=...] CSS above does the rest.
  })();

  toast('Taro v2.8 module loaded — 🎲 Random, 💡 Suggestions, favorites sharing & new themes ready!');
</script>
<!-- ================== END v2.8 ADD-ON ================== -->
<style>
  @media (max-width: 700px) {
    header {
      flex-wrap: wrap;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
    }

    .brand { flex: 1; gap: 0.75rem; }

    nav {
      order: 3;
      flex: 1 0 100%;
      flex-wrap: nowrap;
      gap: 1.1rem;
      overflow-x: auto;
      padding: 0.25rem 0 0.4rem;
      scrollbar-width: thin;
    }

    nav > * { flex-shrink: 0; }

    .nav-link,
    .nav-drop-btn,
    .btn { min-height: 44px; }

    main { padding: 1.5rem 1rem; }

    .hero { margin-top: 0; }

    .hero h1 { font-size: calc(2.3rem * var(--ui-scale)); }

    .games-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.75rem;
    }

    .stash-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }

    .stash-card { padding: 1.25rem 0.75rem; }

    .stash-toolbar { align-items: stretch; }

    .stash-toolbar .search-input,
    .stash-toolbar .tag-select { width: 100%; min-width: 0; }

    .section-header {
      align-items: flex-start;
      flex-direction: column;
      gap: 0.2rem;
    }

    .drawer {
      width: min(420px, 100vw);
      max-width: 100vw;
    }

    .drawer.open { transform: translateX(-100vw); }

    .modal {
      width: calc(100% - 1.5rem);
      max-height: 90vh;
      max-height: 90dvh;
    }

    #player {
      height: auto;
      aspect-ratio: 16 / 9;
    }

    .embed-bar { flex-wrap: wrap; gap: 0.75rem; }

    .embed-bar > div { flex-wrap: wrap; }

    .game-popup-backdrop { padding: 0; }

    .game-popup-card {
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      max-width: none;
      border: 0;
      border-radius: 0;
    }

    .popup-player-bar { flex-wrap: wrap; gap: 0.75rem; }

    .popup-player-actions { flex-wrap: wrap; }
  }

  @media (max-width: 420px) {
    .header-clock { font-size: 0.72rem; padding-left: 0.6rem; }

    .games-grid { grid-template-columns: minmax(0, 1fr); }

    .stash-grid { grid-template-columns: minmax(0, 1fr); }

    .stat-badge { flex-wrap: wrap; justify-content: center; }

    #home .hero > div { gap: 0.5rem !important; }

    #home .hero > div .btn { justify-content: center; width: 100%; }
  }

  @media (hover: none), (pointer: coarse) {
    .game-card:hover,
    .stash-card:hover { transform: none; }
  }
</style>
<style>
  :root { --border-radius: 14px; }

  body {
    background-image:
      radial-gradient(ellipse at 12% 0%, rgba(91, 75, 190, 0.15), transparent 36rem),
      radial-gradient(ellipse at 92% 28%, rgba(38, 153, 166, 0.08), transparent 32rem);
    background-attachment: fixed;
  }

  #bg-canvas { opacity: 0.16; }

  header {
    position: sticky;
    top: 0;
    padding: 0.85rem max(1.25rem, calc((100vw - 1320px) / 2));
    background: color-mix(in srgb, var(--bg-color) 82%, transparent);
    border-bottom-color: color-mix(in srgb, var(--border-color) 75%, transparent);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  .brand-title {
    letter-spacing: 0.12em;
    background: linear-gradient(120deg, var(--text-color), var(--accent-color));
    color: transparent;
    background-clip: text;
    -webkit-background-clip: text;
  }

  nav { gap: clamp(0.8rem, 1.5vw, 1.5rem); }

  .nav-link,
  .nav-drop-btn {
    min-height: 42px;
    padding-inline: 0.2rem;
  }

  .nav-link.active::after,
  .nav-drop-btn.active::after {
    bottom: 2px;
    border-radius: 999px;
  }

  main {
    max-width: 1320px;
    padding: clamp(1.5rem, 4vw, 3.5rem) clamp(1rem, 3vw, 2rem);
  }

  .hero {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    padding: clamp(2.5rem, 7vw, 5.5rem) clamp(1.25rem, 5vw, 4.5rem);
    margin: 0 0 3.25rem;
    border: 1px solid color-mix(in srgb, var(--border-color) 72%, transparent);
    border-radius: calc(var(--border-radius) * 1.5);
    background:
      radial-gradient(ellipse at 50% -35%, color-mix(in srgb, var(--accent-color) 20%, transparent), transparent 65%),
      color-mix(in srgb, var(--panel-bg) 88%, transparent);
    box-shadow: 0 24px 80px rgba(0, 0, 0, 0.18);
  }

  .hero::after {
    position: absolute;
    z-index: -1;
    right: -6rem;
    bottom: -12rem;
    width: 24rem;
    height: 24rem;
    border: 1px solid color-mix(in srgb, var(--accent-color) 14%, transparent);
    border-radius: 50%;
    box-shadow: 0 0 0 2.5rem color-mix(in srgb, var(--accent-color) 3%, transparent),
                0 0 0 5rem color-mix(in srgb, var(--accent-color) 2%, transparent);
    content: "";
    pointer-events: none;
  }

  .hero-kicker {
    display: inline-block;
    margin-bottom: 0.9rem;
    color: var(--accent-color);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.2em;
  }

  .hero h1 {
    font-size: clamp(2.6rem, 7vw, 5rem);
    font-weight: 600;
    letter-spacing: -0.065em;
    line-height: 1.03;
  }

  .hero h1 span { color: var(--accent-color); }

  .hero p {
    max-width: 36rem;
    margin-top: 1rem;
    font-size: clamp(0.95rem, 2vw, 1.1rem);
  }

  .hero-actions { position: relative; z-index: 1; }

  .stat-badge {
    gap: 0.45rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--modal-bg) 70%, transparent);
  }

  .home-section { margin: 3rem 0; }

  .section-header {
    align-items: center;
    border-bottom: 0;
    padding-bottom: 0;
    gap: 1rem;
  }

  .section-header h2 {
    font-weight: 600;
    letter-spacing: -0.025em;
  }

  .section-sub { text-align: right; }

  .games-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 205px), 1fr));
    gap: 1rem;
  }

  .game-card,
  .stash-card {
    border-color: color-mix(in srgb, var(--border-color) 82%, transparent);
    border-radius: calc(var(--border-radius) + 2px);
    background: color-mix(in srgb, var(--modal-bg) 90%, transparent);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
  }

  .game-card:hover,
  .game-card:focus-visible,
  .stash-card:hover,
  .stash-card:focus-visible {
    border-color: color-mix(in srgb, var(--accent-color) 70%, var(--border-color));
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
    outline: none;
    transform: translateY(-3px);
  }

  .game-card:focus-visible,
  .stash-card:focus-visible,
  button:focus-visible,
  a:focus-visible,
  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible {
    outline: 2px solid var(--accent-color);
    outline-offset: 3px;
  }

  .game-thumb {
    height: auto;
    aspect-ratio: 16 / 10;
    background:
      radial-gradient(ellipse at 50% 110%, color-mix(in srgb, var(--accent-color) 14%, transparent), transparent 70%),
      color-mix(in srgb, var(--bg-color) 82%, var(--modal-bg));
  }

  .game-thumb img { transition: transform 260ms ease; }
  .game-card:hover .game-thumb img { transform: scale(1.04); }
  .game-info { gap: 0.4rem; padding: 0.95rem; }
  .game-title { font-weight: 600; }

  .fav-btn {
    width: 36px;
    height: 36px;
    font-size: 1rem;
  }

  .stash-grid { gap: 1rem; }

  .stash-card {
    min-height: 205px;
    padding: 1.75rem;
    background:
      radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--accent-color) 8%, transparent), transparent 75%),
      color-mix(in srgb, var(--modal-bg) 90%, transparent);
  }

  .stash-icon { font-size: 2.8rem; }

  .btn {
    min-height: 42px;
    border-radius: 999px;
    font-weight: 600;
    transition: transform 160ms ease, background-color 160ms ease, color 160ms ease, box-shadow 160ms ease;
  }

  .btn:not(.btn-secondary) {
    background: var(--accent-color);
    color: var(--bg-color);
  }

  .btn:not(.btn-secondary):hover {
    background: color-mix(in srgb, var(--accent-color) 82%, white);
    box-shadow: 0 6px 22px color-mix(in srgb, var(--accent-color) 20%, transparent);
    transform: translateY(-1px);
  }

  .btn-secondary {
    background: color-mix(in srgb, var(--modal-bg) 72%, transparent);
  }

  .search-input,
  .tag-select,
  .custom-form input,
  .custom-form textarea,
  .custom-form select,
  select {
    border-radius: calc(var(--border-radius) - 2px);
  }

  .search-input:focus,
  .tag-select:focus,
  .custom-form input:focus,
  .custom-form textarea:focus,
  .custom-form select:focus {
    border-color: var(--accent-color);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-color) 15%, transparent);
  }

  .embed-workspace,
  .yt-card,
  .drawer,
  .modal,
  .game-popup-card {
    border-color: color-mix(in srgb, var(--border-color) 82%, transparent);
    border-radius: calc(var(--border-radius) + 2px);
    box-shadow: 0 20px 65px rgba(0, 0, 0, 0.24);
  }

  .embed-bar {
    padding: 0.9rem 1rem;
    background: color-mix(in srgb, var(--modal-bg) 92%, transparent);
  }

  .dropdown-menu {
    border-radius: calc(var(--border-radius) - 2px);
    background: color-mix(in srgb, var(--modal-bg) 94%, transparent);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  #tsts { right: max(1rem, env(safe-area-inset-right)); bottom: max(1rem, env(safe-area-inset-bottom)); }

  @media (max-width: 700px) {
    header {
      padding: 0.65rem 1rem;
      gap: 0.25rem 0.75rem;
    }

    nav { gap: 1rem; }

    .hero {
      padding: 2.75rem 1.25rem;
      margin-bottom: 2.5rem;
    }

    .hero-actions { gap: 0.65rem !important; }
    .hero-actions .btn { justify-content: center; }
  }

  @media (max-width: 420px) {
    .games-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .section-header { gap: 0.35rem; }
    .section-sub { text-align: left; }
    .game-info { padding: 0.75rem; }
  }

  @media (max-width: 340px) {
    .games-grid { grid-template-columns: minmax(0, 1fr); }
  }

  @media (hover: none), (pointer: coarse) {
    .game-card:hover,
    .stash-card:hover { transform: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* Quiet charcoal surfaces with a restrained violet accent. */
  :root {
    --bg-color: #111014;
    --text-color: #edecf0;
    --accent-color: #b3a4f5;
    --border-color: #29272f;
    --panel-bg: #17161b;
    --modal-bg: #1b1a20;
    --muted-text: #a09da8;
    --glass-edge: #34313b;
    --glass-highlight: transparent;
    --clay-shadow: none;
  }

  html,
  html[data-theme="dark"],
  html[data-theme="oled"],
  html[data-theme="high-contrast"] {
    color-scheme: dark;
    --bg-color: #111014;
    --text-color: #edecf0;
    --accent-color: #b3a4f5;
    --border-color: #29272f;
    --panel-bg: #17161b;
    --modal-bg: #1b1a20;
    --muted-text: #a09da8;
    --glass-edge: #34313b;
    --glass-highlight: transparent;
    --clay-shadow: none;
  }

  html[data-theme="light"] {
    color-scheme: light;
    --bg-color: #f5f4f7;
    --text-color: #222027;
    --accent-color: #6554a3;
    --border-color: #e2dfe8;
    --panel-bg: #ffffff;
    --modal-bg: #ffffff;
    --muted-text: #77737f;
    --glass-edge: #dedbe5;
  }

  html[data-theme="high-contrast"] {
    --accent-color: #d2c8ff;
    --border-color: #77737f;
    --muted-text: #d0cdd5;
  }

  body {
    background:
      radial-gradient(ellipse at 78% 4%, rgba(145, 126, 207, 0.075), transparent 38rem),
      radial-gradient(ellipse at 36% 65%, rgba(255, 255, 255, 0.018), transparent 52rem),
      var(--bg-color) !important;
    color: var(--text-color);
  }

  html[data-theme="light"] body {
    background:
      radial-gradient(ellipse at 78% 4%, rgba(112, 91, 175, 0.075), transparent 38rem),
      var(--bg-color) !important;
  }

  #custom-bg-layer { filter: grayscale(0.35); opacity: 0.1; }

  header {
    border-right-color: var(--border-color);
    background: color-mix(in srgb, var(--bg-color) 95%, transparent);
  }

  .brand-title { letter-spacing: -0.075em; }

  .nav-link,
  .nav-drop-btn { color: #9996a1; }

  .nav-link:hover,
  .nav-drop-btn:hover,
  .nav-link.active,
  .nav-drop-btn.active {
    border-color: transparent;
    background: #1c1a21;
    color: #f0edf5;
  }

  .nav-link.active,
  .nav-drop-btn.active { box-shadow: inset 2px 0 #a995ee; }

  .dropdown-menu {
    border-color: var(--border-color);
    background: #1b1a20;
    box-shadow: 0 18px 44px rgba(0, 0, 0, 0.34);
  }

  .dropdown-item { color: #dedbe4; }
  .dropdown-item:hover { background: #25232b; }

  .cog-btn {
    border-color: var(--border-color);
    background: #1a191f;
    color: #d7d3df;
  }

  .cog-btn:hover {
    border-color: #5b536b;
    background: #24212d;
    color: #d0c2ff;
  }

  main {
    width: min(1260px, calc(100vw - 232px));
    padding-top: clamp(4.25rem, 8vh, 6.5rem);
    padding-right: clamp(2rem, 6vw, 5.5rem);
    padding-left: clamp(2rem, 6vw, 5.5rem);
  }

  #home .hero {
    min-height: 370px;
    align-items: flex-start;
    padding: clamp(2.6rem, 6vw, 4.5rem);
    overflow: hidden;
    border-color: #312d3b;
    border-radius: 18px;
    background:
      radial-gradient(ellipse at 88% 15%, rgba(158, 137, 226, 0.15), transparent 35%),
      radial-gradient(ellipse at 60% 115%, rgba(109, 91, 151, 0.13), transparent 48%),
      linear-gradient(135deg, #19171e 0%, #151419 62%, #19171e 100%);
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.18), inset 0 1px rgba(255, 255, 255, 0.035);
    text-align: left;
  }

  html[data-theme="light"] #home .hero {
    border-color: #e0dce8;
    background:
      radial-gradient(ellipse at 90% 12%, rgba(148, 129, 207, 0.13), transparent 36%),
      linear-gradient(135deg, #ffffff, #f0edf5);
    box-shadow: 0 20px 55px rgba(49, 38, 76, 0.07);
  }

  #home .hero-kicker {
    margin-bottom: 1rem;
    color: #b6a7e8;
    font-size: 0.68rem;
    letter-spacing: 0.14em;
  }

  html[data-theme="light"] #home .hero-kicker { color: #6554a3; }

  #home .hero h1 {
    max-width: 780px;
    margin-top: 0.2rem;
    color: #f4f2f7;
    font-size: clamp(3rem, 6vw, 5.4rem);
    letter-spacing: -0.085em;
    line-height: 1;
  }

  html[data-theme="light"] #home .hero h1,
  html[data-theme="light"] #home .hero h1 span { color: #222027; }

  #home .hero h1 span {
    color: #c1b2f8;
    -webkit-text-fill-color: #c1b2f8;
  }

  html[data-theme="light"] #home .hero h1 span { -webkit-text-fill-color: #6554a3; }

  #home .hero .hero-lead {
    max-width: 34rem;
    margin: 1.2rem 0 0;
    color: #aaa6b2;
    font-size: 0.98rem;
    line-height: 1.7;
    text-wrap: pretty;
  }

  html[data-theme="light"] #home .hero .hero-lead { color: #6d6975; }

  #home .stat-badge {
    margin: 1.1rem 0 0;
    border-color: #393541;
    background: rgba(17, 16, 20, 0.4);
    color: #c2beca;
  }

  #home .stat-badge-num { color: #d0c3fa; }
  html[data-theme="light"] #home .stat-badge { border-color: #dedbe5; background: rgba(255, 255, 255, 0.55); color: #514d59; }
  html[data-theme="light"] #home .stat-badge-num { color: #6554a3; }

  #home .hero-actions { justify-content: flex-start !important; }

  .btn {
    border-color: #38353f;
    border-radius: 8px;
    font-weight: 500;
  }

  .btn:not(.btn-secondary),
  .btn:not(.btn-secondary):hover {
    border-color: #c0b2ef;
    background: #b6a6e8;
    color: #18151f;
  }

  .btn:not(.btn-secondary):hover {
    border-color: #d0c5f4;
    background: #c2b5ed;
  }

  .btn-secondary {
    border-color: #393640;
    background: #1a191f;
    color: #d1ced7;
  }

  .btn-secondary:hover {
    border-color: #5b536b;
    background: #24212b;
    color: #eeeaf7;
  }

  #home .hero .btn:not(.btn-secondary) {
    border-color: #c0b2ef;
    background: #b6a6e8;
    color: #18151f;
  }

  #home .hero .btn-secondary {
    border-color: #45404e;
    background: rgba(22, 20, 27, 0.55);
    color: #e2dfe8;
  }

  #home .hero .btn-secondary:hover { border-color: #81739e; background: rgba(44, 39, 54, 0.8); }
  html[data-theme="light"] #home .hero .btn-secondary { border-color: #d6d0e1; background: rgba(255,255,255,.55); color: #37323f; }
  html[data-theme="light"] #home .hero .btn:not(.btn-secondary) { color: #18151f; }

  .home-section { margin-block: clamp(3.4rem, 7vh, 5.2rem); }

  .section-header {
    margin-bottom: 1rem;
    padding-bottom: 0.8rem;
    border-bottom-color: #2a2830;
  }

  html[data-theme="light"] .section-header { border-bottom-color: #e1dee6; }
  .section-header h2 { font-size: 1.22rem; font-weight: 500; letter-spacing: -0.04em; }
  .section-sub { color: #8e8a96; }

  .games-grid { gap: 0.8rem; }

  .game-card,
  .stash-card {
    border-color: #2b2931;
    border-radius: 11px;
    background: #17161b;
    transition: transform 180ms ease, border-color 180ms ease, background-color 180ms ease;
  }

  html[data-theme="light"] .game-card,
  html[data-theme="light"] .stash-card { border-color: #e2dfe8; background: #ffffff; }

  .game-card:hover,
  .game-card:focus-visible,
  .stash-card:hover,
  .stash-card:focus-visible {
    border-color: #5d536f;
    background: #1c1a21;
    transform: translateY(-2px);
  }

  html[data-theme="light"] .game-card:hover,
  html[data-theme="light"] .stash-card:hover { border-color: #b9afd0; background: #fbfaff; }

  .game-thumb {
    background:
      linear-gradient(180deg, rgba(255, 255, 255, 0.015), rgba(0, 0, 0, 0.1)),
      #201e24;
  }

  .game-thumb img,
  .yt-card img,
  .dropdown-item,
  #home .stat-badge,
  .stash-icon,
  .game-splash-icon { filter: none; }

  .game-info { padding: 0.8rem 0.85rem 0.9rem; }
  .game-title { color: #e7e4ec; font-weight: 500; }
  html[data-theme="light"] .game-title { color: #28252e; }
  .game-source-badge { border-color: #393641; background: #211f26; color: #b8b3c0; }
  html[data-theme="light"] .game-source-badge { border-color: #e4e0ea; background: #f5f3f8; color: #655f6e; }
  .game-popularity { color: #b7a8e9; }
  html[data-theme="light"] .game-popularity { color: #6554a3; }

  .fav-btn { border-radius: 8px; }
  .stash-card { align-items: flex-start; text-align: left; }
  .stash-icon { font-size: 2rem; }
  .stash-title { font-weight: 500; }

  .search-input,
  .tag-select,
  .custom-form input,
  .custom-form textarea,
  .custom-form select,
  select,
  input[type="text"],
  input[type="search"],
  input[type="url"],
  input[type="number"],
  textarea {
    border-color: #34313b;
    border-radius: 8px;
    background-color: #17161b;
    color: #edecf0;
  }

  html[data-theme="light"] .search-input,
  html[data-theme="light"] .tag-select,
  html[data-theme="light"] .custom-form input,
  html[data-theme="light"] .custom-form textarea,
  html[data-theme="light"] .custom-form select,
  html[data-theme="light"] select,
  html[data-theme="light"] input[type="text"],
  html[data-theme="light"] input[type="search"],
  html[data-theme="light"] input[type="url"],
  html[data-theme="light"] input[type="number"],
  html[data-theme="light"] textarea {
    border-color: #dedbe5;
    background-color: #ffffff;
    color: #222027;
  }

  .embed-workspace,
  .yt-card,
  .modal,
  .game-popup-card {
    border-color: #34313b;
    border-radius: 12px;
    background: #17161b;
  }

  .drawer {
    border-color: #37333f;
    border-radius: 15px;
    background: #17161b;
  }

  .drawer-header,
  .embed-bar,
  .popup-player-bar { border-color: #302d36; background: #19181e; }
  .setting-group { border-color: #302d36; border-radius: 10px; background: #1c1a21; }
  .settings-jump-nav { border-color: #302d36; border-radius: 9px; background: #131217; }
  .settings-jump-btn { border-color: #34313b; border-radius: 7px; background: #1b1a20; }
  .settings-jump-btn:hover,
  .settings-jump-btn.is-active { border-color: #615775; background: #292531; }
  .drawer-eyebrow { color: #b7a8e9; }
  html[data-theme="light"] .drawer-eyebrow { color: #6554a3; }

  .slider { border-color: #4a4652; background: #302d36; }
  .slider:before { background: #dedbe5; }
  input:checked + .slider { border-color: #b6a6e8; background: #b6a6e8; }
  input:checked + .slider:before { background: #211d2a; }

  .result-item:hover { border-color: #34313b; background: #1e1c23; }
  .pwa-status { border-color: #35313d; background: #1a191f; }
  .tst { border-color: #383440; background: #1c1a21; }

  @media (max-width: 760px) {
    main { padding-top: 8.2rem; }
    #home .hero { align-items: flex-start; min-height: 350px; padding: 3rem 1.5rem; }
    #home .hero h1 { font-size: clamp(2.8rem, 11vw, 4.5rem); }
    #home .hero-actions { justify-content: flex-start !important; }
    .section-header { align-items: flex-start; flex-direction: column; }
  }

  @media (max-width: 480px) {
    main { padding-top: 7.5rem; }
    #home .hero { min-height: 320px; padding: 2.4rem 1rem; }
    #home .hero h1 { font-size: clamp(2.55rem, 12vw, 3.7rem); }
    #home .hero-actions .btn { font-size: 0.7rem; padding-inline: 0.7rem; }
  }
</style>
<style>
  body {
    background-image: radial-gradient(ellipse at 88% 5%, color-mix(in srgb, var(--accent-color) 7%, transparent), transparent 34rem);
    background-attachment: fixed;
  }

  header {
    position: fixed;
    inset: 0 auto 0 0;
    width: 248px;
    height: 100vh;
    height: 100dvh;
    padding: 1.4rem 1rem;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 2rem;
    border: 0;
    border-right: 1px solid var(--border-color);
    background: color-mix(in srgb, var(--bg-color) 94%, transparent);
  }

  .brand { gap: 0.75rem; }

  nav {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: stretch;
    flex-wrap: nowrap;
    gap: 0.2rem;
    overflow-y: auto;
    overflow-x: visible;
  }

  .nav-link,
  .nav-drop-btn {
    width: 100%;
    min-height: 42px;
    padding: 0.6rem 0.8rem;
    text-align: left;
    border-radius: 6px;
  }

  .nav-link:hover,
  .nav-drop-btn:hover,
  .nav-link.active,
  .nav-drop-btn.active {
    background: color-mix(in srgb, var(--accent-color) 9%, transparent);
  }

  .nav-link.active::after,
  .nav-drop-btn.active::after {
    top: 50%;
    bottom: auto;
    left: 0;
    width: 3px;
    height: 22px;
    border-radius: 0 3px 3px 0;
    transform: translateY(-50%);
  }

  .nav-dropdown { display: block; width: 100%; }
  .nav-drop-btn { justify-content: space-between; }

  .dropdown-menu {
    top: 0;
    left: calc(100% + 10px);
    transform: translateY(-6px);
  }

  .nav-dropdown.open .dropdown-menu { transform: translateY(0); }
  .cog-btn { align-self: flex-start; margin-top: auto; }

  main {
    width: calc(100% - 248px);
    max-width: 1450px;
    margin: 0 0 0 248px;
  }

  #home .hero {
    padding: 1.25rem 0 2.2rem;
    text-align: left;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
  }

  #home .hero::after { display: none; }
  #home .hero p { margin-left: 0; }
  #home .hero-actions { justify-content: flex-start !important; }

  .section-header {
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 0.65rem;
  }

  .game-card,
  .stash-card,
  .btn,
  .embed-workspace,
  .yt-card,
  .drawer,
  .modal,
  .game-popup-card { border-radius: 8px; }

  .game-player-stage { position: relative; flex: 1; min-height: 0; }
  .game-player-stage .game-iframe { display: block; }

  .game-splash {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: none;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    padding: 2rem;
    color: #f3f4ed;
    text-align: center;
    background: radial-gradient(ellipse at 50% 25%, rgba(164, 207, 97, 0.2), transparent 55%), #11150f;
  }

  .game-splash.active { display: flex; }
  .game-splash-mark {
    display: grid;
    width: 64px;
    aspect-ratio: 1;
    place-items: center;
    margin-bottom: 0.4rem;
    border: 1px solid rgba(197, 240, 111, 0.6);
    border-radius: 18px;
    color: #c5f06f;
    font-size: 2rem;
    font-weight: 700;
  }

  .game-splash-brand { color: #c5f06f; font-size: 0.75rem; font-weight: 700; }
  .game-splash h2 { max-width: 90%; font-size: 1.4rem; font-weight: 500; overflow-wrap: anywhere; }
  .game-splash > p:last-of-type { color: #a9b19f; font-size: 0.88rem; }
  .game-splash .btn { margin-top: 0.75rem; }

  .first-run-backdrop {
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: grid;
    place-items: center;
    padding: 1rem;
    background: rgba(8, 10, 8, 0.78);
    backdrop-filter: blur(8px);
  }

  .first-run-panel {
    width: min(100%, 440px);
    padding: 1.6rem;
    border: 1px solid var(--border-color);
    border-radius: 10px;
    background: var(--modal-bg);
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.4);
  }

  .first-run-panel h2 { margin-bottom: 0.35rem; font-size: 1.35rem; font-weight: 600; }
  .first-run-intro { margin-bottom: 1.4rem; color: var(--muted-text); font-size: 0.88rem; }
  .first-run-field { display: grid; gap: 0.45rem; margin: 1rem 0; font-size: 0.88rem; }
  .first-run-field input[type="file"],
  .first-run-field select { width: 100%; min-width: 0; }
  .first-run-check { display: flex; align-items: center; gap: 0.55rem; }
  .first-run-actions { display: flex; justify-content: space-between; gap: 0.75rem; margin-top: 1.5rem; }

  @media (max-width: 760px) {
    header {
      position: sticky;
      inset: 0 auto auto;
      width: 100%;
      height: auto;
      padding: 0.65rem 1rem;
      flex-direction: row;
      align-items: center;
      gap: 0.25rem 0.75rem;
      border: 0;
      border-bottom: 1px solid var(--border-color);
    }

    .brand { flex: 1; }

    nav {
      order: 3;
      flex: 1 0 100%;
      flex-direction: row;
      gap: 0.65rem;
      overflow-x: auto;
      overflow-y: visible;
      padding: 0.2rem 0 0.35rem;
    }

    nav > * { flex-shrink: 0; }
    .nav-link, .nav-drop-btn { width: auto; }
    .nav-dropdown { display: inline-block; width: auto; }
    .dropdown-menu { top: calc(100% + 4px); left: 0; }
    main { width: 100%; margin: 0; }
    #home .hero { padding: 1rem 0 1.75rem; }
    .game-popup-card { border-radius: 0; }
  }

  @media (max-width: 420px) {
    .first-run-panel { padding: 1.2rem; }
    .first-run-actions { flex-direction: column-reverse; }
    .first-run-actions .btn { justify-content: center; }
  }
</style>
<script>
  (function () {
    const browserServers = [
      [5, 'https://s3.amazonaws.com/rookstudy/index.svg', 'Rook'],
      [6, 'https://rookstudy.s3.amazonaws.com/index.svg', 'Rook 2'],
      [9, 'https://gs84jaz9xo.z19.web.core.windows.net/index.svg', 'tung tung'],
      [11, 'https://h5x2sjtgq7.z16.web.core.windows.net/index.svg', 'tung tung 3'],
      [20, 'https://juniperdesk.s3.amazonaws.com/index.html'],
      [21, 'https://s3.amazonaws.com/juniperdesk/index.html'],
      [23, 'https://s3.amazonaws.com/aspenstudy/index.html']
    ];

    function initializeTaroExperience() {
      const serverSelect = document.getElementById('browser-server-select');
      browserServers.forEach(([number, url, label]) => {
        const parsed = new URL(url);
        const option = document.createElement('option');
        option.value = url;
        option.textContent = label || 'Server ' + number + ' · ' + parsed.host + parsed.pathname.replace(/\/$/, '');
        serverSelect.appendChild(option);
      });

      if (localStorage.getItem('taro_setup_complete') === '1') return;
      const backdrop = document.createElement('div');
      backdrop.className = 'first-run-backdrop';
      backdrop.innerHTML =
        '<section class="first-run-panel" role="dialog" aria-modal="true" aria-labelledby="first-run-title">' +
          '<h2 id="first-run-title">Make Taro yours</h2>' +
          '<p class="first-run-intro">A couple of quick choices. You can change them any time in Settings.</p>' +
          '<label class="first-run-field">Choose an accent' +
            '<select id="first-run-accent">' +
              '<option value="default">Monochrome</option>' +
              '<option value="neon-green">Neon green</option>' +
              '<option value="cyan-blue">Cyan blue</option>' +
              '<option value="coral-pink">Coral pink</option>' +
              '<option value="purple-glow">Purple</option>' +
            '</select>' +
          '</label>' +
          '<div class="first-run-field">' +
            '<label class="first-run-check"><input id="first-run-background-enabled" type="checkbox"> Use an image background</label>' +
            '<input id="first-run-background-file" type="file" accept="image/*" aria-label="Choose a background image" disabled>' +
          '</div>' +
          '<div class="first-run-actions">' +
            '<button class="btn btn-secondary" id="first-run-skip" type="button">Skip setup</button>' +
            '<button class="btn" id="first-run-save" type="button">Save choices</button>' +
          '</div>' +
        '</section>';
      document.body.appendChild(backdrop);

      const backgroundEnabled = document.getElementById('first-run-background-enabled');
      const backgroundFile = document.getElementById('first-run-background-file');
      backgroundEnabled.addEventListener('change', () => { backgroundFile.disabled = !backgroundEnabled.checked; });

      function finishSetup(applyChoices) {
        if (applyChoices) {
          const accent = document.getElementById('first-run-accent').value;
          const accentSelect = document.getElementById('accent-select');
          accentSelect.value = accent;
          if (accent === 'default') document.documentElement.removeAttribute('data-accent');
          else document.documentElement.setAttribute('data-accent', accent);
          localStorage.setItem('taro_accent', accent);

          const file = backgroundEnabled.checked && backgroundFile.files[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = event => {
              try {
                localStorage.setItem('taro_bg_url', event.target.result);
                localStorage.setItem('taro_bg_opacity', '0.5');
                document.getElementById('bg-url-input').value = '';
                document.getElementById('bg-opacity-slider').value = '0.5';
                applyWallpaper(event.target.result, '0.5');
              } catch (error) {
                toast('Image could not be saved. Try a smaller file in Settings.');
              }
            };
            reader.readAsDataURL(file);
          }
        }
        localStorage.setItem('taro_setup_complete', '1');
        backdrop.remove();
      }

      document.getElementById('first-run-skip').addEventListener('click', () => finishSetup(false));
      document.getElementById('first-run-save').addEventListener('click', () => finishSetup(true));
      backgroundFile.disabled = true;
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initializeTaroExperience, { once: true });
    } else {
      initializeTaroExperience();
    }
  })();
</script>
<style>
  header {
    background: color-mix(in srgb, var(--bg-color) 76%, transparent);
    border-right-color: color-mix(in srgb, var(--accent-color) 18%, var(--border-color));
    backdrop-filter: blur(22px) saturate(155%);
    -webkit-backdrop-filter: blur(22px) saturate(155%);
    box-shadow: 8px 0 36px rgba(0, 0, 0, 0.16), inset -1px 0 rgba(255, 255, 255, 0.08);
  }

  .game-card,
  .stash-card,
  .embed-workspace,
  .yt-card,
  .dropdown-menu,
  .first-run-panel {
    isolation: isolate;
    background-color: color-mix(in srgb, var(--modal-bg) 76%, transparent);
    border-color: color-mix(in srgb, var(--accent-color) 20%, var(--border-color));
    box-shadow: 0 14px 38px rgba(0, 0, 0, 0.2),
                inset 0 1px rgba(255, 255, 255, 0.2),
                inset 0 -1px rgba(255, 255, 255, 0.04);
    backdrop-filter: blur(18px) saturate(150%);
    -webkit-backdrop-filter: blur(18px) saturate(150%);
  }

  .game-card,
  .stash-card {
    transform-style: preserve-3d;
    transition: transform 220ms ease, border-color 220ms ease, box-shadow 220ms ease, background-color 220ms ease;
  }

  .game-card::before,
  .stash-card::before {
    position: absolute;
    inset: 0;
    z-index: 1;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: inherit;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.16), transparent 34%, transparent 72%, color-mix(in srgb, var(--accent-color) 12%, transparent));
    content: "";
    opacity: 0.5;
    pointer-events: none;
    transition: opacity 220ms ease;
  }

  .game-thumb,
  .game-info,
  .stash-card > * { position: relative; z-index: 2; }

  .game-card:hover,
  .game-card:focus-visible {
    transform: perspective(900px) translateY(-4px) rotateX(1.2deg);
    border-color: color-mix(in srgb, var(--accent-color) 65%, white);
    box-shadow: 0 24px 46px rgba(0, 0, 0, 0.28),
                0 0 26px color-mix(in srgb, var(--accent-color) 13%, transparent),
                inset 0 1px rgba(255, 255, 255, 0.26);
  }

  .stash-card:hover,
  .stash-card:focus-visible {
    transform: perspective(900px) translateY(-4px) rotateX(1deg);
    box-shadow: 0 24px 46px rgba(0, 0, 0, 0.24),
                0 0 26px color-mix(in srgb, var(--accent-color) 13%, transparent),
                inset 0 1px rgba(255, 255, 255, 0.26);
  }

  .game-card:hover::before,
  .stash-card:hover::before,
  .game-card:focus-visible::before,
  .stash-card:focus-visible::before { opacity: 0.9; }

  .embed-workspace,
  .yt-card,
  .first-run-panel {
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.25), inset 0 1px rgba(255, 255, 255, 0.18);
  }

  .dropdown-menu { background-color: color-mix(in srgb, var(--modal-bg) 86%, transparent); }

  body {
    background-image:
      radial-gradient(ellipse at 12% 8%, color-mix(in srgb, var(--accent-color) 7%, transparent), transparent 36rem),
      radial-gradient(ellipse at 86% 72%, rgba(64, 92, 153, 0.08), transparent 40rem);
    background-attachment: fixed;
  }

  .hero {
    border-color: color-mix(in srgb, var(--accent-color) 24%, var(--border-color));
    background:
      radial-gradient(ellipse at 15% 0%, color-mix(in srgb, var(--accent-color) 14%, transparent), transparent 48%),
      linear-gradient(135deg, color-mix(in srgb, var(--modal-bg) 94%, transparent), color-mix(in srgb, var(--panel-bg) 76%, transparent));
    box-shadow: 0 28px 90px rgba(0, 0, 0, 0.24), inset 0 1px rgba(255, 255, 255, 0.12);
  }

  .hero-kicker {
    padding: 0.4rem 0.75rem;
    border: 1px solid color-mix(in srgb, var(--accent-color) 28%, transparent);
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent-color) 7%, transparent);
    letter-spacing: 0.14em;
  }

  .hero h1 span {
    background: linear-gradient(105deg, var(--accent-color), color-mix(in srgb, var(--accent-color) 55%, #9aaeff));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .home-section,
  #stash-select-view {
    animation: taro-section-in 420ms ease both;
  }

  .section-header h2,
  #stash-select-view h2 {
    font-size: clamp(1.25rem, 2vw, 1.65rem);
    letter-spacing: -0.04em;
  }

  .stash-toolbar {
    justify-content: flex-start;
    padding: 1rem;
    border: 1px solid color-mix(in srgb, var(--accent-color) 16%, var(--border-color));
    border-radius: calc(var(--border-radius) + 5px);
    background: color-mix(in srgb, var(--panel-bg) 88%, transparent);
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.12), inset 0 1px rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(18px);
  }

  .stash-toolbar .search-input {
    flex: 1 1 240px;
  }

  .stash-toolbar .tag-select {
    flex: 0 1 auto;
    min-width: 145px;
    max-width: 210px;
  }

  .search-input,
  .tag-select,
  .custom-form input,
  .custom-form textarea,
  .custom-form select {
    border-radius: 11px;
    transition: border-color 160ms ease, box-shadow 160ms ease, background-color 160ms ease;
  }

  .search-input:focus,
  .tag-select:focus,
  .custom-form input:focus,
  .custom-form textarea:focus,
  .custom-form select:focus {
    border-color: color-mix(in srgb, var(--accent-color) 65%, var(--border-color));
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-color) 12%, transparent);
  }

  .catalog-result-count {
    min-height: 1.4rem;
    margin: -0.9rem 0 1rem;
    color: var(--muted-text);
    font-size: 0.78rem;
  }

  .collection-game-btn {
    position: absolute;
    z-index: 3;
    top: 8px;
    left: 8px;
    display: grid;
    width: 32px;
    height: 32px;
    place-items: center;
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.7);
    color: #fff;
    cursor: pointer;
    font-size: 1.1rem;
    backdrop-filter: blur(6px);
  }

  .collection-game-btn:hover {
    border-color: var(--accent-color);
    color: var(--accent-color);
  }

  .game-card {
    overflow: hidden;
    background: linear-gradient(155deg, color-mix(in srgb, var(--modal-bg) 95%, transparent), color-mix(in srgb, var(--panel-bg) 82%, transparent));
  }

  .game-source-badge {
    width: fit-content;
    padding: 0.2rem 0.55rem;
    border: 1px solid color-mix(in srgb, var(--accent-color) 20%, transparent);
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent-color) 6%, transparent);
  }

  .game-title {
    line-height: 1.35;
  }

  .btn {
    box-shadow: inset 0 1px rgba(255, 255, 255, 0.16);
  }

  .btn:not(.btn-secondary):hover {
    box-shadow: 0 8px 24px color-mix(in srgb, var(--accent-color) 22%, transparent), inset 0 1px rgba(255, 255, 255, 0.2);
  }

  .pwa-status {
    position: relative;
    z-index: 2;
    margin: 1rem auto 0;
    color: var(--muted-text);
    font-size: 0.8rem;
  }

  .pwa-status[hidden] { display: none; }
  #pwa-install-btn[hidden] { display: none; }

  @keyframes taro-section-in {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 760px) {
    .stash-toolbar .search-input,
    .stash-toolbar .tag-select {
      flex: 1 1 100%;
      max-width: none;
    }

    .catalog-result-count { margin-top: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .home-section,
    #stash-select-view { animation: none; }
  }

  @media (hover: none), (pointer: coarse) {
    .game-card:hover,
    .stash-card:hover { transform: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .game-card,
    .stash-card,
    .game-card::before,
    .stash-card::before { transition: none; }
  }

  header {
    inset: 14px auto 14px 14px;
    width: 236px;
    height: auto;
    padding: 1.25rem 0.9rem;
    gap: 1.5rem;
    border: 1px solid color-mix(in srgb, var(--accent-color) 15%, var(--border-color));
    border-radius: 26px;
    background:
      linear-gradient(155deg, color-mix(in srgb, var(--panel-bg) 91%, transparent), color-mix(in srgb, var(--bg-color) 94%, transparent));
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.22), inset 0 1px rgba(255, 255, 255, 0.09);
  }

  .brand {
    justify-content: center;
    flex-wrap: wrap;
    padding: 0.5rem 0.25rem 0.9rem;
    border-bottom: 1px solid color-mix(in srgb, var(--border-color) 75%, transparent);
  }

  .header-clock {
    border-left: 0;
    padding-left: 0;
    font-size: 0.75rem;
  }

  nav {
    justify-content: center;
    gap: 0.35rem;
    padding: 0.25rem;
    scrollbar-width: thin;
  }

  .nav-link,
  .nav-drop-btn {
    justify-content: center;
    min-height: 44px;
    padding: 0.65rem 0.85rem;
    border: 1px solid transparent;
    border-radius: 14px;
    text-align: center;
    transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease;
  }

  .nav-drop-btn { position: relative; }
  .nav-drop-arrow { position: absolute; right: 0.8rem; }

  .nav-link:hover,
  .nav-drop-btn:hover,
  .nav-link.active,
  .nav-drop-btn.active {
    border-color: color-mix(in srgb, var(--accent-color) 13%, transparent);
    background: color-mix(in srgb, var(--accent-color) 8%, var(--modal-bg));
  }

  .nav-link.active::after,
  .nav-drop-btn.active::after {
    top: 50%;
    bottom: auto;
    left: 0;
    width: 3px;
    height: 20px;
    border-radius: 0 4px 4px 0;
    transform: translateY(-50%);
  }

  .nav-dropdown { display: block; width: 100%; }
  .nav-dropdown.open { z-index: 60; }

  .dropdown-menu {
    top: 50%;
    left: calc(100% + 0.65rem);
    border-radius: 16px;
    transform: translateY(calc(-50% + 6px));
  }

  .nav-dropdown.open .dropdown-menu { transform: translateY(-50%); }

  .cog-btn {
    position: fixed;
    z-index: 110;
    top: 16px;
    right: 22px;
    bottom: auto;
    left: auto;
    width: 48px;
    height: 48px;
    border: 1px solid color-mix(in srgb, var(--accent-color) 18%, var(--border-color));
    border-radius: 17px;
    background: color-mix(in srgb, var(--panel-bg) 90%, transparent);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2), inset 0 1px rgba(255, 255, 255, 0.11);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  .cog-btn:hover {
    border-color: color-mix(in srgb, var(--accent-color) 44%, var(--border-color));
    background: color-mix(in srgb, var(--accent-color) 9%, var(--modal-bg));
  }

  main {
    width: min(1450px, calc(100vw - 300px));
    margin: 0 0 0 max(270px, calc(270px + (100vw - 270px - 1450px) / 2));
    padding: clamp(2rem, 5vw, 4rem) clamp(1rem, 3vw, 2.5rem);
  }

  .page-content { width: 100%; margin-inline: auto; }

  #home .hero {
    max-width: 1220px;
    margin: 0 auto 3rem;
    padding: clamp(2rem, 6vw, 4.5rem) clamp(1.25rem, 5vw, 4rem);
    border: 1px solid color-mix(in srgb, var(--accent-color) 16%, var(--border-color));
    border-radius: 30px;
    background:
      radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--accent-color) 13%, transparent), transparent 62%),
      color-mix(in srgb, var(--panel-bg) 88%, transparent);
    box-shadow: 0 24px 75px rgba(0, 0, 0, 0.17), inset 0 1px rgba(255, 255, 255, 0.1);
    text-align: center;
  }

  #home .hero::after { display: block; right: -4rem; bottom: -13rem; }
  #home .hero p { margin-inline: auto; }
  #home .hero-actions { justify-content: center !important; }
  #home .stat-badge { justify-content: center; margin-inline: auto; }

  .home-section {
    width: min(100%, 1220px);
    margin: 2.75rem auto;
  }

  .section-header { justify-content: center; text-align: center; }
  .section-header > div { text-align: center; }
  .stash-grid { width: min(100%, 1080px); margin-inline: auto; }
  #stash-select-view > div:first-child { text-align: center; }
  .stash-toolbar { justify-content: center; }
  #games-grid { width: min(100%, 1280px); margin-inline: auto; }
  .games-load-more { display: block; margin: 1.5rem auto 0; }
  .catalog-result-count { text-align: center; }

  .drawer {
    top: auto;
    right: auto;
    bottom: max(1rem, env(safe-area-inset-bottom));
    left: 50%;
    width: min(620px, calc(100vw - 2rem));
    max-width: calc(100vw - 2rem);
    height: min(78dvh, 760px);
    max-height: calc(100dvh - 2rem);
    border: 1px solid color-mix(in srgb, var(--accent-color) 20%, var(--border-color));
    border-radius: 28px;
    background: color-mix(in srgb, var(--modal-bg) 94%, transparent);
    box-shadow: 0 32px 100px rgba(0, 0, 0, 0.42), inset 0 1px rgba(255, 255, 255, 0.13);
    opacity: 0;
    pointer-events: none;
    overflow: hidden;
    transform: translate(-50%, calc(100% + 2rem));
    transition: transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 240ms ease;
    backdrop-filter: blur(28px) saturate(145%);
    -webkit-backdrop-filter: blur(28px) saturate(145%);
  }

  .drawer.open {
    opacity: 1;
    pointer-events: auto;
    transform: translate(-50%, 0);
  }

  .drawer-header {
    padding: 1.1rem 1.35rem;
    background: color-mix(in srgb, var(--modal-bg) 85%, transparent);
  }

  .drawer-header h2 { text-align: center; flex: 1; }
  .drawer-body { padding: 1.25rem clamp(1rem, 4vw, 1.6rem); }
  .drawer-overlay { background: rgba(5, 7, 12, 0.36); backdrop-filter: blur(7px); }

  .drawer-header {
    position: relative;
    min-height: 94px;
    justify-content: center;
    border-bottom-color: color-mix(in srgb, var(--border-color) 72%, transparent);
  }

  .drawer-heading { text-align: center; }
  .drawer-heading h2 { font-size: 1.15rem; font-weight: 600; letter-spacing: -0.03em; }
  .drawer-heading p { margin-top: 0.1rem; color: var(--muted-text); font-size: 0.76rem; }
  .drawer-eyebrow { color: var(--accent-color); font-size: 0.62rem; font-weight: 700; letter-spacing: 0.17em; }

  .drawer-header .close-btn {
    position: absolute;
    top: 50%;
    right: 1rem;
    display: grid;
    width: 38px;
    height: 38px;
    place-items: center;
    border: 1px solid var(--border-color);
    border-radius: 14px;
    background: color-mix(in srgb, var(--panel-bg) 80%, transparent);
    transform: translateY(-50%);
  }

  .drawer-header .close-btn:hover {
    border-color: color-mix(in srgb, var(--accent-color) 35%, var(--border-color));
    background: color-mix(in srgb, var(--accent-color) 9%, var(--modal-bg));
  }

  .settings-jump-nav {
    position: sticky;
    z-index: 5;
    top: -1.25rem;
    display: flex;
    flex: 0 0 auto;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    flex-wrap: nowrap;
    gap: 0.4rem;
    align-items: center;
    margin: -1.25rem calc(clamp(1rem, 4vw, 1.6rem) * -1) 1.25rem;
    padding: 0.7rem clamp(1rem, 4vw, 1.6rem);
    overflow-x: auto;
    overflow-y: hidden;
    border-bottom: 1px solid color-mix(in srgb, var(--border-color) 70%, transparent);
    background: color-mix(in srgb, var(--modal-bg) 94%, transparent);
    scrollbar-width: none;
    backdrop-filter: blur(18px);
  }

  .settings-jump-nav::-webkit-scrollbar { display: none; }
  .settings-jump-label { flex: 0 0 auto; padding-right: 0.25rem; color: var(--muted-text); font-size: 0.7rem; }

  .settings-jump-btn {
    flex: 0 0 auto;
    min-height: 34px;
    padding: 0.35rem 0.7rem;
    border: 1px solid transparent;
    border-radius: 999px;
    background: transparent;
    color: var(--muted-text);
    cursor: pointer;
    font: inherit;
    font-size: 0.7rem;
    white-space: nowrap;
    transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease;
  }

  .settings-jump-btn:hover,
  .settings-jump-btn.is-active {
    border-color: color-mix(in srgb, var(--accent-color) 22%, transparent);
    background: color-mix(in srgb, var(--accent-color) 10%, var(--modal-bg));
    color: var(--text-color);
  }

  .setting-group {
    scroll-margin-top: 4.5rem;
    margin: 0 0 1rem;
    padding: 1.1rem;
    border: 1px solid color-mix(in srgb, var(--border-color) 78%, transparent);
    border-radius: 20px;
    background: linear-gradient(145deg, color-mix(in srgb, var(--panel-bg) 72%, transparent), color-mix(in srgb, var(--modal-bg) 90%, transparent));
    box-shadow: inset 0 1px rgba(255, 255, 255, 0.045);
  }

  .setting-group-title {
    margin-bottom: 0.25rem;
    color: var(--text-color);
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    text-transform: none;
  }

  .setting-group-desc {
    margin: 0 0 0.85rem;
    color: var(--muted-text);
    font-size: 0.75rem;
    line-height: 1.5;
  }

  .setting-item {
    min-height: 56px;
    margin: 0;
    padding: 0.7rem 0;
    border-bottom: 1px solid color-mix(in srgb, var(--border-color) 58%, transparent);
  }

  .setting-item:last-child { border-bottom: 0; }
  .setting-item-copy { min-width: 0; cursor: pointer; }
  .setting-item-copy:hover .setting-label { color: var(--accent-color); }
  .setting-label { font-size: 0.8rem; font-weight: 500; transition: color 140ms ease; }
  .setting-desc { font-size: 0.7rem; line-height: 1.45; }

  .setting-item select {
    width: min(48%, 190px);
    min-width: 125px;
    min-height: 38px;
    border-radius: 12px;
    font-size: 0.75rem;
  }

  .setting-item input[type="range"] { accent-color: var(--accent-color); cursor: pointer; }
  .toggle-switch { width: 46px; height: 26px; cursor: pointer; }
  .slider { background-color: color-mix(in srgb, var(--muted-text) 48%, var(--bg-color)); }
  .slider:before { width: 20px; height: 20px; }
  input:checked + .slider:before { transform: translateX(20px); }

  .preset-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.55rem;
  }

  .preset-btn {
    display: flex;
    min-height: 64px;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 0.12rem;
    padding: 0.65rem 0.8rem;
    border-radius: 15px;
    text-align: left;
    font-size: 0.76rem;
    font-weight: 600;
    transition: border-color 160ms ease, background-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;
  }

  .preset-btn span { color: var(--muted-text); font-size: 0.65rem; font-weight: 400; }
  .preset-btn.is-active { border-color: color-mix(in srgb, var(--accent-color) 52%, var(--border-color)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent-color) 10%, transparent); }

  #settings-wallpaper > div[style*="flex-direction:column"] { margin-top: 0.65rem; }
  #settings-wallpaper .search-input { width: 100%; min-width: 0; }
  #settings-backup #export-json-btn,
  #settings-backup .btn-secondary { min-height: 42px; border-radius: 13px; }
  #settings-backup #reset-defaults-btn { opacity: 0.82; }
  #settings-backup #reset-defaults-btn:hover { border-color: #d66; color: #f88; }

  @media (max-width: 760px) {
    header {
      inset: 8px 8px auto;
      width: auto;
      height: auto;
      min-height: 0;
      padding: 0.7rem 4.2rem 0.45rem 0.85rem;
      flex-direction: row;
      align-items: center;
      gap: 0.4rem 0.6rem;
      border: 1px solid color-mix(in srgb, var(--accent-color) 15%, var(--border-color));
      border-radius: 22px;
      background: color-mix(in srgb, var(--panel-bg) 94%, transparent);
      box-shadow: 0 12px 34px rgba(0, 0, 0, 0.19), inset 0 1px rgba(255, 255, 255, 0.08);
    }

    .brand {
      flex: 1 0 100%;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.1rem 0 0.4rem;
      border-bottom: 0;
    }

    nav {
      order: 3;
      flex: 1 0 100%;
      flex-direction: row;
      justify-content: flex-start;
      gap: 0.35rem;
      overflow-x: auto;
      padding: 0;
    }

    nav > * { flex-shrink: 0; }
    .nav-link, .nav-drop-btn { width: auto; min-height: 40px; padding: 0.45rem 0.75rem; }
    .nav-drop-arrow { position: static; margin-left: 0.35rem; }
    .nav-dropdown { display: inline-block; width: auto; }
    .dropdown-menu { top: calc(100% + 0.4rem); left: 0; transform: translateY(-6px); }
    .nav-dropdown.open .dropdown-menu { transform: translateY(0); }

    .cog-btn { top: 14px; right: 16px; width: 42px; height: 42px; }
    main { width: 100%; margin: 0; padding: 1.5rem 1rem; }
    #home .hero { margin-top: 0; padding: 2rem 1rem; }
    .drawer { width: calc(100vw - 1rem); max-width: calc(100vw - 1rem); height: min(82dvh, 760px); bottom: max(0.5rem, env(safe-area-inset-bottom)); border-radius: 24px; }
    .settings-jump-nav { top: -1.25rem; }
    .setting-group { padding: 0.9rem; border-radius: 17px; }
  }

  @media (max-width: 420px) {
    header { inset: 6px 6px auto; padding-inline: 0.5rem 3.5rem; }
    .cog-btn { top: 12px; right: 12px; width: 38px; height: 38px; }
    main { padding-inline: 0.75rem; }
    #home .hero { padding-inline: 0.75rem; border-radius: 22px; }
  }

  :root {
    --font-family: 'Space Grotesk', 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --bg-color: #090d11;
    --text-color: #f2f5f3;
    --accent-color: #b8f5cf;
    --border-color: #26332f;
    --panel-bg: rgba(17, 25, 24, 0.9);
    --modal-bg: #111817;
    --muted-text: #9aa9a3;
  }

  body {
    background-color: var(--bg-color);
    background-image:
      radial-gradient(ellipse at 72% 4%, rgba(93, 184, 142, 0.12), transparent 38rem),
      radial-gradient(ellipse at 12% 48%, rgba(66, 103, 111, 0.11), transparent 32rem),
      linear-gradient(rgba(196, 227, 212, 0.018) 1px, transparent 1px),
      linear-gradient(90deg, rgba(196, 227, 212, 0.018) 1px, transparent 1px);
    background-size: auto, auto, 52px 52px, 52px 52px;
    background-attachment: fixed;
  }

  #bg-canvas { opacity: 0.1; }

  header {
    border-color: rgba(184, 245, 207, 0.12);
    border-radius: 28px;
    background: linear-gradient(155deg, rgba(19, 29, 27, 0.94), rgba(12, 18, 18, 0.96));
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.25), inset 0 1px rgba(255, 255, 255, 0.08);
  }

  .brand-title {
    font-size: 1.65rem;
    letter-spacing: -0.07em;
    text-transform: none;
    background: linear-gradient(120deg, #f4fff7 14%, #b8f5cf 80%);
    color: transparent;
    background-clip: text;
    -webkit-background-clip: text;
  }

  .nav-link,
  .nav-drop-btn {
    font-weight: 500;
    letter-spacing: -0.01em;
  }

  .nav-link:hover,
  .nav-drop-btn:hover,
  .nav-link.active,
  .nav-drop-btn.active {
    color: #e8fff0;
    border-color: rgba(184, 245, 207, 0.18);
    background: rgba(184, 245, 207, 0.075);
  }

  main { padding-top: clamp(2rem, 5vh, 4.5rem); }

  #home .hero {
    position: relative;
    max-width: 1180px;
    min-height: clamp(430px, 55vh, 620px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: clamp(3rem, 8vw, 6rem) clamp(1rem, 5vw, 4rem);
    border: 1px solid rgba(184, 245, 207, 0.17);
    border-radius: 36px;
    background:
      radial-gradient(ellipse at 50% 105%, rgba(119, 230, 174, 0.13), transparent 42%),
      radial-gradient(ellipse at 50% -15%, rgba(142, 205, 171, 0.1), transparent 54%),
      linear-gradient(145deg, rgba(18, 29, 27, 0.96), rgba(10, 16, 17, 0.94) 58%, rgba(16, 24, 23, 0.96));
    box-shadow: 0 38px 110px rgba(0, 0, 0, 0.28), inset 0 1px rgba(255, 255, 255, 0.09);
    isolation: isolate;
  }

  #home .hero::before,
  #home .hero::after {
    position: absolute;
    z-index: -1;
    top: 50%;
    left: 50%;
    width: min(70vw, 690px);
    aspect-ratio: 1;
    border: 1px solid rgba(184, 245, 207, 0.09);
    border-radius: 50%;
    content: "";
    pointer-events: none;
    transform: translate(-50%, -50%);
  }

  #home .hero::before { width: min(54vw, 520px); opacity: 0.65; }
  #home .hero::after {
    top: 54%;
    right: auto;
    bottom: auto;
    width: min(82vw, 820px);
    height: auto;
    border-color: rgba(184, 245, 207, 0.045);
    box-shadow: none;
    opacity: 0.7;
    transform: translate(-50%, -50%);
    animation: taro-orbit-drift 34s linear infinite;
  }

  #home .hero-kicker {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    margin-bottom: 1.35rem;
    padding: 0.46rem 0.85rem;
    border: 1px solid rgba(184, 245, 207, 0.2);
    border-radius: 999px;
    background: rgba(184, 245, 207, 0.055);
    color: #c5f4d6;
    font-size: 0.66rem;
    letter-spacing: 0.18em;
  }

  #home .hero-kicker::before {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #a8f0c5;
    box-shadow: 0 0 14px rgba(168, 240, 197, 0.75);
    content: "";
  }

  #home .hero h1 {
    max-width: 900px;
    font-size: clamp(3.4rem, 8vw, 7.3rem);
    font-weight: 600;
    letter-spacing: -0.085em;
    line-height: 0.94;
    text-wrap: balance;
  }

  #home .hero h1 span {
    background: linear-gradient(100deg, #e8fff0 5%, #b8f5cf 45%, #83d7b8 95%);
    color: transparent;
    background-clip: text;
    -webkit-background-clip: text;
  }

  #home .hero .hero-lead {
    max-width: 38rem;
    margin: 1.35rem auto 1.4rem;
    color: #aebdb6;
    font-size: clamp(0.92rem, 1.5vw, 1.08rem);
    line-height: 1.7;
    text-wrap: balance;
  }

  #home .stat-badge {
    padding: 0.58rem 1rem;
    border: 1px solid rgba(184, 245, 207, 0.15);
    border-radius: 999px;
    background: rgba(4, 12, 10, 0.42);
    color: #c7d6cf;
    font-size: 0.76rem;
    backdrop-filter: blur(12px);
  }

  #home .stat-badge-num { color: #d8ffe5; font-variant-numeric: tabular-nums; }
  #home .hero-actions { position: relative; z-index: 2; gap: 0.7rem !important; margin-top: 1.25rem !important; }
  #home .hero-actions + .hero-actions { margin-top: 0.65rem !important; }

  #home .hero .btn,
  #home .hero-actions .btn {
    min-height: 44px;
    padding: 0.7rem 1.1rem;
    border: 1px solid rgba(220, 250, 230, 0.12);
    border-radius: 999px;
    font-size: 0.79rem;
    font-weight: 600;
    transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease, background 180ms ease;
  }

  #home .hero .btn:not(.btn-secondary) {
    border-color: #c2f5d3;
    background: linear-gradient(135deg, #c7f8d7, #9eddb7);
    color: #12221a;
    box-shadow: 0 8px 28px rgba(126, 219, 166, 0.14);
  }

  #home .hero .btn:not(.btn-secondary):hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 34px rgba(126, 219, 166, 0.24);
  }

  #home .hero .btn-secondary {
    border-color: rgba(209, 239, 220, 0.16);
    background: rgba(229, 255, 237, 0.045);
    color: #dbe8df;
  }

  #home .hero .btn-secondary:hover {
    transform: translateY(-2px);
    border-color: rgba(184, 245, 207, 0.34);
    background: rgba(184, 245, 207, 0.09);
  }

  .home-section { width: min(100%, 1180px); margin: clamp(3rem, 7vh, 5.5rem) auto; }

  .section-header {
    justify-content: space-between;
    margin-bottom: 1.15rem;
    padding: 0 0.1rem 0.8rem;
    border-bottom: 1px solid rgba(190, 220, 204, 0.13);
    text-align: left;
  }

  .section-header h2 {
    font-size: clamp(1.2rem, 2vw, 1.55rem);
    font-weight: 600;
    letter-spacing: -0.045em;
  }

  .section-sub { color: #91a39a; font-size: 0.75rem; }
  .games-grid { gap: clamp(0.7rem, 1.35vw, 1.1rem); }

  .game-card {
    border-color: rgba(176, 213, 191, 0.15);
    border-radius: 20px;
    background: linear-gradient(155deg, rgba(19, 28, 26, 0.96), rgba(11, 17, 17, 0.97));
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.14), inset 0 1px rgba(255, 255, 255, 0.045);
    transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1), border-color 180ms ease, box-shadow 180ms ease;
  }

  .game-card::before {
    border-color: rgba(220, 250, 230, 0.065);
    background: linear-gradient(150deg, rgba(204, 250, 218, 0.08), transparent 40%, transparent 74%, rgba(111, 214, 165, 0.08));
    opacity: 0.62;
  }

  .game-card:hover,
  .game-card:focus-visible {
    transform: translateY(-5px);
    border-color: rgba(184, 245, 207, 0.44);
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.25), 0 0 26px rgba(125, 216, 164, 0.08);
  }

  .game-thumb {
    background:
      radial-gradient(ellipse at 50% 100%, rgba(119, 230, 174, 0.14), transparent 70%),
      #101816;
  }

  .game-info { padding: 0.9rem 0.95rem 1rem; }
  .game-title { font-size: 0.84rem; font-weight: 600; letter-spacing: -0.025em; }
  .game-source-badge { border-color: rgba(184, 245, 207, 0.14); background: rgba(184, 245, 207, 0.055); color: #a8caba; }

  .stash-card {
    min-height: 220px;
    border-color: rgba(176, 213, 191, 0.15);
    border-radius: 24px;
    background:
      radial-gradient(ellipse at 50% 0%, rgba(141, 225, 174, 0.1), transparent 72%),
      linear-gradient(155deg, rgba(19, 29, 27, 0.96), rgba(10, 17, 17, 0.98));
  }

  .stash-card:hover,
  .stash-card:focus-visible {
    border-color: rgba(184, 245, 207, 0.42);
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.24), 0 0 28px rgba(125, 216, 164, 0.08);
  }

  .btn { border-radius: 999px; }
  .btn-secondary { border-color: rgba(184, 220, 198, 0.17); }
  .home-section .btn-secondary { border-radius: 999px; }

  @keyframes taro-orbit-drift {
    from { transform: translate(-50%, -50%) rotate(0deg); }
    to { transform: translate(-50%, -50%) rotate(360deg); }
  }

  @media (max-width: 760px) {
    main { padding-top: 1.35rem; }
    #home .hero { min-height: 0; padding: 3rem 1.2rem; border-radius: 28px; }
    #home .hero h1 { font-size: clamp(3rem, 13vw, 5rem); }
    #home .hero::after { width: min(110vw, 650px); }
    .section-header { align-items: center; flex-direction: row; }
  }

  @media (max-width: 480px) {
    #home .hero { padding: 2.7rem 0.9rem; }
    #home .hero-actions { gap: 0.5rem !important; }
    #home .hero-actions .btn { width: auto !important; padding-inline: 0.85rem; font-size: 0.72rem; }
    .section-header { align-items: flex-start; flex-direction: column; }
  }

  @media (prefers-reduced-motion: reduce) {
    #home .hero::after { animation: none; }
    .game-card,
    .stash-card,
    #home .hero .btn { transition: none; }
  }
</style>
<style>
  :root {
    --bg-color: #090d11;
    --text-color: #f2f7f4;
    --accent-color: #b8f5cf;
    --border-color: #263631;
    --panel-bg: rgba(18, 29, 27, 0.82);
    --modal-bg: #111a18;
    --muted-text: #9aaba3;
    --border-radius: 18px;
    --glass-edge: rgba(220, 255, 233, 0.16);
    --glass-highlight: rgba(240, 255, 246, 0.11);
    --clay-shadow: 0 18px 42px rgba(0, 0, 0, 0.24), inset 0 1px rgba(255, 255, 255, 0.11), inset 0 -1px rgba(0, 0, 0, 0.12);
    --ease-fluid: cubic-bezier(0.2, 0.75, 0.25, 1);
  }

  html[data-theme="dark"] {
    color-scheme: dark;
    --bg-color: #090d11;
    --text-color: #f2f7f4;
    --accent-color: #b8f5cf;
    --border-color: #263631;
    --panel-bg: rgba(18, 29, 27, 0.82);
    --modal-bg: #111a18;
    --muted-text: #9aaba3;
    --glass-edge: rgba(220, 255, 233, 0.16);
    --glass-highlight: rgba(240, 255, 246, 0.11);
  }

  html[data-theme="oled"] {
    color-scheme: dark;
    --bg-color: #000;
    --text-color: #f5f7f6;
    --accent-color: #b8f5cf;
    --border-color: #202b27;
    --panel-bg: rgba(8, 13, 11, 0.86);
    --modal-bg: #080c0a;
    --muted-text: #9aa8a1;
    --glass-edge: rgba(220, 255, 233, 0.13);
    --glass-highlight: rgba(240, 255, 246, 0.08);
  }

  html[data-theme="light"] {
    color-scheme: light;
    --bg-color: #edf4ef;
    --text-color: #16231d;
    --accent-color: #337c57;
    --border-color: #cfddd3;
    --panel-bg: rgba(246, 251, 247, 0.78);
    --modal-bg: #f7fbf8;
    --muted-text: #586a60;
    --glass-edge: rgba(255, 255, 255, 0.86);
    --glass-highlight: rgba(255, 255, 255, 0.92);
    --clay-shadow: 0 18px 42px rgba(40, 74, 54, 0.11), inset 0 1px rgba(255, 255, 255, 0.94), inset 0 -1px rgba(61, 101, 73, 0.055);
  }

  html[data-theme="high-contrast"] {
    color-scheme: dark;
    --bg-color: #000;
    --text-color: #fff;
    --accent-color: #ffef00;
    --border-color: #e6e6e6;
    --panel-bg: rgba(0, 0, 0, 0.97);
    --modal-bg: #000;
    --muted-text: #e1e1e1;
    --glass-edge: #fff;
    --glass-highlight: rgba(255, 255, 255, 0.2);
  }

  html[data-accent="neon-green"] { --accent-color: #4ce1a0; }
  html[data-accent="cyan-blue"] { --accent-color: #65c9ee; }
  html[data-accent="purple-glow"] { --accent-color: #c29aff; }
  html[data-accent="coral-pink"] { --accent-color: #ff91a4; }
  html[data-theme="high-contrast"] { --accent-color: #ffef00; }

  html[data-theme="light"] body {
    background-image:
      radial-gradient(ellipse at 75% 4%, rgba(107, 183, 137, 0.16), transparent 38rem),
      radial-gradient(ellipse at 12% 48%, rgba(94, 159, 160, 0.11), transparent 34rem),
      linear-gradient(rgba(61, 101, 73, 0.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(61, 101, 73, 0.035) 1px, transparent 1px);
  }

  body {
    position: relative;
    background-color: var(--bg-color);
    background-image:
      radial-gradient(ellipse at 78% 3%, color-mix(in srgb, var(--accent-color) 11%, transparent), transparent 42rem),
      radial-gradient(ellipse at 10% 45%, rgba(85, 139, 151, 0.09), transparent 36rem),
      linear-gradient(rgba(196, 227, 212, 0.014) 1px, transparent 1px),
      linear-gradient(90deg, rgba(196, 227, 212, 0.014) 1px, transparent 1px);
    background-size: auto, auto, 56px 56px, 56px 56px;
    background-attachment: fixed;
  }

  body::before {
    position: fixed;
    z-index: 1;
    inset: -20%;
    background:
      radial-gradient(ellipse at 22% 38%, color-mix(in srgb, var(--accent-color) 15%, transparent), transparent 29%),
      radial-gradient(ellipse at 72% 32%, rgba(84, 146, 174, 0.11), transparent 30%),
      radial-gradient(ellipse at 65% 78%, rgba(114, 90, 171, 0.08), transparent 28%);
    content: "";
    opacity: 0.75;
    pointer-events: none;
    transform: translate3d(0, 0, 0);
    animation: taro-aurora-drift 34s ease-in-out infinite alternate;
  }

  body::after {
    position: fixed;
    z-index: 1;
    inset: 0;
    background: linear-gradient(120deg, transparent 30%, rgba(238, 255, 245, 0.018) 50%, transparent 70%);
    content: "";
    opacity: 0.6;
    pointer-events: none;
  }

  #custom-bg-layer { z-index: 0; }
  #bg-canvas { z-index: 2; opacity: 0.2; mix-blend-mode: screen; }

  header,
  main,
  .cog-btn,
  .drawer,
  .drawer-overlay,
  .modal-backdrop,
  .game-popup-backdrop,
  #tsts {
    isolation: isolate;
  }

  header {
    z-index: 20;
    overflow: visible;
    border: 1px solid var(--glass-edge);
    background:
      linear-gradient(145deg, color-mix(in srgb, var(--panel-bg) 92%, transparent), color-mix(in srgb, var(--bg-color) 82%, transparent));
    box-shadow: var(--clay-shadow), 0 26px 80px rgba(0, 0, 0, 0.23);
    -webkit-backdrop-filter: blur(28px) saturate(155%);
    backdrop-filter: blur(28px) saturate(155%);
  }

  header::before,
  .hero::before,
  .drawer::before,
  .embed-workspace::before,
  .yt-card::before,
  .modal::before,
  .game-popup-card::before {
    position: absolute;
    inset: 0;
    border: 1px solid var(--glass-highlight);
    border-radius: inherit;
    content: "";
    pointer-events: none;
  }

  header::before { z-index: -1; }

  .brand-title {
    background: linear-gradient(120deg, var(--text-color) 14%, var(--accent-color) 88%);
    color: transparent;
    background-clip: text;
    -webkit-background-clip: text;
  }

  nav,
  .nav-dropdown { overflow: visible; }

  .nav-link,
  .nav-drop-btn {
    min-height: 46px;
    border-radius: 15px;
    transition: color 220ms var(--ease-fluid), background-color 220ms var(--ease-fluid), border-color 220ms var(--ease-fluid), transform 220ms var(--ease-fluid);
  }

  .nav-link:active,
  .nav-drop-btn:active { transform: scale(0.97); }

  .dropdown-menu {
    border: 1px solid var(--glass-edge);
    border-radius: 20px;
    background: color-mix(in srgb, var(--modal-bg) 84%, transparent);
    box-shadow: var(--clay-shadow), 0 24px 60px rgba(0, 0, 0, 0.34);
    -webkit-backdrop-filter: blur(28px) saturate(150%);
    backdrop-filter: blur(28px) saturate(150%);
  }

  .dropdown-item {
    min-height: 42px;
    border-radius: 12px;
    transition: color 180ms ease, background-color 180ms ease, padding-left 180ms var(--ease-fluid);
  }

  .dropdown-item:hover { padding-left: 1rem; }

  .cog-btn {
    z-index: 30;
    border-color: var(--glass-edge);
    border-radius: 18px;
    background: color-mix(in srgb, var(--panel-bg) 80%, transparent);
    box-shadow: var(--clay-shadow), 0 12px 34px rgba(0, 0, 0, 0.2);
    -webkit-backdrop-filter: blur(24px) saturate(155%);
    backdrop-filter: blur(24px) saturate(155%);
    transition: transform 240ms var(--ease-fluid), background-color 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
  }

  .cog-btn:hover { transform: translateY(-2px) rotate(-8deg); }
  .cog-btn:active { transform: scale(0.94); }

  main { z-index: 5; }
  .page-content.active { animation: taro-page-enter 440ms var(--ease-fluid) both; }

  #home .hero {
    border-color: var(--glass-edge);
    background:
      radial-gradient(ellipse at 50% 110%, color-mix(in srgb, var(--accent-color) 16%, transparent), transparent 45%),
      radial-gradient(ellipse at 12% 0%, rgba(111, 161, 190, 0.12), transparent 42%),
      linear-gradient(145deg, color-mix(in srgb, var(--panel-bg) 86%, transparent), color-mix(in srgb, var(--bg-color) 82%, transparent));
    box-shadow: var(--clay-shadow), 0 40px 110px rgba(0, 0, 0, 0.27);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
    backdrop-filter: blur(18px) saturate(140%);
  }

  #home .hero::before {
    z-index: -1;
    inset: 0;
    width: auto;
    aspect-ratio: auto;
    border-color: var(--glass-highlight);
    border-radius: inherit;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.045), transparent 36%, transparent 72%, color-mix(in srgb, var(--accent-color) 5%, transparent));
    transform: none;
  }

  #home .hero::after {
    border-color: color-mix(in srgb, var(--accent-color) 10%, transparent);
    animation-duration: 48s;
  }

  #home .hero-kicker {
    border-color: color-mix(in srgb, var(--accent-color) 28%, transparent);
    background: color-mix(in srgb, var(--accent-color) 7%, transparent);
    color: var(--accent-color);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
  }

  #home .hero h1 span {
    background: linear-gradient(105deg, var(--text-color), var(--accent-color) 60%, color-mix(in srgb, var(--accent-color) 58%, #a8bfff));
    background-clip: text;
    -webkit-background-clip: text;
  }

  #home .hero .hero-lead { color: color-mix(in srgb, var(--text-color) 70%, var(--muted-text)); }

  #home .stat-badge {
    border-color: var(--glass-edge);
    background: color-mix(in srgb, var(--panel-bg) 68%, transparent);
    box-shadow: inset 0 1px var(--glass-highlight), 0 12px 28px rgba(0, 0, 0, 0.12);
    -webkit-backdrop-filter: blur(22px) saturate(145%);
    backdrop-filter: blur(22px) saturate(145%);
  }

  #home .stat-badge-num { color: var(--accent-color); }

  .btn {
    min-height: 44px;
    border: 1px solid var(--glass-edge);
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.13), inset 0 1px var(--glass-highlight);
    transition: transform 220ms var(--ease-fluid), color 180ms ease, background-color 180ms ease, border-color 180ms ease, box-shadow 220ms var(--ease-fluid);
  }

  .btn:not(.btn-secondary) {
    background: linear-gradient(145deg, color-mix(in srgb, var(--accent-color) 92%, white), var(--accent-color));
    box-shadow: 0 10px 26px color-mix(in srgb, var(--accent-color) 13%, transparent), inset 0 1px rgba(255, 255, 255, 0.44);
  }

  .btn:hover { transform: translateY(-2px); }
  .btn:active { transform: translateY(0) scale(0.97); }
  .btn-secondary { background: color-mix(in srgb, var(--panel-bg) 72%, transparent); }

  .home-section { margin-block: clamp(3rem, 7vh, 5.5rem); }
  .section-header { border-color: color-mix(in srgb, var(--border-color) 75%, transparent); }
  .section-header h2 { color: var(--text-color); }
  .section-sub { color: var(--muted-text); }

  .game-card,
  .stash-card {
    border-color: var(--glass-edge);
    background:
      linear-gradient(155deg, color-mix(in srgb, var(--panel-bg) 86%, transparent), color-mix(in srgb, var(--modal-bg) 94%, transparent));
    box-shadow: var(--clay-shadow), 0 12px 28px rgba(0, 0, 0, 0.13);
    transition: transform 320ms var(--ease-fluid), border-color 220ms ease, box-shadow 320ms var(--ease-fluid), background-color 220ms ease;
  }

  .game-card::before,
  .stash-card::before {
    border-color: var(--glass-highlight);
    background:
      linear-gradient(145deg, rgba(255, 255, 255, 0.11), transparent 36%, transparent 70%, color-mix(in srgb, var(--accent-color) 8%, transparent));
    opacity: 0.55;
    transition: opacity 240ms ease;
  }

  .game-card:hover,
  .game-card:focus-visible,
  .stash-card:hover,
  .stash-card:focus-visible {
    transform: translateY(-6px) scale(1.012);
    border-color: color-mix(in srgb, var(--accent-color) 45%, var(--glass-edge));
    box-shadow: 0 28px 65px rgba(0, 0, 0, 0.28), 0 0 30px color-mix(in srgb, var(--accent-color) 9%, transparent), inset 0 1px var(--glass-highlight);
  }

  .game-card:hover::before,
  .stash-card:hover::before,
  .game-card:focus-visible::before,
  .stash-card:focus-visible::before { opacity: 0.92; }

  .game-thumb {
    background:
      radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--accent-color) 15%, transparent), transparent 70%),
      color-mix(in srgb, var(--bg-color) 76%, var(--modal-bg));
  }

  .game-thumb img { transition: transform 520ms var(--ease-fluid), filter 300ms ease; }
  .game-card:hover .game-thumb img { transform: scale(1.06); filter: saturate(1.08); }
  .game-info { background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--modal-bg) 20%, transparent)); }
  .game-source-badge { color: var(--muted-text); }

  .fav-btn,
  .recent-remove-btn,
  .collection-game-btn {
    border-color: var(--glass-edge);
    background: color-mix(in srgb, var(--modal-bg) 68%, transparent);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.16), inset 0 1px var(--glass-highlight);
    -webkit-backdrop-filter: blur(18px) saturate(145%);
    backdrop-filter: blur(18px) saturate(145%);
    transition: transform 200ms var(--ease-fluid), background-color 180ms ease, border-color 180ms ease;
  }

  .fav-btn:hover,
  .recent-remove-btn:hover,
  .collection-game-btn:hover { transform: scale(1.08); }

  .stash-toolbar,
  .custom-form,
  .yt-card {
    border-color: var(--glass-edge);
    border-radius: 24px;
    background: linear-gradient(145deg, color-mix(in srgb, var(--panel-bg) 88%, transparent), color-mix(in srgb, var(--modal-bg) 74%, transparent));
    box-shadow: var(--clay-shadow);
    -webkit-backdrop-filter: blur(24px) saturate(140%);
    backdrop-filter: blur(24px) saturate(140%);
  }

  .search-input,
  .tag-select,
  select,
  .custom-form input,
  .custom-form textarea,
  .custom-form select,
  .first-run-field input,
  .first-run-field select {
    min-height: 42px;
    border-color: color-mix(in srgb, var(--border-color) 78%, var(--glass-edge));
    border-radius: 14px;
    background: color-mix(in srgb, var(--bg-color) 68%, var(--panel-bg));
    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.1), inset 0 1px var(--glass-highlight);
    transition: border-color 220ms ease, background-color 220ms ease, box-shadow 220ms ease, transform 220ms var(--ease-fluid);
  }

  .search-input:focus,
  .tag-select:focus,
  select:focus,
  .custom-form input:focus,
  .custom-form textarea:focus,
  .custom-form select:focus,
  .first-run-field input:focus,
  .first-run-field select:focus {
    border-color: color-mix(in srgb, var(--accent-color) 60%, var(--glass-edge));
    background: color-mix(in srgb, var(--panel-bg) 88%, var(--modal-bg));
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent-color) 12%, transparent), inset 0 1px var(--glass-highlight);
  }

  .embed-workspace {
    position: relative;
    border-color: var(--glass-edge);
    border-radius: 26px;
    background: color-mix(in srgb, var(--modal-bg) 92%, transparent);
    box-shadow: var(--clay-shadow), 0 26px 70px rgba(0, 0, 0, 0.2);
    -webkit-backdrop-filter: blur(24px) saturate(140%);
    backdrop-filter: blur(24px) saturate(140%);
  }

  .embed-bar,
  .popup-player-bar {
    position: relative;
    z-index: 2;
    min-height: 62px;
    border-color: color-mix(in srgb, var(--border-color) 76%, transparent);
    background: color-mix(in srgb, var(--panel-bg) 72%, transparent);
    -webkit-backdrop-filter: blur(24px) saturate(140%);
    backdrop-filter: blur(24px) saturate(140%);
  }

  .embed-bar > span,
  .embed-bar > label { color: var(--text-color); font-weight: 600 !important; letter-spacing: -0.02em; }
  .embed-iframe { min-height: 0; }

  .game-popup-backdrop,
  .modal-backdrop,
  .drawer-overlay {
    background: rgba(4, 8, 8, 0.54);
    -webkit-backdrop-filter: blur(16px) saturate(115%);
    backdrop-filter: blur(16px) saturate(115%);
  }

  .game-popup-card,
  .modal {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--glass-edge);
    background: color-mix(in srgb, var(--modal-bg) 86%, transparent);
    box-shadow: 0 36px 100px rgba(0, 0, 0, 0.48), inset 0 1px var(--glass-highlight);
    -webkit-backdrop-filter: blur(32px) saturate(145%);
    backdrop-filter: blur(32px) saturate(145%);
  }

  .modal {
    position: absolute;
    top: 50%;
    left: 50%;
  }

  .drawer {
    position: fixed;
    z-index: 101;
  }

  .game-popup-card::before,
  .modal::before,
  .drawer::before { z-index: 1; }

  .game-player-stage,
  .drawer-header,
  .drawer-body,
  .modal-header,
  .modal-body { position: relative; z-index: 2; }

  .game-popup-card { border-radius: 28px; }
  .popup-player-bar { background: color-mix(in srgb, var(--modal-bg) 76%, transparent); }
  .drawer { border-radius: 28px; }
  .drawer-header { background: color-mix(in srgb, var(--modal-bg) 76%, transparent); }
  .drawer-body { scroll-behavior: smooth; }

  .setting-group {
    border-color: color-mix(in srgb, var(--glass-edge) 76%, transparent);
    background: linear-gradient(145deg, color-mix(in srgb, var(--panel-bg) 78%, transparent), color-mix(in srgb, var(--modal-bg) 91%, transparent));
    box-shadow: var(--clay-shadow);
  }

  .settings-jump-nav {
    background: color-mix(in srgb, var(--modal-bg) 90%, transparent);
    -webkit-backdrop-filter: blur(24px) saturate(145%);
    backdrop-filter: blur(24px) saturate(145%);
  }

  .settings-jump-btn:hover,
  .settings-jump-btn.is-active {
    border-color: color-mix(in srgb, var(--accent-color) 28%, var(--glass-edge));
    background: color-mix(in srgb, var(--accent-color) 12%, var(--modal-bg));
  }

  .setting-item { border-bottom-color: color-mix(in srgb, var(--border-color) 62%, transparent); }

  .slider {
    border: 1px solid var(--glass-edge);
    background: color-mix(in srgb, var(--muted-text) 28%, var(--bg-color));
    box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.22);
  }

  .slider:before {
    box-shadow: 0 2px 7px rgba(0, 0, 0, 0.24), inset 0 1px rgba(255, 255, 255, 0.75);
  }

  input:checked + .slider {
    border-color: color-mix(in srgb, var(--accent-color) 56%, transparent);
    background: color-mix(in srgb, var(--accent-color) 68%, var(--panel-bg));
  }

  .preset-btn,
  .setting-group .btn,
  .first-run-panel,
  .tst {
    border-color: var(--glass-edge);
    box-shadow: var(--clay-shadow);
  }

  .preset-btn.is-active {
    border-color: color-mix(in srgb, var(--accent-color) 62%, var(--glass-edge));
    background: color-mix(in srgb, var(--accent-color) 10%, var(--panel-bg));
  }

  .first-run-backdrop { background: rgba(3, 8, 8, 0.58); }
  .first-run-panel { border-radius: 26px; background: color-mix(in srgb, var(--modal-bg) 86%, transparent); -webkit-backdrop-filter: blur(30px); backdrop-filter: blur(30px); }
  .tst { border-radius: 16px; -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px); }

  .section-header h2,
  #stash-select-view h2 { color: var(--text-color); }

  #home .hero > * { position: relative; z-index: 1; }
  #home .hero::before,
  #home .hero::after { z-index: 0; }

  .home-section,
  #stash-select-view,
  #catalog-view,
  .embed-workspace,
  .yt-card { animation: taro-content-arrive 420ms var(--ease-fluid) both; }

  .home-section:nth-of-type(2) { animation-delay: 40ms; }
  .home-section:nth-of-type(3) { animation-delay: 80ms; }
  .home-section:nth-of-type(4) { animation-delay: 120ms; }

  .result-item {
    border: 1px solid transparent;
    border-radius: 15px;
    transition: background-color 200ms ease, border-color 200ms ease, transform 220ms var(--ease-fluid);
  }

  .result-item:hover {
    transform: translateX(3px);
    border-color: var(--glass-edge);
    background: color-mix(in srgb, var(--panel-bg) 74%, transparent);
  }

  .recent-clear-btn { border-radius: 999px; }
  .game-popularity { color: var(--accent-color); }

  .game-popup-card { animation: taro-surface-in 360ms var(--ease-fluid) both; }

  .modal-backdrop,
  .game-popup-backdrop,
  .drawer-overlay { transition: opacity 280ms ease; }

  .game-player-stage { background: #060908; }
  .popup-player-actions .btn { min-height: 40px; }

  .pwa-status {
    width: fit-content;
    padding: 0.55rem 0.85rem;
    border: 1px solid var(--glass-edge);
    border-radius: 999px;
    background: color-mix(in srgb, var(--panel-bg) 78%, transparent);
    box-shadow: inset 0 1px var(--glass-highlight);
    -webkit-backdrop-filter: blur(20px);
    backdrop-filter: blur(20px);
  }

  #games #stash-select-view > div:first-child {
    width: fit-content;
    margin: 0 auto 2rem !important;
    padding: 1.2rem 2rem;
    border: 1px solid var(--glass-edge);
    border-radius: 24px;
    background: color-mix(in srgb, var(--panel-bg) 68%, transparent);
    box-shadow: var(--clay-shadow);
    -webkit-backdrop-filter: blur(24px);
    backdrop-filter: blur(24px);
  }

  #games #stash-select-view h2 { font-size: clamp(1.55rem, 3vw, 2.3rem); font-weight: 600 !important; letter-spacing: -0.06em; }
  #games #stash-select-view p { margin-top: 0.3rem; }

  #tsts { right: max(1.25rem, env(safe-area-inset-right)); bottom: max(1.25rem, env(safe-area-inset-bottom)); }

  @keyframes taro-aurora-drift {
    0% { transform: translate3d(-1.5%, -1%, 0) scale(1); }
    50% { transform: translate3d(1.5%, 1%, 0) scale(1.04); }
    100% { transform: translate3d(-0.5%, 1.5%, 0) scale(1.015); }
  }

  @keyframes taro-page-enter {
    from { opacity: 0; transform: translate3d(0, 10px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }

  @keyframes taro-content-arrive {
    from { opacity: 0; transform: translate3d(0, 12px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }

  @keyframes taro-surface-in {
    from { opacity: 0; transform: translate3d(0, 8px, 0) scale(0.985); }
    to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }

  html[data-theme="light"] #home .hero {
    border-color: rgba(65, 112, 79, 0.2);
    background:
      radial-gradient(ellipse at 50% 110%, rgba(108, 199, 141, 0.18), transparent 46%),
      radial-gradient(ellipse at 12% 0%, rgba(111, 169, 186, 0.14), transparent 42%),
      linear-gradient(145deg, rgba(249, 253, 250, 0.96), rgba(233, 243, 236, 0.94));
    box-shadow: 0 32px 90px rgba(48, 90, 61, 0.13), inset 0 1px rgba(255, 255, 255, 0.94);
  }

  html[data-theme="light"] #home .hero h1 span {
    background: linear-gradient(100deg, #203c2a 5%, #337c57 55%, #398a78 95%);
    background-clip: text;
    -webkit-background-clip: text;
  }

  html[data-theme="light"] #home .hero .hero-lead { color: #52665a; }
  html[data-theme="light"] #home .hero .btn-secondary { background: rgba(255, 255, 255, 0.62); color: #263b2d; }
  html[data-theme="light"] #home .stat-badge { background: rgba(255, 255, 255, 0.66); color: #344b3a; }
  html[data-theme="light"] #home .stat-badge-num { color: #276843; }

  html[data-theme="high-contrast"] body::before,
  html[data-theme="high-contrast"] body::after { display: none; }

  @media (max-width: 760px) {
    header { border-radius: 24px; }
    #home .hero { border-radius: 28px; }
    .embed-workspace { height: min(78dvh, 900px); border-radius: 22px; }
    .embed-bar { gap: 0.75rem; padding: 0.75rem; }
    .embed-bar > div { gap: 0.45rem !important; }
    .embed-bar .btn { min-height: 40px; padding-inline: 0.75rem; font-size: 0.72rem; }
    .game-popup-card { border-radius: 22px; }
    .drawer { border-radius: 26px; }
  }

  @media (max-width: 480px) {
    .stash-toolbar,
    .custom-form,
    .yt-card { border-radius: 20px; }
    .setting-item { gap: 0.65rem; }
    .setting-item select { min-width: 110px; }
    .game-popup-card { border-radius: 18px; }
  }

  @media (hover: none), (pointer: coarse) {
    .game-card:hover,
    .stash-card:hover,
    .btn:hover,
    .cog-btn:hover { transform: none; }
    .game-card:active,
    .stash-card:active { transform: scale(0.99); }
  }

  @media (prefers-reduced-motion: reduce) {
    body::before,
    #home .hero::after { animation: none !important; }
    .page-content.active,
    .home-section,
    #stash-select-view,
    #catalog-view,
    .embed-workspace,
    .yt-card,
    .modal,
    .game-popup-card { animation: none !important; }
    .drawer-body { scroll-behavior: auto; }
    .game-card,
    .stash-card,
    .btn,
    .cog-btn,
    .game-thumb img,
    .nav-link,
    .nav-drop-btn,
    .dropdown-item { transition: none !important;     }
  }

  /* Monochrome editorial redesign */
  :root {
    --bg-color: #080808;
    --text-color: #f5f5f5;
    --accent-color: #ffffff;
    --border-color: #292929;
    --panel-bg: #111111;
    --modal-bg: #151515;
    --muted-text: #a3a3a3;
    --border-radius: 14px;
    --glass-edge: #333333;
    --glass-highlight: transparent;
    --clay-shadow: none;
    --ease-fluid: cubic-bezier(0.2, 0.7, 0.2, 1);
    --font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --display-font-family: "Lexend", "Poppins", sans-serif;
  }

  html,
  html[data-theme="dark"],
  html[data-theme="oled"],
  html[data-theme="high-contrast"] {
    color-scheme: dark;
    --bg-color: #080808;
    --text-color: #f5f5f5;
    --accent-color: #ffffff;
    --border-color: #292929;
    --panel-bg: #111111;
    --modal-bg: #151515;
    --muted-text: #a3a3a3;
    --glass-edge: #333333;
    --glass-highlight: transparent;
    --clay-shadow: none;
  }

  html[data-theme="light"] {
    color-scheme: light;
    --bg-color: #f4f4f4;
    --text-color: #111111;
    --accent-color: #090909;
    --border-color: #d6d6d6;
    --panel-bg: #ffffff;
    --modal-bg: #ffffff;
    --muted-text: #656565;
    --glass-edge: #d0d0d0;
    --glass-highlight: transparent;
  }

  html[data-theme="high-contrast"] { --accent-color: #ffffff; }

  body {
    position: relative;
    min-height: 100vh;
    background: var(--bg-color) !important;
    color: var(--text-color);
    font-family: var(--font-family);
    text-shadow: none;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  .brand-title,
  .setting-group-title,
  .setting-label {
    font-family: var(--display-font-family);
  }

  body::before,
  body::after,
  header::before,
  #home .hero::before,
  #home .hero::after,
  .game-card::before,
  .stash-card::before,
  .embed-workspace::before,
  .yt-card::before,
  .drawer::before,
  .modal::before,
  .game-popup-card::before { display: none !important; }

  #custom-bg-layer {
    filter: grayscale(1);
    opacity: 0.12 !important;
  }

  header {
    position: fixed;
    z-index: 30;
    inset: 0 auto 0 0;
    display: flex;
    width: 232px;
    height: 100vh;
    height: 100dvh;
    padding: 2rem 1rem 1.25rem;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 2.5rem;
    overflow: visible;
    border: 0;
    border-right: 1px solid var(--border-color);
    border-radius: 0;
    background: var(--bg-color);
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .brand {
    display: flex;
    align-items: baseline;
    gap: 0.7rem;
    padding: 0.1rem 0.8rem;
  }

  .brand-title {
    background: none;
    color: var(--text-color);
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: -0.09em;
    -webkit-text-fill-color: currentColor;
  }

  .header-clock {
    color: var(--muted-text);
    font-size: 0.65rem;
    font-variant-numeric: tabular-nums;
  }

  nav {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: stretch;
    flex-wrap: nowrap;
    gap: 0.3rem;
    overflow-x: visible;
    overflow-y: auto;
  }

  .nav-link,
  .nav-drop-btn {
    width: 100%;
    min-height: 44px;
    padding: 0.65rem 0.8rem;
    border: 1px solid transparent;
    border-radius: 9px;
    background: transparent;
    color: var(--muted-text);
    font-size: 0.87rem;
    font-weight: 500;
    text-align: left;
    transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease;
  }

  .nav-link:hover,
  .nav-drop-btn:hover,
  .nav-link.active,
  .nav-drop-btn.active {
    border-color: var(--border-color);
    background: var(--panel-bg);
    color: var(--text-color);
  }

  .nav-link.active::after,
  .nav-drop-btn.active::after { display: none; }
  .nav-dropdown { display: block; width: 100%; }
  .nav-drop-btn { justify-content: space-between; }
  .nav-drop-arrow { color: var(--muted-text); }

  .dropdown-menu {
    top: 0;
    left: calc(100% + 0.65rem);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    background: var(--modal-bg);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.32);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .dropdown-item {
    min-height: 40px;
    border-radius: 7px;
    color: var(--text-color);
  }

  .dropdown-item:hover { padding-left: 0.85rem; background: var(--panel-bg); }

  .cog-btn {
    position: fixed;
    z-index: 110;
    top: 1.2rem;
    right: max(1.4rem, env(safe-area-inset-right));
    bottom: auto;
    left: auto;
    width: 44px;
    height: 44px;
    border: 1px solid var(--border-color);
    border-radius: 10px;
    background: var(--panel-bg);
    color: var(--text-color);
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease;
  }

  .cog-btn:hover {
    border-color: var(--muted-text);
    background: var(--text-color);
    color: var(--bg-color);
    transform: none;
  }

  main {
    z-index: 2;
    width: min(1320px, calc(100vw - 232px));
    margin: 0 0 0 max(232px, calc(232px + (100vw - 232px - 1320px) / 2));
    padding: clamp(3rem, 7vh, 5.5rem) clamp(1.5rem, 5vw, 5rem);
  }

  .page-content { width: 100%; margin-inline: auto; }
  .page-content.active { animation: none; }

  #home .hero {
    display: flex;
    min-height: 390px;
    max-width: none;
    margin: 0 auto clamp(3rem, 8vh, 6rem);
    padding: clamp(2.5rem, 8vw, 6rem) clamp(1.4rem, 7vw, 6rem);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 1px solid #f5f5f5;
    border-radius: 18px;
    background: #f5f5f5;
    box-shadow: none;
    color: #080808;
    text-align: center;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  html[data-theme="light"] #home .hero {
    border-color: #dddddd;
    background: #e9e9e9;
  }

  #home .hero-kicker {
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    color: #4d4d4d;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.18em;
  }

  #home .hero h1 {
    margin-top: 1.1rem;
    color: #080808;
    font-size: clamp(3.2rem, 8vw, 6.4rem);
    font-weight: 600;
    letter-spacing: -0.095em;
    line-height: 0.98;
  }

  #home .hero h1 span {
    background: none;
    color: #080808;
    -webkit-text-fill-color: currentColor;
  }

  #home .hero .hero-lead {
    max-width: 34rem;
    margin: 1.3rem auto 0;
    color: #4b4b4b;
    font-size: clamp(0.95rem, 1.4vw, 1.1rem);
    line-height: 1.65;
  }

  #home .stat-badge {
    min-height: 38px;
    margin: 1.25rem auto 0;
    padding: 0.35rem 0.75rem;
    border: 1px solid #d2d2d2;
    border-radius: 999px;
    background: transparent;
    box-shadow: none;
    color: #333333;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  #home .stat-badge-num { color: #080808; font-weight: 700; }
  #home .hero-actions { gap: 0.55rem !important; margin-top: 1.35rem !important; }
  #home .hero-actions + .hero-actions { margin-top: 0.55rem !important; }

  .btn {
    min-height: 42px;
    padding: 0.65rem 1rem;
    border: 1px solid var(--text-color);
    border-radius: 9px;
    background: var(--text-color);
    box-shadow: none;
    color: var(--bg-color);
    font-size: 0.82rem;
    font-weight: 600;
    transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease, transform 160ms ease;
  }

  .btn:not(.btn-secondary),
  .btn:not(.btn-secondary):hover {
    border-color: var(--text-color);
    background: var(--text-color);
    box-shadow: none;
    color: var(--bg-color);
  }

  .btn:hover { transform: translateY(-1px); }
  .btn:active { transform: scale(0.98); }

  .btn-secondary {
    border-color: var(--border-color);
    background: transparent;
    color: var(--text-color);
  }

  .btn-secondary:hover {
    border-color: var(--muted-text);
    background: var(--panel-bg);
    color: var(--text-color);
    box-shadow: none;
  }

  #home .hero .btn:not(.btn-secondary) {
    border-color: #080808;
    background: #080808;
    color: #ffffff;
  }

  #home .hero .btn-secondary {
    border-color: #c9c9c9;
    background: transparent;
    color: #111111;
  }

  #home .hero .btn-secondary:hover { border-color: #111111; background: #e7e7e7; }

  .pwa-status {
    margin: 1rem auto 0;
    border: 1px solid #d2d2d2;
    border-radius: 8px;
    background: transparent;
    box-shadow: none;
    color: #333333;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .home-section {
    width: min(100%, 1180px);
    margin: clamp(3.2rem, 7vh, 5rem) auto;
    animation: none;
  }

  .section-header {
    justify-content: space-between;
    margin-bottom: 1.2rem;
    padding: 0 0 0.8rem;
    border-bottom: 1px solid var(--border-color);
    text-align: left;
  }

  .section-header h2 {
    color: var(--text-color);
    font-size: clamp(1.15rem, 2vw, 1.45rem);
    font-weight: 600;
    letter-spacing: -0.045em;
  }

  .section-sub { color: var(--muted-text); font-size: 0.78rem; }

  .games-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 205px), 1fr));
    gap: 0.9rem;
  }

  .game-card,
  .stash-card {
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: 13px;
    background: #101010;
    box-shadow: none;
    transform: none;
    transition: border-color 180ms ease, background-color 180ms ease, transform 180ms ease;
  }

  .game-card:hover,
  .game-card:focus-visible,
  .stash-card:hover,
  .stash-card:focus-visible {
    border-color: #777777;
    background: #141414;
    box-shadow: none;
    outline: none;
    transform: translateY(-3px);
  }

  .game-thumb {
    aspect-ratio: 16 / 10;
    background: #1a1a1a;
  }

  .game-thumb img,
  .yt-card img,
  .dropdown-item,
  #home .stat-badge { filter: grayscale(1); }

  .game-thumb img { transition: transform 220ms ease; }
  .game-card:hover .game-thumb img { transform: scale(1.025); }
  .game-info { gap: 0.4rem; padding: 0.85rem 0.9rem 0.95rem; }
  .game-title { color: var(--text-color); font-size: 0.85rem; font-weight: 600; letter-spacing: -0.025em; }
  .game-source-badge { border-color: #393939; background: #1b1b1b; color: #bdbdbd; }
  .game-popularity { color: var(--text-color); }

  .fav-btn {
    border: 1px solid rgba(10, 10, 10, 0.25);
    border-radius: 9px;
    background: rgba(10, 10, 10, 0.72);
    color: #ffffff;
  }

  .stash-grid { gap: 0.9rem; }
  .stash-card {
    min-height: 190px;
    padding: 1.35rem;
    align-items: flex-start;
    text-align: left;
  }

  .stash-icon { font-size: 1.8rem; filter: grayscale(1); }
  .stash-title { color: var(--text-color); font-size: 1rem; }
  .stash-desc { color: var(--muted-text); }

  #games #stash-select-view > div:first-child {
    width: auto;
    margin: 0 0 1.6rem !important;
    padding: 0 0 1rem;
    border: 0;
    border-bottom: 1px solid var(--border-color);
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    text-align: left !important;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  #games #stash-select-view h2 {
    color: var(--text-color);
    font-size: clamp(1.6rem, 3vw, 2.25rem);
    font-weight: 600 !important;
    letter-spacing: -0.06em;
  }

  #games #stash-select-view p { margin-top: 0.3rem; color: var(--muted-text) !important; }
  .stash-toolbar { gap: 0.65rem; }

  .search-input,
  .tag-select,
  .custom-form input,
  .custom-form textarea,
  .custom-form select,
  select,
  input[type="text"],
  input[type="search"],
  input[type="url"],
  input[type="number"],
  textarea {
    border-color: var(--border-color);
    border-radius: 8px;
    background-color: var(--panel-bg);
    color: var(--text-color);
    box-shadow: none;
  }

  .search-input:focus,
  .tag-select:focus,
  .custom-form input:focus,
  .custom-form textarea:focus,
  .custom-form select:focus,
  select:focus,
  input:focus,
  textarea:focus {
    border-color: var(--muted-text);
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--text-color) 14%, transparent);
  }

  .embed-workspace,
  .yt-card,
  .dropdown-menu,
  .first-run-panel,
  .modal,
  .game-popup-card {
    border: 1px solid var(--border-color);
    border-radius: 14px;
    background: var(--modal-bg);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .embed-bar,
  .popup-player-bar,
  .drawer-header {
    border-color: var(--border-color);
    background: #111111;
  }

  .embed-bar > span,
  .embed-bar > label,
  .popup-player-bar,
  .game-player-stage { color: #f5f5f5; }

  .game-player-stage { background: #000000; }
  .game-splash { background: #101010; color: #f5f5f5; }
  .game-splash-icon { filter: grayscale(1); }

  .game-popup-backdrop,
  .modal-backdrop,
  .drawer-overlay {
    background: rgba(0, 0, 0, 0.78);
    -webkit-backdrop-filter: blur(5px);
    backdrop-filter: blur(5px);
  }

  .modal {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.98);
  }

  .modal-backdrop.active .modal { transform: translate(-50%, -50%) scale(1); }
  .modal-header,
  .drawer-header { border-bottom-color: var(--border-color); }
  .modal-body,
  .drawer-body { color: var(--text-color); }

  .drawer {
    position: fixed;
    z-index: 101;
    top: auto;
    right: auto;
    bottom: max(1rem, env(safe-area-inset-bottom));
    left: 50%;
    width: min(640px, calc(100vw - 2rem));
    max-width: calc(100vw - 2rem);
    height: min(78dvh, 760px);
    max-height: calc(100dvh - 2rem);
    border: 1px solid #3a3a3a;
    border-radius: 16px;
    background: #101010;
    box-shadow: 0 24px 80px rgba(0, 0, 0, 0.58);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .drawer-header {
    min-height: 90px;
    background: #101010;
  }

  .drawer-heading h2 { color: #f5f5f5; }
  .drawer-heading p,
  .setting-group-desc,
  .setting-desc { color: #a3a3a3; }
  .drawer-eyebrow { color: #bdbdbd; }

  .close-btn,
  .drawer-header .close-btn,
  .settings-jump-btn {
    border-color: var(--border-color);
    border-radius: 8px;
    background: #171717;
    color: var(--text-color);
  }

  .setting-group {
    padding: 1.1rem;
    border: 1px solid var(--border-color);
    border-radius: 12px;
    background: #141414;
    box-shadow: none;
  }

  .setting-group-title,
  .setting-label { color: var(--text-color); }
  .setting-item { border-bottom-color: var(--border-color); }
  .settings-jump-nav {
    border-color: var(--border-color);
    border-radius: 10px;
    background: #0c0c0c;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .settings-jump-btn:hover,
  .settings-jump-btn.is-active {
    border-color: #666666;
    background: #242424;
    color: #ffffff;
  }

  .preset-btn,
  .setting-group .btn,
  .first-run-panel,
  .tst {
    border-color: var(--border-color);
    box-shadow: none;
  }

  .preset-btn.is-active { border-color: #aaaaaa; background: #252525; }
  .slider { border-color: #4a4a4a; background: #292929; }
  .slider:before { background: #f3f3f3; box-shadow: none; }
  input:checked + .slider { border-color: #f5f5f5; background: #f5f5f5; }
  input:checked + .slider:before { background: #111111; }
  .tst { border-radius: 10px; background: #181818; color: #f5f5f5; }
  .result-item { border-radius: 8px; }
  .result-item:hover { border-color: var(--border-color); background: #151515; }
  .recent-clear-btn { border-radius: 8px; }
  .first-run-backdrop { background: rgba(0, 0, 0, 0.82); }
  .first-run-panel { color: var(--text-color); }

  @media (max-width: 760px) {
    header {
      inset: 0 0 auto;
      width: 100%;
      height: auto;
      padding: 0.7rem 4rem 0.6rem 0.8rem;
      gap: 0.35rem;
      border-right: 0;
      border-bottom: 1px solid var(--border-color);
    }

    .brand { padding: 0 0.4rem; }
    .brand-title { font-size: 1.25rem; }
    .header-clock { display: none; }
    nav {
      flex: none;
      flex-direction: row;
      gap: 0.25rem;
      overflow-x: auto;
      overflow-y: visible;
      scrollbar-width: none;
    }

    nav::-webkit-scrollbar { display: none; }
    .nav-link,
    .nav-drop-btn { width: auto; min-height: 38px; padding: 0.45rem 0.65rem; white-space: nowrap; }
    .nav-dropdown { width: auto; flex: 0 0 auto; }
    .dropdown-menu { top: calc(100% + 0.4rem); left: 0; }
    main {
      width: 100%;
      margin: 0;
      padding: 8.2rem 1.2rem 2rem;
    }

    .cog-btn { top: 0.65rem; right: 0.75rem; width: 38px; height: 38px; }
    #home .hero { min-height: 340px; margin-bottom: 3rem; padding: 3rem 1.2rem; }
    #home .hero h1 { font-size: clamp(3rem, 12vw, 5rem); }
    .section-header { align-items: center; flex-direction: row; }
    .drawer { width: calc(100vw - 1rem); max-width: calc(100vw - 1rem); }
    .game-popup-card { border-radius: 12px; }
  }

  @media (max-width: 480px) {
    main { padding: 7.5rem 0.9rem 1.5rem; }
    #home .hero { min-height: 320px; padding: 2.5rem 1rem; border-radius: 14px; }
    #home .hero h1 { font-size: clamp(2.65rem, 12.5vw, 4rem); }
    #home .hero-actions { gap: 0.4rem !important; }
    #home .hero-actions .btn { min-height: 40px; padding-inline: 0.7rem; font-size: 0.72rem; }
    .section-header { align-items: flex-start; flex-direction: column; gap: 0.45rem; }
    .games-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6rem; }
    .game-info { padding: 0.7rem; }
    .stash-grid { grid-template-columns: minmax(0, 1fr); }
    .drawer { height: min(82dvh, 760px); border-radius: 14px; }
    .settings-jump-nav { gap: 0.35rem; }
  }

  @media (max-width: 350px) {
    .games-grid { grid-template-columns: minmax(0, 1fr); }
    .nav-link,
    .nav-drop-btn { padding-inline: 0.5rem; font-size: 0.76rem; }
  }

  @media (hover: none), (pointer: coarse) {
    .game-card:hover,
    .stash-card:hover,
    .btn:hover { transform: none; }
    .game-card:active,
    .stash-card:active { transform: scale(0.99); }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* Final Linear-inspired tonal theme overrides */
  :root {
    --bg-color: #111014;
    --text-color: #edecf0;
    --accent-color: #b3a4f5;
    --border-color: #29272f;
    --panel-bg: #17161b;
    --modal-bg: #1b1a20;
    --muted-text: #a09da8;
    --glass-edge: #34313b;
    --glass-highlight: transparent;
    --clay-shadow: none;
  }

  html,
  html[data-theme="dark"],
  html[data-theme="oled"],
  html[data-theme="high-contrast"] {
    color-scheme: dark;
    --bg-color: #111014;
    --text-color: #edecf0;
    --accent-color: #b3a4f5;
    --border-color: #29272f;
    --panel-bg: #17161b;
    --modal-bg: #1b1a20;
    --muted-text: #a09da8;
    --glass-edge: #34313b;
  }

  html[data-theme="light"] {
    color-scheme: light;
    --bg-color: #f5f4f7;
    --text-color: #222027;
    --accent-color: #6554a3;
    --border-color: #e2dfe8;
    --panel-bg: #fff;
    --modal-bg: #fff;
    --muted-text: #77737f;
    --glass-edge: #dedbe5;
  }

  html[data-theme="high-contrast"] {
    --accent-color: #d2c8ff;
    --border-color: #77737f;
    --muted-text: #d0cdd5;
  }

  body {
    background:
      radial-gradient(ellipse at 78% 4%, rgba(145, 126, 207, 0.075), transparent 38rem),
      radial-gradient(ellipse at 36% 65%, rgba(255, 255, 255, 0.018), transparent 52rem),
      var(--bg-color) !important;
    color: var(--text-color);
  }

  html[data-theme="light"] body {
    background: radial-gradient(ellipse at 78% 4%, rgba(112, 91, 175, 0.075), transparent 38rem), var(--bg-color) !important;
  }

  #custom-bg-layer { filter: grayscale(0.35); opacity: 0.1; }
  header { border-right-color: var(--border-color); background: color-mix(in srgb, var(--bg-color) 95%, transparent); }
  .brand-title { letter-spacing: -0.075em; }

  .nav-link,
  .nav-drop-btn { color: #9996a1; }
  .nav-link:hover,
  .nav-drop-btn:hover,
  .nav-link.active,
  .nav-drop-btn.active {
    border-color: transparent;
    background: #1c1a21;
    color: #f0edf5;
  }
  .nav-link.active,
  .nav-drop-btn.active { box-shadow: inset 2px 0 #a995ee; }
  .dropdown-menu { border-color: var(--border-color); background: #1b1a20; }
  .dropdown-item { color: #dedbe4; filter: none; }
  .dropdown-item:hover { background: #25232b; }

  .cog-btn { border-color: var(--border-color); background: #1a191f; color: #d7d3df; }
  .cog-btn:hover { border-color: #5b536b; background: #24212d; color: #d0c2ff; }

  main {
    width: min(1260px, calc(100vw - 232px));
    padding: clamp(4.25rem, 8vh, 6.5rem) clamp(2rem, 6vw, 5.5rem) 3rem;
  }

  #home .hero {
    min-height: 370px;
    align-items: flex-start;
    padding: clamp(2.6rem, 6vw, 4.5rem);
    overflow: hidden;
    border-color: #312d3b;
    border-radius: 18px;
    background:
      radial-gradient(ellipse at 88% 15%, rgba(158, 137, 226, 0.15), transparent 35%),
      radial-gradient(ellipse at 60% 115%, rgba(109, 91, 151, 0.13), transparent 48%),
      linear-gradient(135deg, #19171e, #151419 62%, #19171e);
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.18), inset 0 1px rgba(255, 255, 255, 0.035);
    text-align: left;
  }

  html[data-theme="light"] #home .hero {
    border-color: #e0dce8;
    background: radial-gradient(ellipse at 90% 12%, rgba(148, 129, 207, 0.13), transparent 36%), linear-gradient(135deg, #fff, #f0edf5);
    box-shadow: 0 20px 55px rgba(49, 38, 76, 0.07);
  }

  #home .hero-kicker { margin-bottom: 1rem; color: #b6a7e8; font-size: 0.68rem; letter-spacing: 0.14em; }
  html[data-theme="light"] #home .hero-kicker { color: #6554a3; }
  #home .hero h1 { max-width: 780px; margin-top: 0.2rem; color: #f4f2f7; font-size: clamp(3rem, 6vw, 5.4rem); letter-spacing: -0.085em; line-height: 1; }
  #home .hero h1 span { color: #c1b2f8; -webkit-text-fill-color: #c1b2f8; }
  html[data-theme="light"] #home .hero h1,
  html[data-theme="light"] #home .hero h1 span { color: #222027; }
  html[data-theme="light"] #home .hero h1 span { -webkit-text-fill-color: #6554a3; }
  #home .hero .hero-lead { max-width: 34rem; margin: 1.2rem 0 0; color: #aaa6b2; font-size: 0.98rem; line-height: 1.7; text-wrap: pretty; }
  html[data-theme="light"] #home .hero .hero-lead { color: #6d6975; }

  #home .stat-badge { margin: 1.1rem 0 0; border-color: #393541; background: rgba(17, 16, 20, 0.4); color: #c2beca; }
  #home .stat-badge-num { color: #d0c3fa; }
  html[data-theme="light"] #home .stat-badge { border-color: #dedbe5; background: rgba(255, 255, 255, 0.55); color: #514d59; }
  html[data-theme="light"] #home .stat-badge-num { color: #6554a3; }
  #home .hero-actions { justify-content: flex-start !important; }

  .btn { border-color: #38353f; border-radius: 8px; font-weight: 500; }
  .btn:not(.btn-secondary),
  .btn:not(.btn-secondary):hover { border-color: #c0b2ef; background: #b6a6e8; color: #18151f; box-shadow: none; }
  .btn:not(.btn-secondary):hover { border-color: #d0c5f4; background: #c2b5ed; }
  .btn-secondary { border-color: #393640; background: #1a191f; color: #d1ced7; }
  .btn-secondary:hover { border-color: #5b536b; background: #24212b; color: #eeeaf7; }
  #home .hero .btn:not(.btn-secondary) { border-color: #c0b2ef; background: #b6a6e8; color: #18151f; }
  #home .hero .btn-secondary { border-color: #45404e; background: rgba(22, 20, 27, 0.55); color: #e2dfe8; }
  #home .hero .btn-secondary:hover { border-color: #81739e; background: rgba(44, 39, 54, 0.8); }
  html[data-theme="light"] #home .hero .btn-secondary { border-color: #d6d0e1; background: rgba(255, 255, 255, 0.55); color: #37323f; }

  .home-section { margin-block: clamp(3.4rem, 7vh, 5.2rem); }
  .section-header { margin-bottom: 1rem; padding-bottom: 0.8rem; border-bottom-color: #2a2830; }
  html[data-theme="light"] .section-header { border-bottom-color: #e1dee6; }
  .section-header h2 { font-size: 1.22rem; font-weight: 500; letter-spacing: -0.04em; }
  .section-sub { color: #8e8a96; }
  .games-grid { gap: 0.8rem; }

  .game-card,
  .stash-card { border-color: #2b2931; border-radius: 11px; background: #17161b; transition: transform 180ms ease, border-color 180ms ease, background-color 180ms ease; }
  html[data-theme="light"] .game-card,
  html[data-theme="light"] .stash-card { border-color: #e2dfe8; background: #fff; }
  .game-card:hover,
  .game-card:focus-visible,
  .stash-card:hover,
  .stash-card:focus-visible { border-color: #5d536f; background: #1c1a21; transform: translateY(-2px); }
  html[data-theme="light"] .game-card:hover,
  html[data-theme="light"] .stash-card:hover { border-color: #b9afd0; background: #fbfaff; }
  .game-thumb { background: linear-gradient(180deg, rgba(255, 255, 255, 0.015), rgba(0, 0, 0, 0.1)), #201e24; }
  .game-thumb img,
  .yt-card img,
  #home .stat-badge,
  .stash-icon,
  .game-splash-icon { filter: none; }
  .game-info { padding: 0.8rem 0.85rem 0.9rem; }
  .game-title { color: #e7e4ec; font-weight: 500; }
  html[data-theme="light"] .game-title { color: #28252e; }
  .game-source-badge { border-color: #393641; background: #211f26; color: #b8b3c0; }
  .game-popularity { color: #b7a8e9; }
  html[data-theme="light"] .game-popularity { color: #6554a3; }
  .stash-card { align-items: flex-start; text-align: left; }

  .search-input,
  .tag-select,
  .custom-form input,
  .custom-form textarea,
  .custom-form select,
  select,
  input[type="text"],
  input[type="search"],
  input[type="url"],
  input[type="number"],
  textarea { border-color: #34313b; border-radius: 8px; background-color: #17161b; color: #edecf0; }

  .embed-workspace,
  .yt-card,
  .modal,
  .game-popup-card { border-color: #34313b; border-radius: 12px; background: #17161b; }
  .drawer { border-color: #37333f; border-radius: 15px; background: #17161b; }
  .drawer-header,
  .embed-bar,
  .popup-player-bar { border-color: #302d36; background: #19181e; }
  .setting-group { border-color: #302d36; border-radius: 10px; background: #1c1a21; }
  .settings-jump-nav { border-color: #302d36; border-radius: 9px; background: #131217; }
  .settings-jump-btn { border-color: #34313b; border-radius: 7px; background: #1b1a20; }
  .settings-jump-btn:hover,
  .settings-jump-btn.is-active { border-color: #615775; background: #292531; }
  .drawer-eyebrow { color: #b7a8e9; }
  .slider { border-color: #4a4652; background: #302d36; }
  input:checked + .slider { border-color: #b6a6e8; background: #b6a6e8; }
  input:checked + .slider:before { background: #211d2a; }
  .result-item:hover { border-color: #34313b; background: #1e1c23; }
  .pwa-status,
  .tst { border-color: #35313d; background: #1a191f; }

  html[data-theme="light"] .drawer,
  html[data-theme="light"] .setting-group,
  html[data-theme="light"] .settings-jump-nav,
  html[data-theme="light"] .settings-jump-btn { background: #fff; }
  html[data-theme="light"] .drawer,
  html[data-theme="light"] .setting-group,
  html[data-theme="light"] .settings-jump-nav { border-color: #e2dfe8; }
  html[data-theme="light"] .btn-secondary { background: #f5f3f8; color: #3d3945; }

  @media (max-width: 760px) {
    main { padding-top: 8.2rem; }
    #home .hero { align-items: flex-start; min-height: 350px; padding: 3rem 1.5rem; }
    #home .hero h1 { font-size: clamp(2.8rem, 11vw, 4.5rem); }
    #home .hero-actions { justify-content: flex-start !important; }
    .section-header { align-items: flex-start; flex-direction: column; }
  }

  @media (max-width: 480px) {
    main { padding-top: 7.5rem; }
    #home .hero { min-height: 320px; padding: 2.4rem 1rem; }
    #home .hero h1 { font-size: clamp(2.55rem, 12vw, 3.7rem); }
    #home .hero-actions .btn { padding-inline: 0.7rem; font-size: 0.7rem; }
  }

  /* Homepage layout */
  #home { width: 100%; }

  #home .hero {
    display: flex;
    min-height: 0;
    padding: 0;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    overflow: visible;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    color: var(--text-color);
  }

  #home .home-hero-layout {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(245px, 0.72fr);
    align-items: center;
    gap: clamp(1.5rem, 5vw, 4rem);
    min-height: 390px;
    padding: clamp(2rem, 5vw, 3.7rem);
    overflow: hidden;
    border: 1px solid #332f3b;
    border-radius: 17px;
    background:
      radial-gradient(ellipse at 90% 15%, rgba(160, 137, 226, 0.14), transparent 34%),
      radial-gradient(ellipse at 44% 115%, rgba(112, 91, 151, 0.1), transparent 44%),
      linear-gradient(135deg, #1b1920, #151419 65%, #19171e);
    box-shadow: 0 22px 60px rgba(0, 0, 0, 0.16), inset 0 1px rgba(255, 255, 255, 0.035);
  }

  html[data-theme="light"] #home .home-hero-layout {
    border-color: #e1dce9;
    background:
      radial-gradient(ellipse at 94% 10%, rgba(148, 129, 207, 0.14), transparent 34%),
      linear-gradient(135deg, #fff, #f0edf5);
    box-shadow: 0 20px 55px rgba(49, 38, 76, 0.07);
  }

  #home .home-hero-copy { min-width: 0; }
  #home .hero-kicker { display: block; margin: 0 0 1.2rem; }

  #home .hero h1 {
    max-width: 760px;
    margin: 0;
    font-size: clamp(3rem, 5.8vw, 5.25rem);
    letter-spacing: -0.085em;
    line-height: 1;
    text-wrap: balance;
  }

  #home .hero .hero-lead { max-width: 34rem; margin: 1.2rem 0 0; }
  #home .hero .home-primary-actions { display: flex; margin-top: 1.6rem !important; gap: 0.65rem !important; }
  #home .home-explore-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.7rem; min-width: 146px; }
  #home .home-explore-btn span { font-size: 1rem; transition: transform 160ms ease; }
  #home .home-explore-btn:hover span { transform: translate(2px, -2px); }

  #home .home-library-card {
    position: relative;
    display: flex;
    min-height: 240px;
    padding: 1.35rem;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    border: 1px solid #393541;
    border-radius: 12px;
    background:
      radial-gradient(ellipse at 100% 0%, rgba(177, 157, 239, 0.12), transparent 50%),
      #17151c;
  }

  html[data-theme="light"] #home .home-library-card {
    border-color: #dfd9e9;
    background: radial-gradient(ellipse at 100% 0%, rgba(148, 129, 207, 0.12), transparent 52%), #f8f6fb;
  }

  #home .home-library-card-top { display: flex; align-items: center; justify-content: space-between; }
  #home .home-library-mark {
    display: grid;
    width: 34px;
    height: 34px;
    place-items: center;
    border: 1px solid #514864;
    border-radius: 10px;
    background: #292431;
    color: #d0c2ff;
    font-family: var(--display-font-family);
    font-size: 1.1rem;
    font-weight: 600;
    letter-spacing: -0.08em;
  }

  html[data-theme="light"] #home .home-library-mark { border-color: #d5cdea; background: #eeeaf6; color: #6554a3; }
  #home .home-library-caption { color: #8f899a; font-size: 0.61rem; font-weight: 600; letter-spacing: 0.13em; }
  #home .home-library-total { display: flex; margin-top: 2rem; flex-direction: column; gap: 0.35rem; }
  #home .home-library-label { color: #a49eae; font-size: 0.78rem; }
  #home .home-library-total .stat-badge-num { color: #f2eef9; font-size: clamp(2.5rem, 4vw, 3.5rem); font-weight: 500; letter-spacing: -0.08em; line-height: 1; }
  html[data-theme="light"] #home .home-library-total .stat-badge-num { color: #292332; }
  #home .stat-badge-status { margin-top: 0.3rem; color: #aaa4b3; font-size: 0.72rem; }
  #home .home-library-card .count-retry { align-self: flex-start; min-height: 34px; margin-top: 0.55rem; padding: 0.35rem 0.65rem; font-size: 0.72rem; }
  #home .home-library-note { display: flex; align-items: center; gap: 0.55rem; margin-top: 1.45rem; padding-top: 0.9rem; border-top: 1px solid #35313c; color: #b7b1bf; font-size: 0.7rem; line-height: 1.4; }
  html[data-theme="light"] #home .home-library-note { border-top-color: #e3dfea; color: #6a6572; }
  #home .home-library-dot { width: 7px; height: 7px; flex: 0 0 7px; border-radius: 50%; background: #ad9ce9; }

  #home .home-utility-row {
    display: flex;
    min-height: 54px;
    padding: 0.8rem 0.25rem;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    border-bottom: 1px solid var(--border-color);
  }

  #home .home-utility-prompt { color: var(--muted-text); font-size: 0.74rem; }
  #home .home-utility-links { display: flex; gap: 1.15rem; }

  #home .home-text-link,
  #home .home-tool-link {
    display: inline-flex;
    padding: 0.25rem 0;
    align-items: center;
    gap: 0.35rem;
    border: 0;
    background: transparent;
    color: #bdb6cb;
    cursor: pointer;
    font: inherit;
    font-size: 0.73rem;
    transition: color 150ms ease;
  }

  html[data-theme="light"] #home .home-text-link,
  html[data-theme="light"] #home .home-tool-link { color: #625a70; }
  #home .home-text-link:hover,
  #home .home-tool-link:hover { color: #d0c2ff; }
  html[data-theme="light"] #home .home-text-link:hover,
  html[data-theme="light"] #home .home-tool-link:hover { color: #6554a3; }

  #home .home-tools-row {
    display: flex;
    margin: 1.2rem 0 0;
    padding: 1rem 1.1rem;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    border: 1px solid var(--border-color);
    border-radius: 10px;
    background: color-mix(in srgb, var(--panel-bg) 65%, transparent);
  }

  #home .home-tools-row > div:first-child { display: grid; gap: 0.18rem; }
  #home .home-tools-title { color: var(--text-color); font-size: 0.77rem; font-weight: 500; }
  #home .home-tools-description { color: var(--muted-text); font-size: 0.68rem; }
  #home .home-tools-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; }
  #home .home-install-btn { min-height: 34px; padding: 0.4rem 0.7rem; font-size: 0.7rem; }
  #home .pwa-status { margin: 0; }

  #home .home-section {
    width: 100%;
    margin: clamp(3rem, 6vw, 4.5rem) auto;
  }

  #home .section-header {
    min-height: 54px;
    margin-bottom: 1.1rem;
    align-items: flex-end;
    border-bottom: 1px solid var(--border-color);
    text-align: left;
  }

  #home .section-header > div:first-child { display: grid; gap: 0.25rem; }
  #home .home-section-eyebrow { color: #9e91c0; font-size: 0.59rem; font-weight: 600; letter-spacing: 0.13em; }
  html[data-theme="light"] #home .home-section-eyebrow { color: #746394; }
  #home .section-header h2 { color: var(--text-color); font-size: clamp(1.2rem, 2vw, 1.48rem); font-weight: 500; letter-spacing: -0.055em; }
  #home .section-sub { color: var(--muted-text); font-size: 0.73rem; }
  #home .games-grid { grid-template-columns: repeat(auto-fill, minmax(min(100%, 190px), 1fr)); gap: 0.8rem; }
  #home .games-grid > p { padding: 1.15rem 1rem; border: 1px dashed #37333f; border-radius: 9px; color: var(--muted-text) !important; font-size: 0.76rem !important; }
  html[data-theme="light"] #home .games-grid > p { border-color: #dcd7e4; }

  #home-trending-section .section-header > div:first-child { display: grid; gap: 0.25rem; }
  #home-trending-section .section-header [role="group"] { display: flex; gap: 0.35rem; }
  #home-trending-section .trending-period-btn { min-height: 32px; padding: 0.35rem 0.65rem; font-size: 0.7rem; }
  #home-trending-section .trending-period-btn[aria-pressed="true"] { border-color: #675c7c; background: #292531; color: #e4dcf5; }
  html[data-theme="light"] #home-trending-section .trending-period-btn[aria-pressed="true"] { border-color: #c6badc; background: #efebf7; color: #514368; }

  @media (max-width: 900px) {
    #home .home-hero-layout { grid-template-columns: minmax(0, 1fr) minmax(215px, 0.72fr); gap: 1.3rem; padding: 2rem; }
    #home .hero h1 { font-size: clamp(2.8rem, 6vw, 4.4rem); }
  }

  @media (max-width: 760px) {
    #home .home-hero-layout { min-height: 0; grid-template-columns: minmax(0, 1fr); gap: 1.6rem; padding: 2rem 1.5rem; }
    #home .home-library-card { min-height: 190px; }
    #home .home-library-total { margin-top: 1.4rem; }
    #home .home-utility-row { align-items: flex-start; flex-direction: column; gap: 0.55rem; }
    #home .home-tools-row { align-items: flex-start; flex-direction: column; }
    #home .home-tools-actions { gap: 0.6rem 1rem; }
    #home .home-section { margin-block: 3rem; }
    #home .section-header { align-items: flex-start; flex-direction: row; }
  }

  @media (max-width: 480px) {
    #home .home-hero-layout { padding: 1.6rem 1.1rem; border-radius: 13px; }
    #home .hero h1 { font-size: clamp(2.55rem, 11.5vw, 3.5rem); }
    #home .home-primary-actions { align-items: stretch; }
    #home .home-primary-actions .btn { min-height: 40px; font-size: 0.72rem; }
    #home .home-utility-links { gap: 1rem; }
    #home .home-tools-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: 100%; }
    #home .home-section { margin-block: 2.5rem; }
    #home .section-header { gap: 0.5rem; }
    #home .section-sub { text-align: left; }
    #home .games-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.55rem; }
  }

  .brand { align-items: center; }
  header { transition: width 220ms ease, background-color 180ms ease; }
  main { transition: width 220ms ease, margin-left 220ms ease; }

  .sidebar-toggle {
    display: grid;
    width: 32px;
    height: 32px;
    margin-left: auto;
    flex: 0 0 32px;
    place-items: center;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: transparent;
    color: var(--muted-text);
    cursor: pointer;
    font: inherit;
    font-size: 1.35rem;
    line-height: 1;
    transition: color 150ms ease, border-color 150ms ease, background-color 150ms ease;
  }

  .sidebar-toggle:hover {
    border-color: #5b536b;
    background: #24212b;
    color: #d0c2ff;
  }

  #main-navigation { gap: 1.25rem; }
  #main-navigation .nav-group { display: grid; gap: 0.22rem; }
  .nav-section-label {
    padding: 0 0.8rem 0.3rem;
    color: #716d79;
    font-size: 0.58rem;
    font-weight: 600;
    letter-spacing: 0.12em;
  }

  html.sidebar-collapsed header {
    width: 78px;
    padding: 1.35rem 0.65rem 1rem;
    gap: 2rem;
  }

  html.sidebar-collapsed .brand {
    padding: 0;
    flex-direction: column;
    gap: 0.8rem;
  }

  html.sidebar-collapsed .brand-title {
    display: grid;
    width: 40px;
    height: 40px;
    place-items: center;
    border: 1px solid #3d3749;
    border-radius: 12px;
    background: #211e28;
    font-size: 0;
    letter-spacing: 0;
  }

  html.sidebar-collapsed .brand-title::after {
    color: #d0c2ff;
    content: "T";
    font-family: var(--display-font-family);
    font-size: 1.2rem;
    font-weight: 600;
  }

  html.sidebar-collapsed .header-clock,
  html.sidebar-collapsed .nav-section-label,
  html.sidebar-collapsed .nav-drop-arrow { display: none; }

  html.sidebar-collapsed .sidebar-toggle {
    width: 34px;
    height: 34px;
    margin: 0;
    flex-basis: 34px;
  }

  html.sidebar-collapsed #main-navigation { gap: 1rem; }
  html.sidebar-collapsed #main-navigation .nav-group { justify-items: center; gap: 0.3rem; }
  html.sidebar-collapsed #main-navigation .nav-link,
  html.sidebar-collapsed #main-navigation .nav-drop-btn {
    display: grid;
    width: 46px;
    min-height: 44px;
    padding: 0;
    place-items: center;
    overflow: hidden;
    border-radius: 10px;
    font-size: 0;
    text-align: center;
  }

  html.sidebar-collapsed #main-navigation .nav-link::before,
  html.sidebar-collapsed #main-navigation .nav-drop-btn::before {
    color: currentColor;
    font-size: 1.15rem;
    line-height: 1;
  }

  html.sidebar-collapsed #main-navigation .nav-link[data-page="home"]::before { content: "⌂"; }
  html.sidebar-collapsed #main-navigation .nav-link[data-page="games"]::before { content: "▦"; }
  html.sidebar-collapsed #main-navigation #nav-entertainment .nav-drop-btn::before { content: "✦"; }
  html.sidebar-collapsed #main-navigation .nav-link[data-page="page3"]::before { content: "◉"; }
  html.sidebar-collapsed #main-navigation .nav-link[data-page="page4"]::before { content: "▶"; font-size: 0.9rem; }
  html.sidebar-collapsed #main-navigation #nav-tools .nav-drop-btn::before { content: "⌘"; font-size: 1rem; }
  html.sidebar-collapsed #main-navigation .nav-link[data-page="page5"]::before { content: "◌"; }
  html.sidebar-collapsed #main-navigation .nav-dropdown { width: 46px; }

  html.sidebar-collapsed main {
    width: min(1260px, calc(100vw - 78px));
    margin-left: max(78px, calc(78px + (100vw - 78px - 1260px) / 2));
  }

  @media (max-width: 760px) {
    #main-navigation { gap: 0.25rem; }
    #main-navigation .nav-group { display: contents; }
    .nav-section-label { display: none; }
    .sidebar-toggle { position: relative; z-index: 2; }

    html.sidebar-collapsed header {
      width: 100%;
      padding: 0.65rem 4rem 0.65rem 0.8rem;
      gap: 0;
      border-right: 0;
      border-bottom: 1px solid var(--border-color);
    }

    html.sidebar-collapsed .brand {
      width: 100%;
      padding: 0 0.4rem;
      flex-direction: row;
      justify-content: space-between;
    }

    html.sidebar-collapsed .brand-title {
      display: inline;
      width: auto;
      height: auto;
      border: 0;
      border-radius: 0;
      background: none;
      font-size: 1.25rem;
      letter-spacing: -0.075em;
    }

    html.sidebar-collapsed .brand-title::after { content: none; }
    html.sidebar-collapsed #main-navigation { display: none; }
    html.sidebar-collapsed main { width: 100%; margin: 0; padding-top: 5.25rem; }
  }

  @media (max-width: 480px) {
    html.sidebar-collapsed main { padding-top: 4.75rem; }
  }

  :root {
    --appearance-surface: #17161b;
    --appearance-raised: #1b1a20;
    --appearance-hover: #25232b;
    --appearance-border: #34313b;
    --appearance-hero: linear-gradient(135deg, #1b1920, #151419 65%, #19171e);
    --appearance-hero-muted: #aaa6b2;
    --appearance-accent-ink: #211d2a;
    --appearance-accent-wash: color-mix(in srgb, var(--accent-color) 15%, transparent);
  }

  html[data-theme="dark"] {
    --appearance-surface: #17161b;
    --appearance-raised: #1b1a20;
    --appearance-hover: #25232b;
    --appearance-border: #34313b;
    --appearance-hero: radial-gradient(ellipse at 90% 15%, color-mix(in srgb, var(--accent-color) 15%, transparent), transparent 36%), linear-gradient(135deg, #1b1920, #151419 65%, #19171e);
    --appearance-hero-muted: #aaa6b2;
    --appearance-accent-ink: #211d2a;
  }

  html[data-theme="oled"] {
    color-scheme: dark;
    --bg-color: #000;
    --text-color: #edecf0;
    --accent-color: #b3a4f5;
    --panel-bg: #050505;
    --modal-bg: #090909;
    --border-color: #25232a;
    --muted-text: #a09da8;
    --appearance-surface: #050505;
    --appearance-raised: #090909;
    --appearance-hover: #17151c;
    --appearance-border: #302c37;
    --appearance-hero: #000;
    --appearance-hero-muted: #aaa6b2;
    --appearance-accent-ink: #211d2a;
  }

  html[data-theme="light"] {
    --appearance-surface: #fff;
    --appearance-raised: #f8f7fa;
    --appearance-hover: #efedf3;
    --appearance-border: #dedbe5;
    --appearance-hero: radial-gradient(ellipse at 92% 12%, color-mix(in srgb, var(--accent-color) 12%, transparent), transparent 36%), linear-gradient(135deg, #fff, #f0edf5);
    --appearance-hero-muted: #6d6975;
    --appearance-accent-ink: #fff;
  }

  html[data-theme="high-contrast"] {
    --bg-color: #000;
    --panel-bg: #000;
    --modal-bg: #000;
    --border-color: #fff;
    --muted-text: #e6e6e6;
    --appearance-surface: #000;
    --appearance-raised: #000;
    --appearance-hover: #202020;
    --appearance-border: #fff;
    --appearance-hero: #000;
    --appearance-hero-muted: #e6e6e6;
    --appearance-accent-ink: #000;
  }

  html[data-theme="spongebob"],
  html[data-theme="bubblegum"],
  html[data-theme="sunset"],
  html[data-theme="mint"],
  html[data-theme="ocean"],
  html[data-theme="arcade"],
  html[data-theme="paper"] {
    --appearance-surface: var(--panel-bg);
    --appearance-raised: var(--modal-bg);
    --appearance-hover: color-mix(in srgb, var(--modal-bg) 84%, var(--accent-color) 16%);
    --appearance-border: var(--border-color);
    --appearance-hero: radial-gradient(ellipse at 92% 10%, color-mix(in srgb, var(--accent-color) 16%, transparent), transparent 38%), linear-gradient(135deg, var(--panel-bg), var(--bg-color));
    --appearance-hero-muted: var(--muted-text);
    --appearance-accent-ink: var(--bg-color);
  }

  html[data-theme="bubblegum"],
  html[data-theme="mint"],
  html[data-theme="paper"] { color-scheme: light; }

  html[data-accent="neon-green"] { --accent-color: #4ce1a0; }
  html[data-accent="cyan-blue"] { --accent-color: #65c9ee; }
  html[data-accent="purple-glow"] { --accent-color: #c29aff; }
  html[data-accent="coral-pink"] { --accent-color: #ff91a4; }
  html[data-theme="high-contrast"] { --accent-color: #fff; }

  body {
    background-color: var(--bg-color) !important;
    color: var(--text-color);
    text-shadow: var(--read-shadow);
  }

  html[data-theme="oled"] body {
    background: #000 !important;
  }

  html[data-contrast="boost"] {
    --muted-text: #dedbe5;
    --appearance-hero-muted: #dedbe5;
    --appearance-border: #514c59;
  }

  html[data-theme="light"][data-contrast="boost"] {
    --muted-text: #403c47;
    --appearance-hero-muted: #403c47;
    --appearance-border: #8e8996;
  }

  html[data-preset="minimal"],
  html[data-preset="bold"] {
    --appearance-border: var(--border-color);
  }

  #custom-bg-layer { opacity: 0.1; }

  header {
    border-color: var(--appearance-border);
    background: var(--bg-color);
  }

  .nav-link,
  .nav-drop-btn { color: var(--muted-text); }

  .nav-link:hover,
  .nav-drop-btn:hover,
  .nav-link.active,
  .nav-drop-btn.active {
    border-color: color-mix(in srgb, var(--accent-color) 25%, transparent);
    background: var(--appearance-hover);
    color: var(--text-color);
    box-shadow: inset 2px 0 var(--accent-color);
  }

  .dropdown-menu { border-color: var(--appearance-border); background: var(--appearance-raised); }
  .dropdown-item { color: var(--text-color); }
  .dropdown-item:hover { background: var(--appearance-hover); }

  .cog-btn {
    border-color: var(--appearance-border);
    background: var(--appearance-surface);
    color: var(--text-color);
  }

  .cog-btn:hover {
    border-color: var(--accent-color);
    background: var(--appearance-hover);
    color: var(--accent-color);
  }

  #home .home-hero-layout {
    border-color: var(--appearance-border);
    background: var(--appearance-hero);
  }

  html[data-theme="light"] #home .home-hero-layout {
    border-color: var(--appearance-border);
    background: var(--appearance-hero);
  }

  #home .hero { background: transparent; }
  html[data-theme="light"] #home .hero { background: transparent; }

  #home .hero h1,
  html[data-theme="light"] #home .hero h1,
  html[data-theme="light"] #home .hero h1 span {
    color: var(--text-color);
  }

  #home .hero h1 span {
    color: var(--accent-color);
    -webkit-text-fill-color: var(--accent-color);
  }

  html[data-theme="light"] #home .hero h1 span {
    color: var(--accent-color);
    -webkit-text-fill-color: var(--accent-color);
  }

  #home .hero .hero-lead { color: var(--appearance-hero-muted); }
  #home .hero-kicker,
  #home .home-section-eyebrow { color: var(--accent-color); }
  html[data-theme="light"] #home .hero-kicker,
  html[data-theme="light"] #home .home-section-eyebrow { color: var(--accent-color); }

  #home .home-library-card {
    border-color: var(--appearance-border);
    background: color-mix(in srgb, var(--appearance-raised) 86%, var(--accent-color) 14%);
  }

  #home .home-library-mark {
    border-color: var(--appearance-border);
    background: var(--appearance-hover);
    color: var(--accent-color);
  }

  #home .home-library-total .stat-badge-num { color: var(--text-color); }
  #home .home-library-dot { background: var(--accent-color); }
  #home .home-library-note { border-top-color: var(--appearance-border); color: var(--muted-text); }
  #home .stat-badge { border-color: var(--appearance-border); color: var(--text-color); }
  #home .stat-badge-num { color: var(--accent-color); }

  .btn:not(.btn-secondary),
  .btn:not(.btn-secondary):hover,
  #home .hero .btn:not(.btn-secondary) {
    border-color: var(--accent-color);
    background: var(--accent-color);
    color: var(--appearance-accent-ink);
    box-shadow: none;
  }

  .btn:not(.btn-secondary):hover,
  #home .hero .btn:not(.btn-secondary):hover {
    filter: brightness(1.08);
  }

  .btn-secondary,
  #home .hero .btn-secondary {
    border-color: var(--appearance-border);
    background: var(--appearance-surface);
    color: var(--text-color);
  }

  .btn-secondary:hover,
  #home .hero .btn-secondary:hover {
    border-color: color-mix(in srgb, var(--accent-color) 52%, var(--appearance-border));
    background: var(--appearance-hover);
    color: var(--text-color);
  }

  html[data-theme="light"] #home .hero .btn:not(.btn-secondary) {
    border-color: var(--accent-color);
    background: var(--accent-color);
    color: var(--appearance-accent-ink);
  }

  html[data-theme="light"] #home .hero .btn-secondary {
    border-color: var(--appearance-border);
    background: var(--appearance-surface);
    color: var(--text-color);
  }

  .game-card,
  .stash-card {
    border-color: var(--appearance-border);
    background: var(--appearance-surface);
  }

  html[data-theme="light"] .game-card,
  html[data-theme="light"] .stash-card {
    border-color: var(--appearance-border);
    background: var(--appearance-surface);
  }

  .game-card:hover,
  .game-card:focus-visible,
  .stash-card:hover,
  .stash-card:focus-visible {
    border-color: color-mix(in srgb, var(--accent-color) 60%, var(--appearance-border));
    background: var(--appearance-hover);
  }

  html[data-theme="light"] .game-card:hover,
  html[data-theme="light"] .game-card:focus-visible,
  html[data-theme="light"] .stash-card:hover,
  html[data-theme="light"] .stash-card:focus-visible {
    border-color: color-mix(in srgb, var(--accent-color) 60%, var(--appearance-border));
    background: var(--appearance-hover);
  }

  .game-title,
  html[data-theme="light"] .game-title { color: var(--text-color); }
  .game-popularity { color: var(--accent-color); }
  .game-source-badge { border-color: var(--appearance-border); background: var(--appearance-hover); color: var(--muted-text); }
  .section-header { border-color: var(--appearance-border); }
  .section-header h2 { color: var(--text-color); }
  .section-sub { color: var(--muted-text); }

  .search-input,
  .tag-select,
  .custom-form input,
  .custom-form textarea,
  .custom-form select,
  select,
  input[type="text"],
  input[type="search"],
  input[type="url"],
  input[type="number"],
  textarea {
    border-color: var(--appearance-border);
    background-color: var(--appearance-surface);
    color: var(--text-color);
  }

  .embed-workspace,
  .yt-card,
  .modal,
  .game-popup-card,
  .drawer {
    border-color: var(--appearance-border);
    background: var(--appearance-raised);
  }

  .drawer-header,
  .embed-bar,
  .popup-player-bar { border-color: var(--appearance-border); background: var(--appearance-surface); }
  .setting-group { border-color: var(--appearance-border); background: var(--appearance-surface); }
  .settings-jump-nav { border-color: var(--appearance-border); background: var(--bg-color); }
  .settings-jump-btn { border-color: var(--appearance-border); background: var(--appearance-surface); color: var(--text-color); }
  .settings-jump-btn:hover,
  .settings-jump-btn.is-active { border-color: var(--accent-color); background: var(--appearance-hover); color: var(--text-color); }
  .drawer-eyebrow { color: var(--accent-color); }
  .setting-group-title,
  .setting-label { color: var(--text-color); }
  .setting-desc,
  .setting-group-desc { color: var(--muted-text); }
  .setting-item { border-bottom-color: var(--appearance-border); }
  .slider { border-color: var(--appearance-border); background: var(--appearance-hover); }
  input:checked + .slider { border-color: var(--accent-color); background: var(--accent-color); }
  input:checked + .slider:before { background: var(--appearance-accent-ink); }

  .pwa-status,
  .tst { border-color: var(--appearance-border); background: var(--appearance-surface); color: var(--text-color); }
  .result-item:hover { border-color: var(--appearance-border); background: var(--appearance-hover); }
  .home-library-card,
  .setting-group,
  .game-card,
  .stash-card,
  .drawer,
  .modal,
  .embed-workspace,
  .yt-card { border-radius: var(--border-radius); }

  html[data-radius="sharp"] .home-hero-layout,
  html[data-radius="sharp"] .home-library-card,
  html[data-radius="sharp"] .home-tools-row,
  html[data-radius="sharp"] .game-card,
  html[data-radius="sharp"] .stash-card,
  html[data-radius="sharp"] .btn,
  html[data-radius="sharp"] .nav-link,
  html[data-radius="sharp"] .nav-drop-btn,
  html[data-radius="sharp"] .cog-btn,
  html[data-radius="sharp"] .dropdown-menu,
  html[data-radius="sharp"] .drawer,
  html[data-radius="sharp"] .setting-group,
  html[data-radius="sharp"] .settings-jump-nav,
  html[data-radius="sharp"] .settings-jump-btn,
  html[data-radius="sharp"] .modal,
  html[data-radius="sharp"] .embed-workspace,
  html[data-radius="sharp"] .yt-card,
  html[data-radius="sharp"] input,
  html[data-radius="sharp"] select,
  html[data-radius="sharp"] textarea { border-radius: 0 !important; }

  @media (prefers-reduced-motion: reduce) {
    .home-explore-btn span { transition: none; }
  }

  html[data-card-density="compact"] #games-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 155px), 1fr));
  }

  html[data-card-density="roomy"] #games-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  }

  html[data-theme="lavender"] {
    color-scheme: light;
    --bg-color: #f2edff;
    --text-color: #24163c;
    --accent-color: #7041c4;
    --border-color: #cfbee9;
    --panel-bg: #fff;
    --modal-bg: #e8defb;
    --muted-text: #655779;
    --appearance-surface: #fff;
    --appearance-raised: #e8defb;
    --appearance-hover: #f1e8ff;
    --appearance-border: #cfbee9;
    --appearance-hero: radial-gradient(ellipse at 88% 10%, #d8c4ff 0, transparent 40%), linear-gradient(135deg, #fff, #e8defb);
    --appearance-hero-muted: #655779;
    --appearance-accent-ink: #fff;
  }

  html[data-theme="forest"] {
    color-scheme: dark;
    --bg-color: #081b14;
    --text-color: #e5f5eb;
    --accent-color: #66d99a;
    --border-color: #28523d;
    --panel-bg: #10291e;
    --modal-bg: #163625;
    --muted-text: #a0c4ad;
    --appearance-surface: #10291e;
    --appearance-raised: #163625;
    --appearance-hover: #204631;
    --appearance-border: #28523d;
    --appearance-hero: radial-gradient(ellipse at 88% 8%, #286644 0, transparent 42%), linear-gradient(135deg, #163625, #081b14);
    --appearance-hero-muted: #b4d2bd;
    --appearance-accent-ink: #092117;
  }

  html[data-theme="cherry"] {
    color-scheme: dark;
    --bg-color: #210b18;
    --text-color: #ffeaf1;
    --accent-color: #ff668c;
    --border-color: #63243d;
    --panel-bg: #351225;
    --modal-bg: #46182e;
    --muted-text: #d6a0b2;
    --appearance-surface: #351225;
    --appearance-raised: #46182e;
    --appearance-hover: #5a2039;
    --appearance-border: #63243d;
    --appearance-hero: radial-gradient(ellipse at 88% 8%, #852d50 0, transparent 42%), linear-gradient(135deg, #46182e, #210b18);
    --appearance-hero-muted: #e2b4c2;
    --appearance-accent-ink: #2b0c19;
  }

  html[data-theme="midnight"] {
    color-scheme: dark;
    --bg-color: #071329;
    --text-color: #e8f1ff;
    --accent-color: #68c8ff;
    --border-color: #1d4770;
    --panel-bg: #0d2140;
    --modal-bg: #123056;
    --muted-text: #9db8d8;
    --appearance-surface: #0d2140;
    --appearance-raised: #123056;
    --appearance-hover: #1a3e68;
    --appearance-border: #1d4770;
    --appearance-hero: radial-gradient(ellipse at 88% 8%, #165c89 0, transparent 42%), linear-gradient(135deg, #123056, #071329);
    --appearance-hero-muted: #b0c8e5;
    --appearance-accent-ink: #07182b;
  }

  html[data-theme="solar"] {
    color-scheme: light;
    --bg-color: #fff4d1;
    --text-color: #33230b;
    --accent-color: #bd5c00;
    --border-color: #e5c77c;
    --panel-bg: #fffaf0;
    --modal-bg: #f6e5b5;
    --muted-text: #735c31;
    --appearance-surface: #fffaf0;
    --appearance-raised: #f6e5b5;
    --appearance-hover: #ffedc0;
    --appearance-border: #e5c77c;
    --appearance-hero: radial-gradient(ellipse at 88% 8%, #ffd75e 0, transparent 42%), linear-gradient(135deg, #fffaf0, #f6e5b5);
    --appearance-hero-muted: #735c31;
    --appearance-accent-ink: #fff;
  }

  html[data-theme="terminal"] {
    color-scheme: dark;
    --bg-color: #06110a;
    --text-color: #c9ffd5;
    --accent-color: #55ff78;
    --border-color: #1e6733;
    --panel-bg: #0a1c10;
    --modal-bg: #102a18;
    --muted-text: #85c995;
    --appearance-surface: #0a1c10;
    --appearance-raised: #102a18;
    --appearance-hover: #153b20;
    --appearance-border: #1e6733;
    --appearance-hero: radial-gradient(ellipse at 88% 8%, #145c27 0, transparent 42%), linear-gradient(135deg, #102a18, #06110a);
    --appearance-hero-muted: #a4e5b1;
    --appearance-accent-ink: #06110a;
  }

  html[data-accent="tangerine"] { --accent-color: #f07832; }
  html[data-accent="royal-blue"] { --accent-color: #477cf5; }
  html[data-accent="gold"] { --accent-color: #e4b62f; }
  html[data-accent="hot-pink"] { --accent-color: #f044a1; }
  html[data-accent="ice-blue"] { --accent-color: #55c9e8; }
  html[data-accent="lime"] { --accent-color: #8ecf38; }
  html[data-theme="high-contrast"]:not([data-accent]) { --accent-color: #ffff00; }
</style>
</html>
Displaying exported <2></2>
<div class="html"></div>

  <script>
    
  </script>
</body>
</html>
