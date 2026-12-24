/* Storybook SVG illustrations for Letter Sound Hunt — Stewart Homeschooling Resources */
window.LSH_ART = (function () {
  "use strict";

  const ITEMS = {
    A: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="ap-r" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#ff7a6b"/>
          <stop offset="55%" stop-color="#dc3528"/>
          <stop offset="100%" stop-color="#9e1c14"/>
        </radialGradient>
        <linearGradient id="ap-lf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8cd662"/>
          <stop offset="100%" stop-color="#3f8732"/>
        </linearGradient>
      </defs>
      <path d="M60 28 C58 14 66 9 72 11" fill="none" stroke="#6c3f1d" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M62 24 C74 10 92 14 88 26 C82 34 68 32 62 24 Z" fill="url(#ap-lf)" stroke="#2d6423" stroke-width="2"/>
      <path d="M60 32 C42 22 18 34 20 62 C22 92 42 106 56 102 C59 101 61 101 64 102 C78 106 98 92 100 62 C102 34 78 22 60 32 Z" fill="url(#ap-r)" stroke="#7f1510" stroke-width="2.5"/>
      <ellipse cx="42" cy="50" rx="9" ry="16" transform="rotate(-18 42 50)" fill="rgba(255,255,255,0.34)"/>
      <circle cx="48" cy="64" r="3.4" fill="#3a1712"/><circle cx="72" cy="64" r="3.4" fill="#3a1712"/>
      <circle cx="49" cy="62.8" r="1.2" fill="#fff"/><circle cx="73" cy="62.8" r="1.2" fill="#fff"/>
      <ellipse cx="39" cy="71" rx="5.5" ry="3.2" fill="#ff9e94" opacity="0.7"/>
      <ellipse cx="81" cy="71" rx="5.5" ry="3.2" fill="#ff9e94" opacity="0.7"/>
      <path d="M53 72 Q60 79 67 72" fill="none" stroke="#3a1712" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,

    B: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="br-fur" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#c4824b"/>
          <stop offset="65%" stop-color="#8f5327"/>
          <stop offset="100%" stop-color="#643616"/>
        </radialGradient>
      </defs>
      <circle cx="30" cy="34" r="16" fill="url(#br-fur)" stroke="#532b10" stroke-width="2.5"/>
      <circle cx="30" cy="34" r="8.5" fill="#e6b68a"/>
      <circle cx="90" cy="34" r="16" fill="url(#br-fur)" stroke="#532b10" stroke-width="2.5"/>
      <circle cx="90" cy="34" r="8.5" fill="#e6b68a"/>
      <ellipse cx="60" cy="66" rx="41" ry="38" fill="url(#br-fur)" stroke="#532b10" stroke-width="2.6"/>
      <ellipse cx="60" cy="76" rx="22" ry="17" fill="#f1cfa8"/>
      <ellipse cx="60" cy="68" rx="9" ry="6.5" fill="#3a1f0e"/>
      <ellipse cx="58" cy="66" rx="3" ry="1.8" fill="rgba(255,255,255,0.45)"/>
      <circle cx="43" cy="56" r="4.5" fill="#2c1608"/><circle cx="77" cy="56" r="4.5" fill="#2c1608"/>
      <circle cx="44.4" cy="54.4" r="1.6" fill="#fff"/><circle cx="78.4" cy="54.4" r="1.6" fill="#fff"/>
      <ellipse cx="33" cy="66" rx="6" ry="3.5" fill="#e88a78" opacity="0.55"/>
      <ellipse cx="87" cy="66" rx="6" ry="3.5" fill="#e88a78" opacity="0.55"/>
      <path d="M60 74 L60 80 M52 80 Q60 87 68 80" fill="none" stroke="#3a1f0e" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,

    C: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="ct-g" cx="42%" cy="34%" r="66%">
          <stop offset="0%" stop-color="#ffbe6b"/>
          <stop offset="65%" stop-color="#e88b35"/>
          <stop offset="100%" stop-color="#ba5e18"/>
        </radialGradient>
      </defs>
      <path d="M24 58 L20 20 L48 36 Z" fill="url(#ct-g)" stroke="#854110" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M28 50 L26 28 L43 38 Z" fill="#f7a8b0"/>
      <path d="M96 58 L100 20 L72 36 Z" fill="url(#ct-g)" stroke="#854110" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M92 50 L94 28 L77 38 Z" fill="#f7a8b0"/>
      <ellipse cx="60" cy="68" rx="39" ry="35" fill="url(#ct-g)" stroke="#854110" stroke-width="2.6"/>
      <path d="M52 34 L54 45 M60 33 L60 46 M68 34 L66 45" stroke="#b25512" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="60" cy="78" rx="18" ry="13" fill="#fff1db"/>
      <polygon points="60,74 54,68 66,68" fill="#e56b7d"/>
      <circle cx="44" cy="60" r="4.8" fill="#2c190a"/><circle cx="76" cy="60" r="4.8" fill="#2c190a"/>
      <circle cx="45.5" cy="58.4" r="1.7" fill="#fff"/><circle cx="77.5" cy="58.4" r="1.7" fill="#fff"/>
      <path d="M52 78 Q56 83 60 77 Q64 83 68 78" fill="none" stroke="#4a260c" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M16 68 L36 70 M15 76 L35 76 M104 68 L84 70 M105 76 L85 76" stroke="#6c360e" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,

    D: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="dk-y" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#fff07c"/>
          <stop offset="60%" stop-color="#f8c928"/>
          <stop offset="100%" stop-color="#d69110"/>
        </radialGradient>
      </defs>
      <path d="M22 76 C22 56 44 54 64 58 C84 62 100 54 102 68 C102 88 86 100 56 100 C32 100 22 90 22 76 Z" fill="url(#dk-y)" stroke="#9e640a" stroke-width="2.6"/>
      <circle cx="46" cy="44" r="24" fill="url(#dk-y)" stroke="#9e640a" stroke-width="2.6"/>
      <path d="M40 21 C44 13 51 15 48 22 C53 16 58 20 53 24" fill="#f8c928" stroke="#9e640a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M24 46 C12 46 11 55 23 57 C29 58 34 55 34 50 C34 46 29 46 24 46 Z" fill="#f27a24" stroke="#9c4209" stroke-width="2.2"/>
      <path d="M52 72 C64 66 80 72 78 82 C72 88 54 86 52 72 Z" fill="#f4b71a" stroke="#9e640a" stroke-width="2.2"/>
      <circle cx="40" cy="41" r="4.4" fill="#2b1908"/><circle cx="41.4" cy="39.5" r="1.6" fill="#fff"/>
      <ellipse cx="48" cy="49" rx="5.5" ry="3.2" fill="#f48c6b" opacity="0.65"/>
      <path d="M18 102 Q36 96 54 102 T90 102 T108 100" fill="none" stroke="#5bb4d4" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    </svg>`,

    F: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="fg-g" cx="42%" cy="34%" r="66%">
          <stop offset="0%" stop-color="#8be063"/>
          <stop offset="65%" stop-color="#4da83a"/>
          <stop offset="100%" stop-color="#2c7022"/>
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="92" rx="18" ry="11" fill="#3b8c2c" stroke="#22571a" stroke-width="2.4"/>
      <ellipse cx="88" cy="92" rx="18" ry="11" fill="#3b8c2c" stroke="#22571a" stroke-width="2.4"/>
      <ellipse cx="60" cy="72" rx="39" ry="31" fill="url(#fg-g)" stroke="#22571a" stroke-width="2.6"/>
      <ellipse cx="60" cy="82" rx="24" ry="16" fill="#dff5b5"/>
      <circle cx="40" cy="38" r="15" fill="url(#fg-g)" stroke="#22571a" stroke-width="2.5"/>
      <circle cx="80" cy="38" r="15" fill="url(#fg-g)" stroke="#22571a" stroke-width="2.5"/>
      <circle cx="40" cy="38" r="9.5" fill="#fffdf5"/>
      <circle cx="80" cy="38" r="9.5" fill="#fffdf5"/>
      <circle cx="41" cy="38" r="5" fill="#1f2c16"/><circle cx="79" cy="38" r="5" fill="#1f2c16"/>
      <circle cx="42.5" cy="36.2" r="1.8" fill="#fff"/><circle cx="80.5" cy="36.2" r="1.8" fill="#fff"/>
      <ellipse cx="30" cy="64" rx="6" ry="3.6" fill="#f59a8c" opacity="0.6"/>
      <ellipse cx="90" cy="64" rx="6" ry="3.6" fill="#f59a8c" opacity="0.6"/>
      <path d="M38 64 Q60 79 82 64" fill="none" stroke="#1e4d17" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,

    G: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="gt-w" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#fffcf5"/>
          <stop offset="70%" stop-color="#ebe0cc"/>
          <stop offset="100%" stop-color="#c9b89c"/>
        </radialGradient>
      </defs>
      <path d="M44 30 C38 14 26 14 24 22 C30 22 36 28 38 35 Z" fill="#a88864" stroke="#634b30" stroke-width="2.2"/>
      <path d="M76 30 C82 14 94 14 96 22 C90 22 84 28 82 35 Z" fill="#a88864" stroke="#634b30" stroke-width="2.2"/>
      <ellipse cx="24" cy="48" rx="14" ry="7" transform="rotate(-18 24 48)" fill="url(#gt-w)" stroke="#7c684e" stroke-width="2.3"/>
      <ellipse cx="96" cy="48" rx="14" ry="7" transform="rotate(18 96 48)" fill="url(#gt-w)" stroke="#7c684e" stroke-width="2.3"/>
      <path d="M52 94 L60 110 L68 94 Z" fill="#dfd2bc" stroke="#7c684e" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M30 46 C30 28 90 28 90 46 C90 74 78 96 60 96 C42 96 30 74 30 46 Z" fill="url(#gt-w)" stroke="#7c684e" stroke-width="2.6"/>
      <ellipse cx="60" cy="79" rx="17" ry="12" fill="#f7d5cf"/>
      <circle cx="45" cy="54" r="4.4" fill="#2c2116"/><circle cx="75" cy="54" r="4.4" fill="#2c2116"/>
      <circle cx="46.3" cy="52.6" r="1.5" fill="#fff"/><circle cx="76.3" cy="52.6" r="1.5" fill="#fff"/>
      <circle cx="54" cy="75" r="2.2" fill="#7c4a46"/><circle cx="66" cy="75" r="2.2" fill="#7c4a46"/>
      <path d="M53 84 Q60 90 67 84" fill="none" stroke="#63423c" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    H: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="ht-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe58f"/>
          <stop offset="100%" stop-color="#dba13a"/>
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="80" rx="50" ry="18" fill="url(#ht-s)" stroke="#915f16" stroke-width="2.8"/>
      <path d="M29 76 C29 40 42 28 60 28 C78 28 91 40 91 76 Z" fill="url(#ht-s)" stroke="#915f16" stroke-width="2.8"/>
      <path d="M29 66 Q60 76 91 66 L91 76 Q60 86 29 76 Z" fill="#e04f47" stroke="#8f231e" stroke-width="2.2"/>
      <circle cx="84" cy="68" r="8" fill="#fff8e1" stroke="#c7831a" stroke-width="2"/>
      <circle cx="84" cy="68" r="3.5" fill="#f5b329"/>
      <path d="M24 82 Q60 93 96 82" fill="none" stroke="#b87c22" stroke-width="2" stroke-dasharray="4 4"/>
    </svg>`,

    L: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="lf-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#9ce364"/>
          <stop offset="55%" stop-color="#53ab3b"/>
          <stop offset="100%" stop-color="#2c7025"/>
        </linearGradient>
      </defs>
      <path d="M24 98 C34 86 42 78 52 68" fill="none" stroke="#5e3a1a" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M36 86 C18 60 32 24 92 20 C94 74 66 98 36 86 Z" fill="url(#lf-g)" stroke="#23571d" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M38 84 C54 68 70 48 86 26" fill="none" stroke="#d9f7b5" stroke-width="3" stroke-linecap="round"/>
      <path d="M52 70 L46 52 M64 56 L58 40 M58 64 L74 62 M70 48 L82 46" fill="none" stroke="#d9f7b5" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

    M: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="ms-g" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#d4dce3"/>
          <stop offset="65%" stop-color="#9aa6b2"/>
          <stop offset="100%" stop-color="#6c7885"/>
        </radialGradient>
      </defs>
      <circle cx="30" cy="38" r="20" fill="url(#ms-g)" stroke="#4f5a66" stroke-width="2.5"/>
      <circle cx="30" cy="38" r="12" fill="#f7b2bf"/>
      <circle cx="90" cy="38" r="20" fill="url(#ms-g)" stroke="#4f5a66" stroke-width="2.5"/>
      <circle cx="90" cy="38" r="12" fill="#f7b2bf"/>
      <path d="M26 62 C26 38 94 38 94 62 C94 86 76 100 60 100 C44 100 26 86 26 62 Z" fill="url(#ms-g)" stroke="#4f5a66" stroke-width="2.6"/>
      <circle cx="45" cy="60" r="4.8" fill="#232830"/><circle cx="75" cy="60" r="4.8" fill="#232830"/>
      <circle cx="46.4" cy="58.4" r="1.7" fill="#fff"/><circle cx="76.4" cy="58.4" r="1.7" fill="#fff"/>
      <ellipse cx="60" cy="78" rx="8" ry="6" fill="#eb738b" stroke="#9e3b50" stroke-width="2"/>
      <path d="M52 87 Q60 93 68 87" fill="none" stroke="#3c444d" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M16 74 L38 76 M17 82 L38 81 M104 74 L82 76 M103 82 L82 81" stroke="#4f5a66" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,

    N: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="ns-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c48a4f"/>
          <stop offset="100%" stop-color="#7a4c21"/>
        </linearGradient>
      </defs>
      <ellipse cx="46" cy="50" rx="13" ry="17" transform="rotate(-12 46 50)" fill="#9ce0f5" stroke="#3f8aa3" stroke-width="2.4"/>
      <ellipse cx="74" cy="50" rx="13" ry="17" transform="rotate(12 74 50)" fill="#a8e6f7" stroke="#3f8aa3" stroke-width="2.4"/>
      <ellipse cx="60" cy="46" rx="13" ry="18" fill="#b7ecfa" stroke="#3f8aa3" stroke-width="2.4"/>
      <circle cx="57" cy="42" r="1.8" fill="#4f99b3"/><circle cx="64" cy="48" r="1.6" fill="#4f99b3"/>
      <circle cx="44" cy="47" r="1.6" fill="#4f99b3"/><circle cx="76" cy="47" r="1.6" fill="#4f99b3"/>
      <path d="M18 60 C18 88 36 100 60 100 C84 100 102 88 102 60 C84 70 36 70 18 60 Z" fill="url(#ns-b)" stroke="#593312" stroke-width="2.6"/>
      <path d="M22 68 Q60 80 98 68 M26 78 Q60 90 94 78 M34 88 Q60 96 86 88" fill="none" stroke="#593312" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M14 63 L34 72 M106 63 L86 72" stroke="#7a4c21" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,

    O: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="oc-p" cx="40%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#c98cf5"/>
          <stop offset="65%" stop-color="#8d4bc4"/>
          <stop offset="100%" stop-color="#5d2b8a"/>
        </radialGradient>
      </defs>
      <path d="M36 74 C22 80 18 96 28 100 C36 102 42 92 44 82" fill="none" stroke="#7d3eb3" stroke-width="11" stroke-linecap="round"/>
      <path d="M50 78 C46 94 42 104 52 106 C60 106 60 94 58 82" fill="none" stroke="#8d4bc4" stroke-width="11" stroke-linecap="round"/>
      <path d="M70 78 C74 94 78 104 68 106 C60 106 60 94 62 82" fill="none" stroke="#8d4bc4" stroke-width="11" stroke-linecap="round"/>
      <path d="M84 74 C98 80 102 96 92 100 C84 102 78 92 76 82" fill="none" stroke="#7d3eb3" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="60" cy="48" rx="34" ry="32" fill="url(#oc-p)" stroke="#4c2073" stroke-width="2.6"/>
      <circle cx="46" cy="48" r="7" fill="#fffdf8"/><circle cx="74" cy="48" r="7" fill="#fffdf8"/>
      <circle cx="47" cy="48" r="3.8" fill="#231233"/><circle cx="73" cy="48" r="3.8" fill="#231233"/>
      <circle cx="48.4" cy="46.4" r="1.4" fill="#fff"/><circle cx="74.4" cy="46.4" r="1.4" fill="#fff"/>
      <ellipse cx="36" cy="58" rx="5.5" ry="3" fill="#f79ec2" opacity="0.65"/>
      <ellipse cx="84" cy="58" rx="5.5" ry="3" fill="#f79ec2" opacity="0.65"/>
      <path d="M52 60 Q60 67 68 60" fill="none" stroke="#361452" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,

    P: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="pg-p" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#ffccd8"/>
          <stop offset="65%" stop-color="#f596ad"/>
          <stop offset="100%" stop-color="#d46380"/>
        </radialGradient>
      </defs>
      <path d="M26 48 C18 26 32 18 46 32 Z" fill="url(#pg-p)" stroke="#9e3d56" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M94 48 C102 26 88 18 74 32 Z" fill="url(#pg-p)" stroke="#9e3d56" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="60" cy="64" r="38" fill="url(#pg-p)" stroke="#9e3d56" stroke-width="2.6"/>
      <ellipse cx="60" cy="72" rx="18" ry="13" fill="#ffabc0" stroke="#9e3d56" stroke-width="2.4"/>
      <ellipse cx="53" cy="72" rx="3.4" ry="5" fill="#8c3048"/>
      <ellipse cx="67" cy="72" rx="3.4" ry="5" fill="#8c3048"/>
      <circle cx="43" cy="54" r="4.6" fill="#2e131b"/><circle cx="77" cy="54" r="4.6" fill="#2e131b"/>
      <circle cx="44.4" cy="52.4" r="1.6" fill="#fff"/><circle cx="78.4" cy="52.4" r="1.6" fill="#fff"/>
      <path d="M51 89 Q60 95 69 89" fill="none" stroke="#8c3048" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,

    R: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="rb-w" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#fffdf8"/>
          <stop offset="70%" stop-color="#e8dccb"/>
          <stop offset="100%" stop-color="#c4b299"/>
        </radialGradient>
      </defs>
      <ellipse cx="44" cy="30" rx="11" ry="26" transform="rotate(-10 44 30)" fill="url(#rb-w)" stroke="#7a6852" stroke-width="2.5"/>
      <ellipse cx="44" cy="31" rx="5.5" ry="17" transform="rotate(-10 44 31)" fill="#f7b2be"/>
      <ellipse cx="76" cy="30" rx="11" ry="26" transform="rotate(10 76 30)" fill="url(#rb-w)" stroke="#7a6852" stroke-width="2.5"/>
      <ellipse cx="76" cy="31" rx="5.5" ry="17" transform="rotate(10 76 31)" fill="#f7b2be"/>
      <ellipse cx="60" cy="74" rx="34" ry="30" fill="url(#rb-w)" stroke="#7a6852" stroke-width="2.6"/>
      <circle cx="46" cy="68" r="4.6" fill="#2c2116"/><circle cx="74" cy="68" r="4.6" fill="#2c2116"/>
      <circle cx="47.4" cy="66.5" r="1.6" fill="#fff"/><circle cx="75.4" cy="66.5" r="1.6" fill="#fff"/>
      <ellipse cx="36" cy="77" rx="6" ry="3.5" fill="#f7a6b3" opacity="0.7"/>
      <ellipse cx="84" cy="77" rx="6" ry="3.5" fill="#f7a6b3" opacity="0.7"/>
      <polygon points="60,81 55,75 65,75" fill="#e87a8f"/>
      <path d="M52 86 Q56 91 60 85 Q64 91 68 86" fill="none" stroke="#5c4936" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    S: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="sn-g" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fff8a8"/>
          <stop offset="55%" stop-color="#ffd036"/>
          <stop offset="100%" stop-color="#ef9216"/>
        </radialGradient>
      </defs>
      <g stroke="#f5a618" stroke-width="6.5" stroke-linecap="round">
        <line x1="60" y1="8" x2="60" y2="21"/><line x1="60" y1="99" x2="60" y2="112"/>
        <line x1="8" y1="60" x2="21" y2="60"/><line x1="99" y1="60" x2="112" y2="60"/>
        <line x1="23" y1="23" x2="32" y2="32"/><line x1="88" y1="88" x2="97" y2="97"/>
        <line x1="97" y1="23" x2="88" y2="32"/><line x1="32" y1="88" x2="23" y2="97"/>
      </g>
      <circle cx="60" cy="60" r="32" fill="url(#sn-g)" stroke="#c7720c" stroke-width="2.6"/>
      <circle cx="49" cy="56" r="4" fill="#4f2908"/><circle cx="71" cy="56" r="4" fill="#4f2908"/>
      <circle cx="50.2" cy="54.6" r="1.4" fill="#fff"/><circle cx="72.2" cy="54.6" r="1.4" fill="#fff"/>
      <ellipse cx="41" cy="64" rx="5.5" ry="3.2" fill="#f57a42" opacity="0.55"/>
      <ellipse cx="79" cy="64" rx="5.5" ry="3.2" fill="#f57a42" opacity="0.55"/>
      <path d="M50 67 Q60 76 70 67" fill="none" stroke="#4f2908" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    T: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="tr-sh" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#6ac45e"/>
          <stop offset="65%" stop-color="#3a8739"/>
          <stop offset="100%" stop-color="#225725"/>
        </radialGradient>
      </defs>
      <ellipse cx="36" cy="88" rx="11" ry="8" fill="#77c96b" stroke="#2a6128" stroke-width="2.3"/>
      <ellipse cx="78" cy="88" rx="11" ry="8" fill="#77c96b" stroke="#2a6128" stroke-width="2.3"/>
      <path d="M16 74 L26 70 L24 80 Z" fill="#77c96b" stroke="#2a6128" stroke-width="2"/>
      <circle cx="96" cy="62" r="15" fill="#88d67a" stroke="#2a6128" stroke-width="2.5"/>
      <circle cx="100" cy="59" r="3.4" fill="#1e361c"/><circle cx="101" cy="57.8" r="1.2" fill="#fff"/>
      <path d="M94 69 Q101 73 106 68" fill="none" stroke="#1e361c" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M22 76 C22 40 44 30 58 30 C74 30 88 46 88 76 Z" fill="url(#tr-sh)" stroke="#1e4d20" stroke-width="2.8"/>
      <path d="M20 76 L90 76 L86 84 L24 84 Z" fill="#e5d093" stroke="#856e35" stroke-width="2.2"/>
      <polygon points="55,44 68,52 64,66 46,66 42,52" fill="#52a84c" stroke="#1e4d20" stroke-width="2"/>
    </svg>`,

    W: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="wh-b" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#69b8eb"/>
          <stop offset="65%" stop-color="#2e7ab8"/>
          <stop offset="100%" stop-color="#194e7d"/>
        </radialGradient>
      </defs>
      <path d="M54 34 C54 20 44 16 38 22 M54 34 C54 18 64 14 70 22" fill="none" stroke="#8de0f7" stroke-width="4" stroke-linecap="round"/>
      <path d="M18 72 C18 44 42 34 66 38 C86 42 94 58 94 72 C100 66 108 58 110 48 C102 52 96 52 92 48 C96 42 104 38 110 40 C106 58 100 72 90 80 C82 90 62 94 42 92 C24 90 18 82 18 72 Z" fill="url(#wh-b)" stroke="#143d63" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M22 76 C36 82 54 84 70 80 C62 92 34 94 22 76 Z" fill="#dff4fc"/>
      <circle cx="38" cy="60" r="4.4" fill="#10253b"/><circle cx="39.3" cy="58.6" r="1.5" fill="#fff"/>
      <path d="M22 74 Q34 80 46 74" fill="none" stroke="#143d63" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  };

  function fireflyJar(count, big) {
    const flies = [
      { x: 36, y: 66 },
      { x: 64, y: 72 },
      { x: 50, y: 52 },
      { x: 34, y: 46 },
      { x: 66, y: 48 }
    ];
    const flyMarkup = flies.slice(0, count).map((f, i) =>
      `<g class="jar-fly" style="animation-delay:${i * 0.2}s">
        <circle cx="${f.x}" cy="${f.y}" r="${big ? 9 : 11}" fill="rgba(255,224,102,0.45)"/>
        <circle cx="${f.x}" cy="${f.y}" r="${big ? 4.5 : 5.5}" fill="#fffde7"/>
      </g>`
    ).join("");
    return `<svg viewBox="0 0 100 112" aria-hidden="true">
      <defs>
        <linearGradient id="j-gl-${big ? 'b' : 's'}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="rgba(255,252,235,0.72)"/>
          <stop offset="100%" stop-color="rgba(182,226,240,0.34)"/>
        </linearGradient>
      </defs>
      <rect x="28" y="8" width="44" height="14" rx="5" fill="#c7833a" stroke="#633a14" stroke-width="3.2"/>
      <rect x="33" y="22" width="34" height="8" rx="3" fill="#e6b065" stroke="#633a14" stroke-width="2.6"/>
      <path d="M26 30 L74 30 C82 36 84 48 84 68 C84 90 76 102 64 102 L36 102 C24 102 16 90 16 68 C16 48 18 36 26 30 Z" fill="url(#j-gl-${big ? 'b' : 's'})" stroke="#fff7df" stroke-width="3.6"/>
      ${count > 0 ? `<ellipse cx="50" cy="68" rx="26" ry="24" fill="rgba(255,217,94,${Math.min(0.45, count * 0.09)})"/>` : ""}
      ${flyMarkup}
      <path d="M26 42 C24 54 24 72 28 84" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }

  const MODE_SCENE_ICON = `<svg viewBox="0 0 180 150" aria-hidden="true">
    <defs>
      <linearGradient id="ms-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9be0f7"/>
        <stop offset="100%" stop-color="#fff4c4"/>
      </linearGradient>
    </defs>
    <rect x="12" y="10" width="156" height="124" rx="26" fill="url(#ms-sky)" stroke="#7d4a22" stroke-width="4"/>
    <path d="M14 96 Q56 72 104 94 T166 86 L166 132 L14 132 Z" fill="#63b555"/>
    <circle cx="48" cy="42" r="17" fill="#ffd23f" stroke="#d98712" stroke-width="2.5"/>
    <circle cx="118" cy="86" r="24" fill="#ffdf4f" stroke="#9e640a" stroke-width="2.8"/>
    <circle cx="106" cy="70" r="14" fill="#ffdf4f" stroke="#9e640a" stroke-width="2.8"/>
    <path d="M92 72 L83 75 L92 79 Z" fill="#f27a24"/>
    <circle cx="102" cy="68" r="2.6" fill="#2c1908"/>
    <g transform="translate(106,42) rotate(-18)">
      <circle cx="20" cy="20" r="20" fill="rgba(255,255,255,0.45)" stroke="#7d4a22" stroke-width="5"/>
      <line x1="35" y1="35" x2="52" y2="52" stroke="#7d4a22" stroke-width="7" stroke-linecap="round"/>
    </g>
  </svg>`;

  const MODE_LETTER_ICON = `<svg viewBox="0 0 180 150" aria-hidden="true">
    <defs>
      <radialGradient id="ml-w1" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#eab46e"/><stop offset="100%" stop-color="#965620"/>
      </radialGradient>
      <radialGradient id="ml-w2" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#ffde69"/><stop offset="100%" stop-color="#d68113"/>
      </radialGradient>
    </defs>
    <circle cx="46" cy="88" r="34" fill="url(#ml-w1)" stroke="#fff3cf" stroke-width="4"/>
    <text x="46" y="102" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="40" fill="#fffdf5">A</text>
    <circle cx="134" cy="88" r="34" fill="url(#ml-w1)" stroke="#fff3cf" stroke-width="4"/>
    <text x="134" y="102" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="40" fill="#fffdf5">C</text>
    <circle cx="90" cy="64" r="42" fill="url(#ml-w2)" stroke="#fff8e0" stroke-width="5"/>
    <text x="90" y="81" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="52" fill="#4f2a0d">B</text>
    <circle cx="34" cy="34" r="6" fill="#ffe169"/>
    <circle cx="148" cy="30" r="7" fill="#ffe169"/>
    <circle cx="156" cy="52" r="4" fill="#fff5b8"/>
  </svg>`;

  return {
    getItemSvg: function (letter) { return ITEMS[letter] || ""; },
    fireflyJar: fireflyJar,
    MODE_SCENE_ICON: MODE_SCENE_ICON,
    MODE_LETTER_ICON: MODE_LETTER_ICON
  };
})();
