/* Pattern Train — Storybook Wooden Toy & Watercolor SVG Art */
(function () {
  "use strict";

  function spokeWheel(cx, cy, r) {
    return (
      '<g class="wheel-spin">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#c88d42" stroke="#5c3618" stroke-width="3"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.68).toFixed(1) + '" fill="#7a4c23" stroke="#e8b86d" stroke-width="1.8"/>' +
        '<line x1="' + (cx - r * 0.65).toFixed(1) + '" y1="' + cy + '" x2="' + (cx + r * 0.65).toFixed(1) + '" y2="' + cy + '" stroke="#e8b86d" stroke-width="2.4"/>' +
        '<line x1="' + cx + '" y1="' + (cy - r * 0.65).toFixed(1) + '" x2="' + cx + '" y2="' + (cy + r * 0.65).toFixed(1) + '" stroke="#e8b86d" stroke-width="2.4"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.24).toFixed(1) + '" fill="#ffd676" stroke="#5c3618" stroke-width="1.8"/>' +
      '</g>'
    );
  }

  // Heirloom wooden steam locomotive facing right (matches locomotive-hero.webp palette!)
  function renderEngine() {
    return (
      '<div class="steam-layer" id="steamLayer" aria-hidden="true"></div>' +
      '<button type="button" class="whistle-btn" id="whistleBtn" aria-label="Blow the train whistle!">' +
        '<svg viewBox="0 0 36 36" aria-hidden="true">' +
          '<path d="M12 24V12l13-3v12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="9.5" cy="24.5" r="3.6" fill="currentColor"/>' +
          '<circle cx="22.5" cy="21.5" r="3.6" fill="currentColor"/>' +
          '<path d="M12 16l13-3" stroke="currentColor" stroke-width="2.5"/>' +
        '</svg>' +
      '</button>' +
      '<svg class="engine-svg" viewBox="0 0 230 165" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="engRed" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#e05848"/>' +
            '<stop offset="55%" stop-color="#b93326"/>' +
            '<stop offset="100%" stop-color="#7f1d14"/>' +
          '</linearGradient>' +
          '<linearGradient id="engGreen" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#3f7d5a"/>' +
            '<stop offset="100%" stop-color="#1e442f"/>' +
          '</linearGradient>' +
          '<linearGradient id="engBrass" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#ffe28c"/>' +
            '<stop offset="55%" stop-color="#d8972c"/>' +
            '<stop offset="100%" stop-color="#8c570c"/>' +
          '</linearGradient>' +
        '</defs>' +
        // Left iron coupler
        '<rect x="0" y="114" width="18" height="9" rx="4" fill="#3a2d24"/>' +
        // Cab roof
        '<path d="M14 42 Q52 30 92 42 L92 50 L14 50 Z" fill="url(#engGreen)" stroke="#3d2211" stroke-width="2.8"/>' +
        '<path d="M18 44 Q52 34 88 44" fill="none" stroke="#ffd87a" stroke-width="2"/>' +
        // Cab body
        '<rect x="20" y="48" width="66" height="68" rx="6" fill="url(#engRed)" stroke="#4a1d14" stroke-width="2.8"/>' +
        // Arched cab window
        '<path d="M35 64 Q53 50 71 64 L71 88 L35 88 Z" fill="#fff4d2" stroke="#b97b2c" stroke-width="4"/>' +
        '<line x1="53" y1="57" x2="53" y2="88" stroke="#b97b2c" stroke-width="3"/>' +
        '<line x1="35" y1="74" x2="71" y2="74" stroke="#b97b2c" stroke-width="3"/>' +
        // Boiler
        '<rect x="82" y="64" width="98" height="50" rx="12" fill="url(#engRed)" stroke="#4a1d14" stroke-width="2.8"/>' +
        // Green smokebox front
        '<rect x="148" y="63" width="38" height="52" rx="10" fill="url(#engGreen)" stroke="#1b3a28" stroke-width="2.8"/>' +
        // Brass boiler bands
        '<rect x="104" y="64" width="8" height="50" fill="url(#engBrass)"/>' +
        '<rect x="142" y="63" width="8" height="52" fill="url(#engBrass)"/>' +
        // Steam dome
        '<path d="M112 64 C112 46 136 46 136 64 Z" fill="url(#engRed)" stroke="#4a1d14" stroke-width="2.4"/>' +
        '<circle cx="124" cy="49" r="5" fill="url(#engBrass)" stroke="#5c3618" stroke-width="1.6"/>' +
        // Smokestack
        '<path d="M158 64 L154 28 L180 28 L176 64 Z" fill="url(#engGreen)" stroke="#1b3a28" stroke-width="2.6"/>' +
        '<path d="M148 22 L186 22 L181 33 L153 33 Z" fill="url(#engBrass)" stroke="#5c3618" stroke-width="2.4"/>' +
        // Brass headlamp
        '<rect x="180" y="54" width="16" height="16" rx="4" fill="url(#engBrass)" stroke="#5c3618" stroke-width="2.2"/>' +
        '<ellipse cx="196" cy="62" rx="5" ry="7" fill="#fff8d6" stroke="#8c570c" stroke-width="2"/>' +
        // Front nose cap
        '<ellipse cx="187" cy="89" rx="9" ry="22" fill="url(#engRed)" stroke="#4a1d14" stroke-width="2.4"/>' +
        '<circle cx="193" cy="89" r="5" fill="url(#engBrass)" stroke="#5c3618" stroke-width="1.8"/>' +
        // Wooden chassis bar
        '<rect x="12" y="110" width="184" height="18" rx="6" fill="url(#engGreen)" stroke="#1b3a28" stroke-width="2.6"/>' +
        // Cowcatcher
        '<polygon points="194,110 226,144 190,144" fill="url(#engRed)" stroke="#4a1d14" stroke-width="2.6"/>' +
        '<line x1="196" y1="120" x2="216" y2="144" stroke="#ffd87a" stroke-width="2.2"/>' +
        '<line x1="194" y1="130" x2="205" y2="144" stroke="#ffd87a" stroke-width="2.2"/>' +
        // Spoked wooden wheels
        spokeWheel(48, 138, 22) +
        spokeWheel(106, 138, 22) +
        spokeWheel(164, 144, 16) +
        // Brass connecting rod
        '<rect x="44" y="135" width="66" height="7" rx="3.5" fill="url(#engBrass)" stroke="#5c3618" stroke-width="1.6"/>' +
      '</svg>'
    );
  }

  // Painted wooden flatbed cargo car with couplers & spoked wheels
  function renderCarBase(isTarget) {
    const bedFill = isTarget ? "#d89a38" : "#8b562e";
    const bedStroke = isTarget ? "#7d4b0a" : "#4b2a12";
    const trimFill = isTarget ? "#ffe38e" : "#d99d56";
    return (
      '<svg class="car-base-svg" viewBox="0 0 160 62" aria-hidden="true">' +
        // Left & right iron couplers
        '<rect x="0" y="21" width="14" height="8" rx="3.5" fill="#3a2d24"/>' +
        '<rect x="146" y="21" width="14" height="8" rx="3.5" fill="#3a2d24"/>' +
        // Wooden flatbed body
        '<rect x="10" y="8" width="140" height="24" rx="7" fill="' + bedFill + '" stroke="' + bedStroke + '" stroke-width="3"/>' +
        '<rect x="14" y="12" width="132" height="6" rx="3" fill="' + trimFill + '" opacity="0.72"/>' +
        // Side stakes
        '<rect x="16" y="2" width="9" height="16" rx="3" fill="' + trimFill + '" stroke="' + bedStroke + '" stroke-width="2"/>' +
        '<rect x="135" y="2" width="9" height="16" rx="3" fill="' + trimFill + '" stroke="' + bedStroke + '" stroke-width="2"/>' +
        // Wheels
        spokeWheel(44, 42, 16) +
        spokeWheel(116, 42, 16) +
      '</svg>'
    );
  }

  // Vintage glowing railway lantern helper
  function lanternSvg(glassTop, glassBot, glowColor, rimColor) {
    const uid = "l_" + glassTop.replace("#", "");
    return (
      '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="' + uid + '" cx="50%" cy="48%" r="48%">' +
            '<stop offset="0%" stop-color="#fffef5"/>' +
            '<stop offset="38%" stop-color="' + glassTop + '"/>' +
            '<stop offset="100%" stop-color="' + glassBot + '"/>' +
          '</radialGradient>' +
        '</defs>' +
        // Soft outer lantern glow
        '<circle cx="50" cy="56" r="38" fill="' + glowColor + '" opacity="0.34"/>' +
        // Brass handle loop
        '<path d="M36 22 C36 8 64 8 64 22" fill="none" stroke="#b97b1e" stroke-width="5.5" stroke-linecap="round"/>' +
        // Lantern cap
        '<path d="M30 28 Q50 16 70 28 L66 34 L34 34 Z" fill="#d99a32" stroke="#613a0a" stroke-width="2.8"/>' +
        // Glowing colored glass globe
        '<rect x="27" y="33" width="46" height="44" rx="14" fill="url(#' + uid + ')" stroke="' + rimColor + '" stroke-width="3.2"/>' +
        // Warm inner flame highlight
        '<ellipse cx="50" cy="56" rx="9" ry="13" fill="#fffbe6" opacity="0.82"/>' +
        '<path d="M35 41 Q39 38 42 48" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>' +
        // Brass guard bars
        '<line x1="39" y1="34" x2="39" y2="76" stroke="#855110" stroke-width="2.2" opacity="0.55"/>' +
        '<line x1="61" y1="34" x2="61" y2="76" stroke="#855110" stroke-width="2.2" opacity="0.55"/>' +
        // Brass base
        '<rect x="24" y="75" width="52" height="12" rx="5" fill="#d99a32" stroke="#613a0a" stroke-width="2.8"/>' +
      '</svg>'
    );
  }

  // Rich tactile cargo item SVGs
  const ITEMS = {
    // World 1: Color Lanterns
    red: function () {
      return lanternSvg("#ff6357", "#b81d18", "#ff5247", "#7a1410");
    },
    blue: function () {
      return lanternSvg("#54b4ff", "#175ca8", "#3ea4ff", "#0e3b70");
    },
    yellow: function () {
      return lanternSvg("#ffe359", "#d48a0c", "#ffd633", "#8c5705");
    },
    green: function () {
      return lanternSvg("#59d97f", "#1a7d3e", "#3ecf6e", "#105228");
    },

    // World 2: Hand-painted wooden shape blocks
    star: function () {
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          '<defs><linearGradient id="stG" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#ffe678"/><stop offset="100%" stop-color="#df8c16"/>' +
          '</linearGradient></defs>' +
          '<polygon points="50,10 62,35 90,39 70,58 75,86 50,73 25,86 30,58 10,39 38,35" fill="url(#stG)" stroke="#7c4709" stroke-width="4" stroke-linejoin="round"/>' +
          '<polygon points="50,20 58,38 77,41 63,54 67,73 50,64 33,73 37,54 23,41 42,38" fill="#fff3b8" opacity="0.45"/>' +
        '</svg>'
      );
    },
    circle: function () {
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          '<defs><radialGradient id="ciG" cx="35%" cy="30%" r="68%">' +
            '<stop offset="0%" stop-color="#ff8d7a"/><stop offset="65%" stop-color="#db4435"/><stop offset="100%" stop-color="#962218"/>' +
          '</radialGradient></defs>' +
          '<circle cx="50" cy="50" r="38" fill="url(#ciG)" stroke="#691710" stroke-width="4"/>' +
          '<circle cx="50" cy="50" r="28" fill="none" stroke="#ffd6cf" stroke-width="3" opacity="0.5"/>' +
          '<ellipse cx="37" cy="34" rx="10" ry="6" transform="rotate(-28 37 34)" fill="#ffffff" opacity="0.48"/>' +
        '</svg>'
      );
    },
    triangle: function () {
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          '<defs><linearGradient id="trG" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#64d4e0"/><stop offset="100%" stop-color="#1c7a96"/>' +
          '</linearGradient></defs>' +
          '<path d="M50 13 L88 83 Q90 87 85 87 L15 87 Q10 87 12 83 Z" fill="url(#trG)" stroke="#11495c" stroke-width="4" stroke-linejoin="round"/>' +
          '<path d="M50 26 L75 76 L25 76 Z" fill="#c7f6fb" opacity="0.32"/>' +
        '</svg>'
      );
    },
    heart: function () {
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          '<defs><radialGradient id="htG" cx="35%" cy="28%" r="72%">' +
            '<stop offset="0%" stop-color="#ff9ec4"/><stop offset="65%" stop-color="#dc4282"/><stop offset="100%" stop-color="#961c50"/>' +
          '</radialGradient></defs>' +
          '<path d="M50 86 C48 86 14 62 14 37 C14 21 26 13 38 15 C44 16 48 20 50 25 C52 20 56 16 62 15 C74 13 86 21 86 37 C86 62 52 86 50 86 Z" fill="url(#htG)" stroke="#681236" stroke-width="4" stroke-linejoin="round"/>' +
          '<ellipse cx="33" cy="31" rx="8" ry="5" transform="rotate(-26 33 31)" fill="#ffffff" opacity="0.52"/>' +
        '</svg>'
      );
    },

    // World 3: Storybook Nature Cargo
    apple: function () {
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          '<defs><radialGradient id="apG" cx="35%" cy="32%" r="68%">' +
            '<stop offset="0%" stop-color="#ff7a63"/><stop offset="58%" stop-color="#d62b22"/><stop offset="100%" stop-color="#871410"/>' +
          '</radialGradient></defs>' +
          '<path d="M50 28 C51 18 55 12 60 10" fill="none" stroke="#5c3618" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M54 20 C64 11 77 14 77 24 C67 28 57 27 54 20 Z" fill="#49a853" stroke="#225e29" stroke-width="2.6"/>' +
          '<path d="M50 31 C36 22 17 31 18 54 C19 76 34 89 46 86 C48 85 52 85 54 86 C66 89 81 76 82 54 C83 31 64 22 50 31 Z" fill="url(#apG)" stroke="#66120d" stroke-width="3.6"/>' +
          '<ellipse cx="34" cy="46" rx="7" ry="12" transform="rotate(-18 34 46)" fill="#ffffff" opacity="0.42"/>' +
        '</svg>'
      );
    },
    pinecone: function () {
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          '<path d="M50 11 L50 22" stroke="#523015" stroke-width="5" stroke-linecap="round"/>' +
          '<ellipse cx="50" cy="56" rx="28" ry="34" fill="#7c4b23" stroke="#45250d" stroke-width="3.5"/>' +
          // Layered woodland scales
          '<path d="M35 30 Q50 40 65 30 Q50 18 35 30 Z" fill="#b4753d" stroke="#4d290e" stroke-width="2.4"/>' +
          '<path d="M26 44 Q40 55 50 45 Q38 34 26 44 Z" fill="#c48349" stroke="#4d290e" stroke-width="2.4"/>' +
          '<path d="M50 45 Q60 55 74 44 Q62 34 50 45 Z" fill="#a86832" stroke="#4d290e" stroke-width="2.4"/>' +
          '<path d="M24 60 Q38 71 50 61 Q38 49 24 60 Z" fill="#b9773e" stroke="#4d290e" stroke-width="2.4"/>' +
          '<path d="M50 61 Q62 71 76 60 Q62 49 50 61 Z" fill="#9d5f2c" stroke="#4d290e" stroke-width="2.4"/>' +
          '<path d="M31 76 Q50 88 69 76 Q50 64 31 76 Z" fill="#c6854b" stroke="#4d290e" stroke-width="2.4"/>' +
        '</svg>'
      );
    },
    sunflower: function () {
      let petals = "";
      for (let i = 0; i < 12; i++) {
        const ang = i * 30;
        petals += '<ellipse cx="50" cy="21" rx="8.5" ry="18" fill="' + (i % 2 ? "#ffc928" : "#ffe054") + '" stroke="#a86708" stroke-width="2.2" transform="rotate(' + ang + ' 50 50)"/>';
      }
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          petals +
          '<circle cx="50" cy="50" r="20" fill="#6b3e1b" stroke="#3e200a" stroke-width="3.2"/>' +
          '<circle cx="44" cy="45" r="2.2" fill="#c68b4a"/><circle cx="54" cy="43" r="2.2" fill="#c68b4a"/>' +
          '<circle cx="50" cy="52" r="2.2" fill="#c68b4a"/><circle cx="43" cy="56" r="2.2" fill="#c68b4a"/>' +
          '<circle cx="57" cy="55" r="2.2" fill="#c68b4a"/>' +
        '</svg>'
      );
    },
    acorn: function () {
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          '<defs><radialGradient id="acG" cx="35%" cy="35%" r="68%">' +
            '<stop offset="0%" stop-color="#e3a664"/><stop offset="100%" stop-color="#8c501f"/>' +
          '</radialGradient></defs>' +
          '<path d="M50 10 C53 15 53 20 50 24" fill="none" stroke="#4f2c11" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M26 42 C24 68 38 84 50 90 C62 84 76 68 74 42 Z" fill="url(#acG)" stroke="#522c10" stroke-width="3.6"/>' +
          '<ellipse cx="38" cy="57" rx="5" ry="11" transform="rotate(-12 38 57)" fill="#fff2d6" opacity="0.4"/>' +
          '<path d="M20 43 C20 24 35 19 50 19 C65 19 80 24 80 43 Q50 50 20 43 Z" fill="#6e3e1c" stroke="#3f210b" stroke-width="3.6"/>' +
          '<path d="M30 33 L42 42 M45 27 L58 41 M60 27 L70 38 M38 26 L28 38 M55 26 L43 41 M70 30 L58 42" stroke="#9e6334" stroke-width="2" opacity="0.7"/>' +
        '</svg>'
      );
    },
    butterfly: function () {
      return (
        '<svg viewBox="0 0 100 100" aria-hidden="true">' +
          // Upper wings
          '<path d="M49 48 C34 18 8 18 11 43 C13 56 31 58 49 52 Z" fill="#46a8f5" stroke="#18497a" stroke-width="3.2"/>' +
          '<path d="M51 48 C66 18 92 18 89 43 C87 56 69 58 51 52 Z" fill="#46a8f5" stroke="#18497a" stroke-width="3.2"/>' +
          // Lower wings
          '<path d="M49 53 C30 56 17 70 25 81 C34 90 48 79 49 62 Z" fill="#79c7ff" stroke="#18497a" stroke-width="3.2"/>' +
          '<path d="M51 53 C70 56 83 70 75 81 C66 90 52 79 51 62 Z" fill="#79c7ff" stroke="#18497a" stroke-width="3.2"/>' +
          // Wing gold spots
          '<circle cx="27" cy="39" r="6" fill="#ffe270"/><circle cx="73" cy="39" r="6" fill="#ffe270"/>' +
          '<circle cx="34" cy="70" r="4" fill="#ffe270"/><circle cx="66" cy="70" r="4" fill="#ffe270"/>' +
          // Body & antennae
          '<rect x="46" y="34" width="8" height="40" rx="4" fill="#3c2618"/>' +
          '<path d="M48 35 C44 24 38 20 35 21" fill="none" stroke="#3c2618" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M52 35 C56 24 62 20 65 21" fill="none" stroke="#3c2618" stroke-width="2.6" stroke-linecap="round"/>' +
        '</svg>'
      );
    },
  };

  function renderItem(id) {
    return ITEMS[id] ? ITEMS[id]() : "";
  }

  function renderStarSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.8 1.2 6.9L12 17.7 5.8 21 7 14.1 2 9.3l6.9-1z" fill="currentColor"/></svg>';
  }

  window.PatternArt = {
    renderEngine: renderEngine,
    renderCarBase: renderCarBase,
    renderItem: renderItem,
    renderStarSvg: renderStarSvg,
  };
})();
