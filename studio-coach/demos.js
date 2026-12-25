// Inline animated SVG stroke demos, visual tilt guides, and kid-friendly art glossary for Studio Coach v2
(function(){
'use strict';

window.STROKE_DEMOS = {
  ghost: {
    id: 'ghost',
    name: 'Ghost Lines',
    caption: 'Hold your pencil back and whisper-sketch light planning ovals that erase easily.',
    tip: 'Barely touch the paper—if you can erase it in one swipe, your pressure is just right.',
    best: 'Blocking in big shapes first',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<ellipse cx="64" cy="48" rx="26" ry="24" fill="none" stroke="#8aa8c4" stroke-width="2" stroke-dasharray="5 4" pathLength="100" class="sd-draw d1"/>' +
      '<ellipse cx="114" cy="56" rx="42" ry="22" transform="rotate(24 114 56)" fill="none" stroke="#c88673" stroke-width="2" stroke-dasharray="5 4" pathLength="100" class="sd-draw d2"/>' +
      '<g class="sd-pencil p-ghost"><path d="M0 0 L12 -14 L16 -10 L4 4 Z" fill="#c88a1e" stroke="#221f1c" stroke-width="1.2"/><path d="M0 0 L2 4 L4 4 Z" fill="#221f1c"/></g></svg>'
  },
  contour: {
    id: 'contour',
    name: 'Contour Line',
    caption: 'Pull one slow, snail-steady outline around the edge—no hairy chicken-scratch.',
    tip: 'Look at the edge while your pencil glides slowly in one smooth curve.',
    best: 'Clean outer edges & crisp features',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<ellipse cx="90" cy="52" rx="54" ry="28" fill="none" stroke="#c4d3e0" stroke-width="1.6" stroke-dasharray="4 4"/>' +
      '<path d="M36 56 C 42 26, 134 22, 146 50 C 142 78, 52 84, 36 56 Z" fill="none" stroke="#221f1c" stroke-width="3" stroke-linecap="round" pathLength="100" class="sd-draw d-slow"/>' +
      '</svg>'
  },
  hatching: {
    id: 'hatching',
    name: 'Hatching',
    caption: 'Lay neat parallel strokes side by side—closer lines make darker shade.',
    tip: 'Keep every stroke slanting the same way and lift lightly at the end.',
    best: 'Smooth shading on rounded or flat surfaces',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<g stroke="#221f1c" stroke-width="2.1" stroke-linecap="round">' +
      '<path d="M24 38 L52 16" pathLength="100" class="sd-draw s1"/><path d="M24 54 L70 16" pathLength="100" class="sd-draw s2"/>' +
      '<path d="M24 70 L88 16" pathLength="100" class="sd-draw s3"/><path d="M32 82 L106 16" pathLength="100" class="sd-draw s4"/>' +
      '<path d="M50 82 L124 16" pathLength="100" class="sd-draw s5"/><path d="M70 82 L142 18" pathLength="100" class="sd-draw s6"/>' +
      '<path d="M92 82 L154 28" pathLength="100" class="sd-draw s7"/><path d="M116 82 L156 46" pathLength="100" class="sd-draw s8"/>' +
      '</g></svg>'
  },
  crosshatch: {
    id: 'crosshatch',
    name: 'Cross-Hatching',
    caption: 'Cross a second layer of slanted lines over your first layer for deep shadow.',
    tip: 'Cross at a gentle angle (like woven cloth, not a stiff checkerboard).',
    best: 'Deepest core shadows, dark wings & arch vaults',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<g stroke="#221f1c" stroke-width="1.9" stroke-linecap="round">' +
      '<path d="M24 44 L60 16 M24 62 L82 16 M28 80 L106 16 M50 82 L128 16 M74 82 L150 18 M100 82 L156 36" pathLength="100" class="sd-draw d1"/>' +
      '<path d="M24 56 L66 82 M24 36 L94 82 M36 18 L122 82 M64 16 L146 80 M94 16 L156 62" stroke="#3a332d" pathLength="100" class="sd-draw d2"/>' +
      '</g></svg>'
  },
  feathering: {
    id: 'feathering',
    name: 'Feathering',
    caption: 'Flick short, tapered strokes in the exact direction fur or feathers grow.',
    tip: 'Start with a gentle press and flick your wrist up to a whisper-thin point.',
    best: 'Soft fur (fox, hare, horse) & owl feathers',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<g stroke="#221f1c" stroke-linecap="round">' +
      '<path d="M28 32 Q42 26, 56 20 M52 34 Q68 27, 84 20 M80 34 Q96 27, 114 20 M110 34 Q126 27, 146 20" stroke-width="2.3" pathLength="100" class="sd-draw s1"/>' +
      '<path d="M24 56 Q40 49, 56 42 M50 58 Q68 50, 86 42 M80 58 Q98 50, 116 42 M112 58 Q130 50, 150 42" stroke-width="2" pathLength="100" class="sd-draw s3"/>' +
      '<path d="M28 80 Q44 73, 60 66 M56 80 Q74 72, 92 66 M88 80 Q106 72, 124 66 M118 80 Q136 72, 154 66" stroke-width="1.7" pathLength="100" class="sd-draw s5"/>' +
      '</g></svg>'
  },
  stippling: {
    id: 'stippling',
    name: 'Stippling',
    caption: 'Tap tiny dots close together for dark texture and farther apart for light.',
    tip: 'Tap straight down gently—never jab the pencil point.',
    best: 'Acorn caps, bark, pebbles & textured noses',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<g fill="#221f1c">' +
      '<circle cx="30" cy="28" r="2.6" class="sd-pop p1"/><circle cx="40" cy="22" r="2.4" class="sd-pop p1"/><circle cx="34" cy="40" r="2.6" class="sd-pop p2"/><circle cx="46" cy="34" r="2.4" class="sd-pop p2"/>' +
      '<circle cx="28" cy="54" r="2.8" class="sd-pop p2"/><circle cx="42" cy="52" r="2.5" class="sd-pop p3"/><circle cx="56" cy="44" r="2.2" class="sd-pop p3"/><circle cx="34" cy="68" r="2.6" class="sd-pop p3"/>' +
      '<circle cx="50" cy="66" r="2.4" class="sd-pop p4"/><circle cx="64" cy="58" r="2.1" class="sd-pop p4"/><circle cx="72" cy="34" r="2.0" class="sd-pop p4"/><circle cx="84" cy="48" r="1.9" class="sd-pop p5"/>' +
      '<circle cx="96" cy="36" r="1.8" class="sd-pop p5"/><circle cx="106" cy="58" r="1.7" class="sd-pop p6"/><circle cx="122" cy="44" r="1.6" class="sd-pop p6"/><circle cx="138" cy="62" r="1.4" class="sd-pop p7"/><circle cx="152" cy="48" r="1.2" class="sd-pop p8"/>' +
      '</g></svg>'
  },
  blending: {
    id: 'blending',
    name: 'Soft Blending',
    caption: 'Wrap a tissue around one fingertip and rub gently in tiny circles to smooth shade.',
    tip: 'Use a clean tissue—skin oils can leave shiny spots on sketchbook paper.',
    best: 'Soft snow shadows, rounded bellies & misty water',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><defs><linearGradient id="sd-bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#3c352e" stop-opacity=".85"/><stop offset="55%" stop-color="#8b8278" stop-opacity=".42"/><stop offset="100%" stop-color="#fffdf8" stop-opacity="0"/></linearGradient></defs>' +
      '<rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<rect x="20" y="22" width="140" height="56" rx="14" fill="url(#sd-bl)" class="sd-fade"/>' +
      '<path d="M32 50 C 44 34, 62 66, 78 50 C 94 34, 112 66, 128 50 C 140 38, 148 48, 152 50" fill="none" stroke="#b04426" stroke-width="2" stroke-dasharray="4 4" pathLength="100" class="sd-draw d-slow"/>' +
      '</svg>'
  },
  lifting: {
    id: 'lifting',
    name: 'Lifting Highlights',
    caption: 'Dab or swipe a clean eraser corner to pull bright white light back out of gray.',
    tip: 'Pinch a kneaded eraser or use a crisp white eraser edge for eye sparkles and shine.',
    best: 'Eye catchlights, shiny acorn nuts & bright fur rims',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<ellipse cx="90" cy="50" rx="58" ry="30" fill="#7d746a"/>' +
      '<path d="M52 38 C 68 28, 98 26, 120 34" fill="none" stroke="#fffdf8" stroke-width="10" stroke-linecap="round" pathLength="100" class="sd-draw d-slow"/>' +
      '<circle cx="130" cy="40" r="4.5" fill="#fffdf8" class="sd-pop p6"/>' +
      '</svg>'
  },
  lightshadow: {
    id: 'lightshadow',
    name: 'Light & Shadow',
    caption: 'Find the light arrow: bright side faces the sun, core shadow wraps the back, cast shadow hits the ground.',
    tip: 'Squint your eyes halfway—the brights and darks pop right out!',
    best: 'Making any shape look round and 3D',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><defs><radialGradient id="sd-ball" cx="35%" cy="32%" r="65%"><stop offset="0%" stop-color="#fffdf8"/><stop offset="55%" stop-color="#bfb6aa"/><stop offset="100%" stop-color="#3c352e"/></radialGradient></defs>' +
      '<rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<circle cx="30" cy="24" r="9" fill="#f3c65f" stroke="#c88a1e" stroke-width="2"/>' +
      '<path d="M40 31 L62 42" stroke="#c88a1e" stroke-width="2.4" stroke-linecap="round" pathLength="100" class="sd-draw s1"/>' +
      '<ellipse cx="118" cy="76" rx="34" ry="9" fill="#5e5750" opacity=".48" class="sd-fade"/>' +
      '<circle cx="92" cy="52" r="25" fill="url(#sd-ball)" stroke="#221f1c" stroke-width="1.6"/>' +
      '<text x="148" y="84" font-size="8.5" font-weight="800" fill="#5e5750" text-anchor="middle">Cast</text>' +
      '</svg>'
  },
  horizon: {
    id: 'horizon',
    name: 'Horizon / Ground Line',
    caption: 'Draw a light ground or branch line under your subject so it feels anchored, not floating.',
    tip: 'Even a gentle snow line, branch, or grass edge grounds the whole drawing.',
    best: 'Keeping animals, horses & bridges grounded on the page',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<path d="M18 70 Q 90 66, 162 72" fill="none" stroke="#4b6b4d" stroke-width="2.6" stroke-linecap="round" pathLength="100" class="sd-draw d1"/>' +
      '<ellipse cx="90" cy="52" rx="32" ry="18" fill="none" stroke="#221f1c" stroke-width="2.2"/>' +
      '<path d="M68 68 L68 72 M112 68 L112 72" stroke="#221f1c" stroke-width="2.6" stroke-linecap="round"/>' +
      '<ellipse cx="90" cy="73" rx="36" ry="5" fill="#6b635a" opacity=".35" class="sd-fade"/>' +
      '</svg>'
  },
  sighting: {
    id: 'sighting',
    name: 'Sighting Proportions',
    caption: 'Hold your pencil up to compare one part against another (like head vs. body).',
    tip: 'Slide your thumb to mark the head height, then see how many heads fit in the body.',
    best: 'Getting sizes and spacing right before outlining',
    svg: '<svg viewBox="0 0 180 100" class="sd-svg"><rect x="6" y="6" width="168" height="88" rx="10" fill="#fffdf8" stroke="#e3dacb"/>' +
      '<circle cx="96" cy="28" r="13" fill="none" stroke="#1f5a8f" stroke-width="2"/>' +
      '<ellipse cx="96" cy="64" rx="22" ry="22" fill="none" stroke="#b04426" stroke-width="2"/>' +
      '<path d="M54 15 L54 86 M48 15 L60 15 M48 41 L60 41 M48 86 L60 86" stroke="#1f5a8f" stroke-width="2" stroke-linecap="round" pathLength="100" class="sd-draw d1"/>' +
      '<text x="34" y="31" font-size="9" font-weight="800" fill="#1f5a8f" text-anchor="middle">1×</text>' +
      '<text x="34" y="66" font-size="9" font-weight="800" fill="#b04426" text-anchor="middle">2×</text>' +
      '</svg>'
  }
};

window.STROKE_DEMO_ORDER = [
  'ghost','contour','hatching','crosshatch','feathering','stippling',
  'blending','lifting','lightshadow','horizon','sighting'
];

// Visual tilt guides (replace all raw degree angles with clock-hand / slant mini-SVGs + plain words)
window.TILT_GUIDES = {
  'owl-lean':      { label: 'Body leans down-right (like 5 o’clock)', angle: 62 },
  'fox-tail':      { label: 'Tail slants down-left (like 7 o’clock)', angle: -40 },
  'acorn-nut':     { label: 'Nut leans down-left (like 7 o’clock)', angle: -43 },
  'acorn-cap':     { label: 'Cap tilts the opposite way (like 5 o’clock)', angle: 47 },
  'turtle-flipper':{ label: 'Top flipper sweeps steeply up-right', angle: -74 },
  'monarch-wing':  { label: 'Top wing climbs steeply up-right (like 2 o’clock)', angle: -52 },
  'horse-neck':    { label: 'Neck dips steeply down-left toward grass', angle: -52 },
  'aqueduct-slope':{ label: 'Ledges slope gently down to the left', angle: -5 },
  'hare-ears':     { label: 'Ears open in a crisp V (left ear leans back, right stands tall)', angle: -36 }
};

window.renderTiltBadge = function(key){
  const g = window.TILT_GUIDES[key];
  if(!g) return '';
  return '<div class="tilt-badge">' +
    '<svg viewBox="0 0 36 36" class="tilt-ic" aria-hidden="true">' +
      '<circle cx="18" cy="18" r="15" fill="#fffdf8" stroke="#d5c9b6" stroke-width="1.6"/>' +
      '<line x1="18" y1="6" x2="18" y2="30" stroke="#e3dacb" stroke-width="1" stroke-dasharray="2 2"/>' +
      '<line x1="6" y1="18" x2="30" y2="18" stroke="#e3dacb" stroke-width="1" stroke-dasharray="2 2"/>' +
      '<g transform="rotate(' + g.angle + ' 18 18)">' +
        '<line x1="6" y1="18" x2="30" y2="18" stroke="#b04426" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="30" cy="18" r="2.6" fill="#b04426"/>' +
      '</g>' +
    '</svg>' +
    '<span><b>Tilt guide:</b> ' + g.label + '</span>' +
  '</div>';
};

// Kid-friendly inline art term glossary (every term explained in plain language before/when used)
window.ART_GLOSSARY = {
  value: {
    term: 'Value',
    def: 'How light or dark a tone is, from 1 (bright white paper) to 5 (deepest pencil dark).'
  },
  plumb: {
    term: 'Plumb line',
    def: 'A straight up-and-down check line (like a hanging string) to see what lines up below.'
  },
  specular: {
    term: 'Specular highlight',
    def: 'The brightest, sharpest little mirror-shine spot where light hits a smooth surface.'
  },
  intrados: {
    term: 'Intrados',
    def: 'The curved underside ceiling inside a stone arch—it catches the deepest shadow.'
  },
  catchlight: {
    term: 'Catchlight',
    def: 'The tiny crisp white sparkle left inside a dark eye so the animal looks alive.'
  },
  crosscontour: {
    term: 'Cross-contour',
    def: 'A curved line wrapping around a shape (like a belt) to show it is round and 3D.'
  },
  silhouette: {
    term: 'Silhouette',
    def: 'The overall outer shadow shape of your subject before any inside details.'
  },
  vanishing: {
    term: 'Vanishing point',
    def: 'The far-off spot where parallel lines look like they meet in the distance.'
  },
  coreshadow: {
    term: 'Core shadow',
    def: 'The darkest band of shade curving along the side turned away from the light.'
  },
  castshadow: {
    term: 'Cast shadow',
    def: 'The shadow your subject throws onto the ground, snow, or branch underneath it.'
  },
  monogram: {
    term: 'Artist monogram',
    def: 'Your tiny initials and year tucked in the corner to sign your finished drawing!'
  }
};
})();
