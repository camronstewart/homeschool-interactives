'use strict';
/* Living Canvas atmosphere: drifting winter snow, warm hearth embers, and twinkling tree lights */
(function(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let trimLit = false;

  function makeCanvas(id, opts){
    const cv = document.getElementById(id);
    if (!cv) return null;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0;
    const flakes = [];
    const embers = [];
    const lights = [];

    function seed(){
      flakes.length = 0;
      for (let i = 0; i < (opts.snow || 48); i++){
        flakes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.1 + Math.random() * 2.6,
          vy: 0.28 + Math.random() * 0.62,
          vx: (Math.random() - 0.5) * 0.35,
          ph: Math.random() * Math.PI * 2,
          o: 0.28 + Math.random() * 0.58
        });
      }
      embers.length = 0;
      for (let i = 0; i < (opts.embers || 18); i++){
        embers.push({
          x: Math.random() * w * 0.45,
          y: h * (0.45 + Math.random() * 0.55),
          r: 1.0 + Math.random() * 2.2,
          vy: -(0.18 + Math.random() * 0.35),
          vx: 0.08 + Math.random() * 0.25,
          ph: Math.random() * Math.PI * 2,
          o: 0.22 + Math.random() * 0.45
        });
      }
      lights.length = 0;
      if (opts.treeLights){
        // Warm golden twinkle positions distributed across the centered fir silhouette
        const rows = [
          [0.14, 1], [0.22, 2], [0.30, 3], [0.39, 4], [0.49, 5], [0.59, 6], [0.70, 7]
        ];
        const cols = ['#ffe596', '#ffd260', '#fff4cc', '#ffbe55'];
        let k = 0;
        for (const [ry, cnt] of rows){
          const span = 0.03 + (ry - 0.12) * 0.28;
          for (let j = 0; j < cnt; j++){
            const u = cnt === 1 ? 0 : (j / (cnt - 1) - 0.5) * 2;
            lights.push({
              nx: 0.5 + u * span + (Math.random() - 0.5) * 0.015,
              ny: ry + (Math.random() - 0.5) * 0.025,
              r: 2.2 + Math.random() * 2.4,
              ph: Math.random() * Math.PI * 2,
              sp: 1.2 + Math.random() * 1.8,
              c: cols[k++ % cols.length]
            });
          }
        }
      }
    }

    function resize(){
      const r = cv.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function draw(t){
      const sec = t * 0.001;
      ctx.clearRect(0, 0, w, h);

      // Subtle warm hearth glow pulse on left side
      if (opts.hearth){
        const pulse = 0.10 + 0.04 * Math.sin(sec * 2.7) + 0.02 * Math.sin(sec * 6.3);
        const gx = w * 0.18, gy = h * 0.58;
        const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(w, h) * 0.44);
        grad.addColorStop(0, 'rgba(255,176,72,' + pulse.toFixed(3) + ')');
        grad.addColorStop(0.55, 'rgba(232,122,40,' + (pulse * 0.35).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(232,122,40,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Gentle falling snow
      for (const f of flakes){
        f.y += f.vy;
        f.x += f.vx + Math.sin(sec * 0.8 + f.ph) * 0.25;
        if (f.y > h + 6){ f.y = -6; f.x = Math.random() * w; }
        if (f.x < -8) f.x = w + 8;
        if (f.x > w + 8) f.x = -8;
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,252,245,' + f.o.toFixed(2) + ')';
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating warm golden embers / candle dust motes
      for (const e of embers){
        e.y += e.vy;
        e.x += e.vx + Math.sin(sec * 1.4 + e.ph) * 0.22;
        if (e.y < h * 0.12 || e.x > w * 0.85){
          e.y = h * (0.65 + Math.random() * 0.35);
          e.x = Math.random() * w * 0.35;
        }
        const tw = 0.55 + 0.45 * Math.sin(sec * 3.1 + e.ph);
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,212,128,' + (e.o * tw).toFixed(2) + ')';
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Twinkling warm tree lights (home hero always soft; trim when lit)
      if (opts.treeLights && (opts.alwaysLit || trimLit)){
        const boost = opts.alwaysLit ? 0.72 : 1.0;
        for (const l of lights){
          const tw = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(sec * l.sp + l.ph));
          const x = l.nx * w;
          const y = l.ny * h;
          const halo = ctx.createRadialGradient(x, y, 0, x, y, l.r * 5.2);
          halo.addColorStop(0, 'rgba(255,236,168,' + (0.65 * tw * boost).toFixed(2) + ')');
          halo.addColorStop(0.45, 'rgba(255,196,86,' + (0.22 * tw * boost).toFixed(2) + ')');
          halo.addColorStop(1, 'rgba(255,196,86,0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, l.r * 5.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = l.c;
          ctx.globalAlpha = Math.min(1, tw * boost);
          ctx.beginPath();
          ctx.arc(x, y, l.r * 0.72, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }

    resize();
    return {
      cv, resize, draw, view: opts.view,
      ensureSize(){
        const r = cv.getBoundingClientRect();
        const nw = Math.round(r.width), nh = Math.round(r.height);
        if (nw > 4 && nh > 4 && (nw !== w || nh !== h)) resize();
      }
    };
  }

  const layers = [
    makeCanvas('homeCanvas', { view: 'home', snow: 52, embers: 20, hearth: true, treeLights: true, alwaysLit: true }),
    makeCanvas('trimCanvas', { view: 'trim', snow: 36, embers: 16, hearth: true, treeLights: true, alwaysLit: false })
  ].filter(Boolean);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => layers.forEach(l => l.resize()), 90);
  });

  function loop(t){
    const cur = document.body.dataset.view || 'home';
    for (const l of layers){
      if (l.view === cur) { l.ensureSize(); l.draw(t); }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  window.ATMO = {
    setTrimLit(v){ trimLit = !!v; }
  };
})();
