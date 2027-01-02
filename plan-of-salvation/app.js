(() => {
  "use strict";

  const STORAGE_KEY = "shr_pos_mastery_v1";

  const PLAN_STAGES = [
    {
      id: "plan_1", num: 1, shortName: "Premortal Life", title: "Premortal Life",
      subtitle: "Living with Heavenly Parents", scripture: "Abraham 3:22–25",
      audio: "audio/01_premortal.mp3",
      summary: "Before we were born on earth, we lived with our Heavenly Parents as their beloved spirit children. In the Council in Heaven, Jesus Christ volunteered to be our Savior, and we chose Heavenly Father’s plan of happiness.",
      truths: [
        "We are beloved spirit children of Heavenly Parents and lived with Them before birth.",
        "In the Council in Heaven, Jesus Christ willingly volunteered to be our Savior and Redeemer.",
        "Using our agency, we chose to follow Heavenly Father’s plan and come to earth to grow."
      ]
    },
    {
      id: "plan_2", num: 2, shortName: "Creation & Fall", title: "The Creation & the Fall",
      subtitle: "Earth & Mortality Begin", scripture: "2 Nephi 2:25",
      audio: "audio/02_creation_fall.mp3",
      summary: "Under Heavenly Father’s direction, Jesus Christ created this beautiful earth. Adam and Eve’s Fall brought mortality, physical bodies, agency, and the opportunity for all of God’s children to learn and experience joy.",
      truths: [
        "Under Heavenly Father’s direction, Jesus Christ created the earth as a home for us to learn.",
        "Adam and Eve’s Fall was a necessary step that brought mortal life and physical bodies.",
        "Because of the Fall, we can use our agency, learn from choices, and know true joy."
      ]
    },
    {
      id: "plan_3", num: 3, shortName: "Mortal Life", title: "Mortal Life & Agency",
      subtitle: "Choosing the Right", scripture: "Abraham 3:25",
      audio: "audio/03_mortal.mp3",
      summary: "On earth we receive physical bodies and learn to walk by faith. Using our agency to choose the right, repent when we stumble, and make covenants with God helps us grow to become more like Jesus Christ.",
      truths: [
        "Each of us receives a physical body—a sacred gift from Heavenly Father.",
        "Earth life is a time to walk by faith and use our agency to choose the right.",
        "Making and keeping covenants with God helps us grow more like Jesus Christ."
      ]
    },
    {
      id: "plan_4", num: 4, shortName: "Atonement of Christ", title: "The Atonement & Resurrection of Jesus Christ",
      subtitle: "Heart of the Plan", isCenter: true,
      scripture: "Alma 7:11–13 · 1 Corinthians 15:22",
      audio: "audio/04_atonement.mp3",
      summary: "Jesus Christ is the radiant center of Heavenly Father’s plan. Because of His infinite love, He suffered for our sins, pains, and sorrows and rose from the tomb—overcoming both spiritual and physical death for all.",
      truths: [
        "Jesus Christ suffered for our sins, pains, afflictions, and sorrows so He knows how to help us.",
        "Through His Atonement and our repentance, we can be forgiven and cleansed from sin.",
        "Through His Resurrection, Jesus Christ overcame physical death for every person ever born."
      ]
    },
    {
      id: "plan_5", num: 5, shortName: "Spirit World", title: "The Spirit World",
      subtitle: "Paradise & Spirit Prison", scripture: "Alma 40:11–14 · Doctrine & Covenants 138:30–34",
      audio: "audio/05_spirit_world.mp3",
      summary: "After mortal death, our spirits continue living in the Spirit World—either in Spirit Paradise or Spirit Prison. There, the gospel of Jesus Christ is taught so every child of God has a fair chance to accept the Savior.",
      truths: [
        "When our mortal body dies, our spirit continues to live in the Spirit World.",
        "Those who chose righteousness rest in Spirit Paradise; those still learning are in Spirit Prison.",
        "Missionaries teach the gospel in the Spirit World so everyone has a fair chance to accept Christ."
      ]
    },
    {
      id: "plan_6", num: 6, shortName: "Resurrection & Judgment", title: "Resurrection & Final Judgment",
      subtitle: "Immortal Body & Perfect Mercy", scripture: "Alma 11:42–44 · 2 Nephi 9:41",
      audio: "audio/06_resurrection_judgment.mp3",
      summary: "Through Jesus Christ, every person’s spirit and body will be reunited forever in an immortal, perfected body. Then the Savior Himself will judge us with perfect mercy and perfect justice.",
      truths: [
        "Because Jesus Christ rose from the dead, every person will be resurrected with an immortal body.",
        "Our spirit and perfected body will be reunited, never to be separated again.",
        "Jesus Christ—who loves us completely—is our Judge, with perfect mercy and perfect justice."
      ]
    },
    {
      id: "plan_7", num: 7, shortName: "Kingdoms of Glory", title: "Kingdoms of Glory",
      subtitle: "Sun, Moon & Stars", scripture: "1 Corinthians 15:40–42 · Doctrine & Covenants 76",
      audio: "audio/07_glory.mp3",
      summary: "Heavenly Father has prepared kingdoms of glory for His children—the Celestial Kingdom (like the sun, living with God and our eternal families), the Terrestrial Kingdom (like the moon), and the Telestial Kingdom (like the stars).",
      truths: [
        "The Celestial Kingdom shines like the sun—there we can live with God and our eternal families.",
        "The Terrestrial Kingdom shines like the moon, and the Telestial Kingdom shines like the stars.",
        "Heavenly Father’s loving plan prepares a place of glory for all who choose His light."
      ]
    }
  ];

  const COVENANT_STEPS = [
    {
      id: "cov_1", num: 1, shortName: "Faith in Christ", title: "Faith in Jesus Christ",
      scripture: "Articles of Faith 1:4 · 2 Nephi 31:19", audio: "audio/08_cov_faith.mp3",
      summary: "Walking the Covenant Path begins with trusting Jesus Christ, listening to His teachings, and choosing to follow His light each day.",
      ourPart: "Trust in Jesus Christ, pray to Heavenly Father, read His words, and act with love and obedience.",
      godPromise: "Peace in our hearts, strength in hard times, and guidance as we take our first steps toward Him."
    },
    {
      id: "cov_2", num: 2, shortName: "Repentance", title: "Repentance",
      scripture: "Articles of Faith 1:4 · Mosiah 26:30", audio: "audio/09_cov_repentance.mp3",
      summary: "When we make a mistake, we can pray to Heavenly Father, feel sorry, make things right, and try again. Through Jesus Christ’s Atonement, repentance brings forgiveness, peace, and joy.",
      ourPart: "Recognize mistakes, feel godly sorrow, ask forgiveness, make things right, and strive to do better.",
      godPromise: "Complete forgiveness through Jesus Christ’s Atonement and a fresh, joyful heart to keep growing."
    },
    {
      id: "cov_3", num: 3, shortName: "Baptism", title: "Baptism by Immersion",
      scripture: "Articles of Faith 1:4 · Mosiah 18:8–10", audio: "audio/10_cov_baptism.mp3",
      summary: "By proper priesthood authority, we are baptized under the water and come up clean—just as Jesus was baptized. This is our first formal covenant with God.",
      ourPart: "Be baptized by immersion by proper priesthood authority, take Christ’s name upon us, remember Him, and keep His commandments.",
      godPromise: "Forgiveness of sins, a clean new start, and His Spirit to be with us as we keep our baptismal covenant."
    },
    {
      id: "cov_4", num: 4, shortName: "Holy Ghost", title: "Gift of the Holy Ghost",
      scripture: "Articles of Faith 1:4 · 2 Nephi 31:17–18", audio: "audio/11_cov_holy_ghost.mp3",
      summary: "After baptism, priesthood holders lay their hands on our head to confirm us members of the Church and bestow the gift of the Holy Ghost.",
      ourPart: "Receive confirmation by the laying on of hands and invite the Spirit through reverent, kind choices.",
      godPromise: "The constant companionship of the Holy Ghost to comfort, teach, warn, and guide us home to God."
    },
    {
      id: "cov_5", num: 5, shortName: "Temple & Endure", title: "Temple Covenants & Enduring to the End",
      scripture: "2 Nephi 31:20 · Doctrine & Covenants 132:19", audio: "audio/12_cov_temple.mp3",
      summary: "In the house of the Lord, we make sacred temple covenants with God and families can be sealed together forever. As we faithfully endure to the end, we receive eternal life.",
      ourPart: "Make and honor sacred temple covenants, love and serve others, and stay faithful to Jesus Christ all our lives.",
      godPromise: "Eternal families sealed forever and eternal life—living with Heavenly Father and Jesus Christ in the Celestial Kingdom."
    }
  ];

  const ALL_ITEMS = [
    ...PLAN_STAGES.map(s => ({ id: s.id, kind: "plan", name: s.shortName })),
    ...COVENANT_STEPS.map(c => ({ id: c.id, kind: "cov", name: c.shortName }))
  ];

  const QUESTIONS = [
    {
      id: "q_p1", itemId: "plan_1", kind: "mcq", category: "Plan of Salvation",
      prompt: "Where did we live as spirit children before we were born on earth?",
      choices: ["Premortal Life with Heavenly Parents", "The Spirit World", "The Terrestrial Kingdom", "The Garden of Eden"],
      answer: 0,
      explain: "In Premortal Life, we lived with our Heavenly Parents as spirit children and chose Heavenly Father’s plan (Abraham 3:22–25)."
    },
    {
      id: "q_p2", itemId: "plan_2", kind: "mcq", category: "Plan of Salvation",
      prompt: "What important blessings did Adam and Eve’s Fall bring into God’s plan?",
      choices: ["Mortality, physical bodies, agency, and the chance to learn", "Immediate resurrection for everyone", "The end of agency on earth", "Living without any choices to make"],
      answer: 0,
      explain: "Adam and Eve’s Fall brought mortality, physical bodies, agency, and the chance to learn, grow, and know joy (2 Nephi 2:25)."
    },
    {
      id: "q_p3", itemId: "plan_3", kind: "mcq", category: "Plan of Salvation",
      prompt: "What is a main purpose of Mortal Life here on earth?",
      choices: ["Receive a physical body, walk by faith, and use agency to choose the right", "Remember everything from Premortal Life", "Avoid making any covenants with God", "Never experience any challenges"],
      answer: 0,
      explain: "In Mortal Life we receive physical bodies, walk by faith, use our agency wisely, and make covenants with God (Abraham 3:25)."
    },
    {
      id: "q_p4", itemId: "plan_4", kind: "mcq", category: "Plan of Salvation",
      prompt: "Which part of the Plan of Salvation sits at the very center and overcomes both physical and spiritual death?",
      choices: ["The Atonement & Resurrection of Jesus Christ", "The Creation of the earth", "Spirit Paradise", "Premortal Life"],
      answer: 0,
      explain: "Jesus Christ’s Atonement and Resurrection are the heart of the entire plan, overcoming both sin (spiritual death) and physical death (Alma 7:11–13; 1 Corinthians 15:22)."
    },
    {
      id: "q_p5", itemId: "plan_5", kind: "mcq", category: "Plan of Salvation",
      prompt: "Why is the gospel of Jesus Christ taught in the Spirit World?",
      choices: ["So every child of God has a fair chance to hear and accept Jesus Christ", "Because spirits forget who Jesus is", "Only for people who lived in ancient times", "To replace mortal baptism completely"],
      answer: 0,
      explain: "In the Spirit World (Spirit Paradise and Spirit Prison), the gospel is taught so everyone has a fair chance to accept Jesus Christ (D&C 138:30–34)."
    },
    {
      id: "q_p6", itemId: "plan_6", kind: "mcq", category: "Plan of Salvation",
      prompt: "What happens to every person at the Resurrection?",
      choices: ["Their spirit and body are reunited forever in an immortal body", "Only prophets are resurrected", "Spirits stay separated from bodies forever", "Everyone returns to Premortal Life"],
      answer: 0,
      explain: "Through Jesus Christ, every person’s spirit and body will be reunited forever in an immortal resurrected body, and the Savior judges us with mercy and justice (Alma 11:42–44; 2 Nephi 9:41)."
    },
    {
      id: "q_p7", itemId: "plan_7", kind: "mcq", category: "Plan of Salvation",
      prompt: "Which kingdom of glory shines like the sun, where we can live with God and our eternal families?",
      choices: ["The Celestial Kingdom", "The Terrestrial Kingdom", "The Telestial Kingdom", "Spirit Paradise"],
      answer: 0,
      explain: "The Celestial Kingdom is compared to the sun—living with Heavenly Father, Jesus Christ, and our eternal families (1 Corinthians 15:40–42; D&C 76)."
    },
    {
      id: "q_c1", itemId: "cov_1", kind: "mcq", category: "Covenant Path",
      prompt: "What is the very first stepping stone on the Covenant Path?",
      choices: ["Faith in Jesus Christ", "Baptism by Immersion", "Temple Covenants", "Confirmation"],
      answer: 0,
      explain: "Walking the Covenant Path begins with Faith in Jesus Christ—trusting Him and choosing to follow His light (Articles of Faith 1:4)."
    },
    {
      id: "q_c2", itemId: "cov_2", kind: "mcq", category: "Covenant Path",
      prompt: "Which Covenant Path step lets us turn back to God, make things right, and feel forgiven through Christ’s Atonement?",
      choices: ["Repentance", "Creation", "Resurrection", "Spirit Paradise"],
      answer: 0,
      explain: "Repentance brings Jesus Christ’s forgiving power into our lives so we can grow with peace and joy (Mosiah 26:30)."
    },
    {
      id: "q_c3", itemId: "cov_3", kind: "mcq", category: "Covenant Path",
      prompt: "How is baptism performed on the Covenant Path?",
      choices: ["By immersion in water by proper priesthood authority", "By standing near a river without priesthood authority", "Only after we leave mortal life", "Without making any promises to God"],
      answer: 0,
      explain: "Baptism is by immersion in water by someone holding proper priesthood authority, where we covenant to follow Jesus Christ (Articles of Faith 1:4; Mosiah 18:8–10)."
    },
    {
      id: "q_c4", itemId: "cov_4", kind: "mcq", category: "Covenant Path",
      prompt: "What ordinance gives us the constant companionship of the Holy Ghost?",
      choices: ["Confirmation & the Gift of the Holy Ghost by the laying on of hands", "The Creation of the earth", "The Fall of Adam and Eve", "Final Judgment"],
      answer: 0,
      explain: "After baptism, priesthood holders lay their hands on our head to bestow the Gift of the Holy Ghost to comfort and guide us (Articles of Faith 1:4)."
    },
    {
      id: "q_c5", itemId: "cov_5", kind: "mcq", category: "Covenant Path",
      prompt: "Where can families be sealed together forever as we endure to the end?",
      choices: ["In the House of the Lord through sacred Temple Covenants", "Only in the Spirit World without ordinances", "During Premortal Life", "In the Telestial Kingdom"],
      answer: 0,
      explain: "In the temple we make sacred covenants with God and families can be sealed together forever (2 Nephi 31:20; D&C 132:19)."
    },
    {
      id: "q_seq1", itemId: "plan_1", kind: "seq", category: "Order the Plan",
      prompt: "Put these 3 stages of the Plan of Salvation in order from first to last:",
      steps: ["Premortal Life", "Mortal Life & Agency", "The Spirit World"],
      explain: "Our eternal journey flows from Premortal Life, to Mortal Life on earth, and then to the Spirit World."
    },
    {
      id: "q_seq2", itemId: "plan_6", kind: "seq", category: "Order the Plan",
      prompt: "Put these 3 stages of eternity in order from first to last:",
      steps: ["The Spirit World", "Resurrection & Final Judgment", "Kingdoms of Glory"],
      explain: "After the Spirit World comes Resurrection and Final Judgment, followed by receiving a Kingdom of Glory."
    },
    {
      id: "q_seq3", itemId: "cov_3", kind: "seq", category: "Order the Covenant Path",
      prompt: "Put these 3 Covenant Path steps in order from first to last:",
      steps: ["Faith in Jesus Christ", "Repentance", "Baptism by Immersion"],
      explain: "The Covenant Path begins with Faith in Jesus Christ, leads to Repentance, and brings us to Baptism by Immersion."
    },
    {
      id: "q_seq4", itemId: "cov_5", kind: "seq", category: "Order the Covenant Path",
      prompt: "Put these 3 Covenant Path steps in order from first to last:",
      steps: ["Baptism by Immersion", "Gift of the Holy Ghost", "Temple Covenants & Enduring to the End"],
      explain: "After Baptism by Immersion we receive the Gift of the Holy Ghost, then press forward to Temple Covenants and Enduring to the End."
    }
  ];

  function defaultState() {
    const items = {};
    for (const it of ALL_ITEMS) {
      items[it.id] = { explored: false, mastery: 0, correct: 0, missed: 0, dueAt: 0 };
    }
    return { items, covOrdered: false, roundsDone: 0 };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      if (parsed && parsed.items) {
        for (const it of ALL_ITEMS) {
          if (parsed.items[it.id]) {
            base.items[it.id] = Object.assign(base.items[it.id], parsed.items[it.id]);
          }
        }
      }
      base.covOrdered = Boolean(parsed && parsed.covOrdered);
      base.roundsDone = Number((parsed && parsed.roundsDone) || 0);
      return base;
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  let state = loadState();
  let selectedStageIdx = 3;
  let selectedCovIdx = 0;
  let audioEl = null;
  let activeSpeakBtn = null;
  let muted = false;
  let audioCtx = null;

  function ensureAudioCtx() {
    if (muted) return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch {
      return null;
    }
  }

  const SFX = {
    pluck(freq = 523.25) {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    },
    chime() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      [659.25, 880].forEach((f, idx) => {
        const now = ctx.currentTime + idx * 0.08;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.52);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.55);
      });
    },
    gentle() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(329.63, now);
      osc.frequency.linearRampToValueAtTime(293.66, now + 0.22);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    },
    chord() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        const now = ctx.currentTime + i * 0.085;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.1, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.88);
      });
    }
  };

  function stopNarration() {
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
      audioEl = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    if (activeSpeakBtn) {
      activeSpeakBtn.classList.remove("playing");
      activeSpeakBtn = null;
    }
  }

  function speakFallback(text, btn) {
    if (muted || !window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.95;
      u.onend = () => { if (btn) btn.classList.remove("playing"); };
      if (btn) {
        btn.classList.add("playing");
        activeSpeakBtn = btn;
      }
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function playClip(src, fallbackText, btn) {
    stopNarration();
    if (muted) return;
    if (btn) {
      btn.classList.add("playing");
      activeSpeakBtn = btn;
    }
    const done = () => {
      if (btn) btn.classList.remove("playing");
      if (activeSpeakBtn === btn) activeSpeakBtn = null;
    };
    if (window.SHRSpeech && SHRSpeech.play) {
      audioEl = { pause: function () { SHRSpeech.stop(); }, currentTime: 0 };
      SHRSpeech.play(src, { text: fallbackText || "", onend: done, onerror: done });
      return;
    }
    done();
  }

  function initStarCanvas() {
    const canvas = document.getElementById("starCanvas");
    if (!canvas) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;
    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random(), y: Math.random(),
      r: 1.1 + Math.random() * 2.2,
      vy: 0.00008 + Math.random() * 0.00018,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.02
    }));

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.vy;
        if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
        m.phase += m.speed;
        const alpha = 0.22 + 0.36 * (0.5 + 0.5 * Math.sin(m.phase));
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 232, 166, " + alpha.toFixed(3) + ")";
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function updateCoverStats() {
    const planExplored = PLAN_STAGES.filter(s => state.items[s.id].explored).length;
    const covLit = COVENANT_STEPS.filter(c => state.items[c.id].explored).length;
    const totalMastered = ALL_ITEMS.filter(it => state.items[it.id].mastery >= 2).length;

    const pill = document.getElementById("homeProgressText");
    if (pill) pill.textContent = totalMastered + " of 12 stars & stones mastered";
    const sp = document.getElementById("statPlan");
    if (sp) sp.textContent = planExplored + " / 7 explored";
    const sc = document.getElementById("statCovenants");
    if (sc) sc.textContent = covLit + " / 5 lit" + (state.covOrdered ? " · Ordered!" : "");
    const sr = document.getElementById("statReview");
    if (sr) sr.textContent = state.roundsDone > 0 ? (state.roundsDone + " round" + (state.roundsDone === 1 ? "" : "s") + " completed") : "Smart mix ready";
    const sk = document.getElementById("statKeepsake");
    if (sk) sk.textContent = totalMastered + " / 12 mastered";
  }

  function showView(viewId) {
    stopNarration();
    document.querySelectorAll(".view").forEach(el => el.classList.remove("on"));
    const target = document.getElementById("v-" + viewId);
    if (target) target.classList.add("on");
    document.body.classList.toggle("in-activity", viewId !== "home");

    document.querySelectorAll(".tb-tab").forEach(btn => {
      btn.classList.toggle("on", btn.dataset.go === viewId);
    });

    const titles = {
      home: "Plan of Salvation & Covenants",
      plan: "The Plan of Happiness",
      covenants: "Walk the Covenant Path",
      review: "Plan & Covenant Review",
      keepsake: "Eternal Family Keepsake"
    };
    const tbTitle = document.getElementById("tbTitle");
    if (tbTitle) tbTitle.textContent = titles[viewId] || titles.home;

    window.scrollTo({ top: 0, behavior: "instant" });

    if (viewId === "home") updateCoverStats();
    if (viewId === "plan") renderPlanView();
    if (viewId === "covenants") renderCovenantView();
    if (viewId === "review") startReviewRound();
    if (viewId === "keepsake") renderKeepsakeView();
  }

  function selectStage(idx, shouldPlay = false) {
    selectedStageIdx = Math.max(0, Math.min(PLAN_STAGES.length - 1, idx));
    const stage = PLAN_STAGES[selectedStageIdx];
    if (!state.items[stage.id].explored) {
      state.items[stage.id].explored = true;
      if (state.items[stage.id].mastery < 1) state.items[stage.id].mastery = 1;
      saveState();
    }
    renderPlanView();
    SFX.pluck(stage.isCenter ? 659.25 : 440 + idx * 35);
    if (shouldPlay) {
      playClip(stage.audio, stage.title + ". " + stage.summary, document.getElementById("btnStageListen"));
    }
  }

  function renderPlanView() {
    const nodesEl = document.getElementById("planNodes");
    if (!nodesEl) return;
    nodesEl.innerHTML = "";

    PLAN_STAGES.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isExplored = state.items[s.id].explored;
      btn.className = "stage-node" + (s.isCenter ? " center-stage" : "") + (i === selectedStageIdx ? " active" : "") + (isExplored ? " explored" : "");
      btn.setAttribute("aria-pressed", String(i === selectedStageIdx));
      const orbHtml = s.isCenter ? "<svg class=\"ico-sm\"><use href=\"#i-sun\"/></svg>" : String(s.num);
      const subTxt = s.isCenter ? "Heart of Plan" : ("Stage " + s.num);
      btn.innerHTML = "<span class=\"node-orb\">" + orbHtml + "</span><span class=\"node-label\">" + s.shortName + "</span><span class=\"node-sub\">" + subTxt + "</span>";
      btn.addEventListener("click", () => selectStage(i, true));
      nodesEl.appendChild(btn);
    });

    const cur = PLAN_STAGES[selectedStageIdx];
    document.getElementById("stageNumTag").textContent = "Stage " + cur.num + " of 7";
    document.getElementById("stageCenterTag").hidden = !cur.isCenter;
    document.getElementById("stageTitle").textContent = cur.title;
    document.getElementById("stageScripture").textContent = cur.scripture;
    document.getElementById("stageSummary").textContent = cur.summary;

    const truthsEl = document.getElementById("stageTruths");
    truthsEl.innerHTML = "";
    cur.truths.forEach((t, idx) => {
      const card = document.createElement("div");
      card.className = "truth-card";
      card.innerHTML = "<span class=\"truth-num\">" + (idx + 1) + "</span><p></p>";
      card.querySelector("p").textContent = t;
      truthsEl.appendChild(card);
    });

    const exploredCount = PLAN_STAGES.filter(s => state.items[s.id].explored).length;
    document.getElementById("stageExploredBadge").textContent = exploredCount + " of 7 stages explored";
    document.getElementById("btnStagePrev").disabled = selectedStageIdx === 0;
    document.getElementById("btnStageNext").disabled = selectedStageIdx === PLAN_STAGES.length - 1;
  }

  let orderProgress = [];
  let orderShuffled = [];

  function setCovMode(mode) {
    stopNarration();
    document.getElementById("covModeExplore").classList.toggle("on", mode === "explore");
    document.getElementById("covModeExplore").setAttribute("aria-selected", String(mode === "explore"));
    document.getElementById("covModeOrder").classList.toggle("on", mode === "order");
    document.getElementById("covModeOrder").setAttribute("aria-selected", String(mode === "order"));
    document.getElementById("covExploreWrap").hidden = mode !== "explore";
    document.getElementById("covOrderWrap").hidden = mode !== "order";
    if (mode === "order") resetOrderChallenge();
    else renderCovenantView();
  }

  function selectCovStone(idx, shouldPlay = false) {
    selectedCovIdx = Math.max(0, Math.min(COVENANT_STEPS.length - 1, idx));
    const step = COVENANT_STEPS[selectedCovIdx];
    if (!state.items[step.id].explored) {
      state.items[step.id].explored = true;
      if (state.items[step.id].mastery < 1) state.items[step.id].mastery = 1;
      saveState();
      SFX.chime();
    } else {
      SFX.pluck(520 + idx * 45);
    }
    renderCovenantView();
    if (shouldPlay) {
      playClip(step.audio, step.title + ". " + step.summary, document.getElementById("btnCovListen"));
    }
  }

  function renderCovenantView() {
    const listEl = document.getElementById("covStonesList");
    if (!listEl) return;
    listEl.innerHTML = "";
    COVENANT_STEPS.forEach((c, i) => {
      const lit = state.items[c.id].explored;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stone-btn" + (lit ? " lit" : "") + (i === selectedCovIdx ? " active" : "");
      const numHtml = lit ? "<svg class=\"ico-sm\"><use href=\"#i-check\"/></svg>" : String(c.num);
      btn.innerHTML = "<span class=\"stone-num\">" + numHtml + "</span><span class=\"stone-name\">" + c.title + "</span><span class=\"stone-status\">" + (lit ? "Stone Lit" : ("Step " + c.num)) + "</span>";
      btn.addEventListener("click", () => selectCovStone(i, true));
      listEl.appendChild(btn);
    });

    const cur = COVENANT_STEPS[selectedCovIdx];
    document.getElementById("covStepTag").textContent = "Step " + cur.num + " of 5";
    document.getElementById("covTitle").textContent = cur.title;
    document.getElementById("covScripture").textContent = cur.scripture;
    document.getElementById("covSummary").textContent = cur.summary;
    document.getElementById("covOurPart").textContent = cur.ourPart;
    document.getElementById("covGodPromise").textContent = cur.godPromise;

    const litCount = COVENANT_STEPS.filter(c => state.items[c.id].explored).length;
    document.getElementById("covLitBadge").textContent = litCount + " of 5 stepping stones lit";
    document.getElementById("btnCovPrev").disabled = selectedCovIdx === 0;
    document.getElementById("btnCovNext").disabled = selectedCovIdx === COVENANT_STEPS.length - 1;
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function resetOrderChallenge() {
    orderProgress = [];
    orderShuffled = shuffleArr(COVENANT_STEPS);
    if (orderShuffled.every((s, idx) => s.num === idx + 1)) {
      [orderShuffled[0], orderShuffled[1]] = [orderShuffled[1], orderShuffled[0]];
    }
    const fb = document.getElementById("covOrderFeedback");
    fb.textContent = "Tap Step 1 to begin lighting the Covenant Path.";
    fb.className = "order-feedback";
    renderOrderChallenge();
  }

  function renderOrderChallenge() {
    const slotsEl = document.getElementById("covOrderSlots");
    const bankEl = document.getElementById("covOrderBank");
    slotsEl.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const filled = orderProgress[i];
      const div = document.createElement("div");
      div.className = "order-slot" + (filled ? " filled" : "");
      div.innerHTML = "<span class=\"slot-idx\">Step " + (i + 1) + "</span><span class=\"slot-txt\">" + (filled ? filled.title : "…") + "</span>";
      slotsEl.appendChild(div);
    }
    bankEl.innerHTML = "";
    orderShuffled.forEach(step => {
      const placed = orderProgress.some(p => p.id === step.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bank-stone";
      btn.disabled = placed;
      btn.textContent = step.title;
      btn.addEventListener("click", () => handleOrderPick(step));
      bankEl.appendChild(btn);
    });
  }

  function handleOrderPick(step) {
    const expectedNum = orderProgress.length + 1;
    const fb = document.getElementById("covOrderFeedback");
    if (step.num === expectedNum) {
      orderProgress.push(step);
      state.items[step.id].explored = true;
      if (state.items[step.id].mastery < 1) state.items[step.id].mastery = 1;
      saveState();
      SFX.chime();
      if (orderProgress.length === 5) {
        state.covOrdered = true;
        saveState();
        fb.textContent = "Path complete! All 5 Covenant Path stones are shining all the way to the temple.";
        fb.className = "order-feedback";
        SFX.chord();
      } else {
        fb.textContent = "Yes! Step " + step.num + " is " + step.title + ". What comes next?";
        fb.className = "order-feedback";
      }
      renderOrderChallenge();
    } else {
      SFX.gentle();
      fb.textContent = "Try again—think about what comes at Step " + expectedNum + " on the Covenant Path.";
      fb.className = "order-feedback warn";
    }
  }

  let reviewQueue = [];
  let revIdx = 0;
  let revResults = [];
  let revAnswered = false;
  let seqSelection = [];
  let currentSeqBank = [];

  function scorePriority(q) {
    const rec = state.items[q.itemId] || { mastery: 0, missed: 0, dueAt: 0 };
    const isDue = rec.dueAt <= Date.now() ? 1 : 0;
    return (3 - Math.min(3, rec.mastery)) * 10 + rec.missed * 6 + isDue * 4 + Math.random() * 2;
  }

  function buildSmartQueue() {
    const planQs = QUESTIONS.filter(q => q.kind === "mcq" && q.itemId.startsWith("plan_")).sort((a, b) => scorePriority(b) - scorePriority(a));
    const covQs = QUESTIONS.filter(q => q.kind === "mcq" && q.itemId.startsWith("cov_")).sort((a, b) => scorePriority(b) - scorePriority(a));
    const seqQs = QUESTIONS.filter(q => q.kind === "seq").sort((a, b) => scorePriority(b) - scorePriority(a));
    return [planQs[0], covQs[0], planQs[1], seqQs[0], covQs[1], planQs[2] || seqQs[1]].filter(Boolean);
  }

  function startReviewRound() {
    reviewQueue = buildSmartQueue();
    revIdx = 0;
    revResults = [];
    document.getElementById("revBody").hidden = false;
    document.getElementById("revComplete").hidden = true;
    renderReviewQuestion();
  }

  function recordAnswer(itemId, isCorrect) {
    const rec = state.items[itemId];
    if (!rec) return;
    rec.explored = true;
    if (isCorrect) {
      rec.correct += 1;
      rec.mastery = Math.min(3, rec.mastery + 1);
      const delays = [60 * 1000, 10 * 60 * 1000, 24 * 60 * 60 * 1000];
      rec.dueAt = Date.now() + delays[Math.min(delays.length - 1, rec.mastery - 1)];
    } else {
      rec.missed += 1;
      rec.mastery = Math.max(1, rec.mastery - 1);
      rec.dueAt = Date.now();
    }
    saveState();
  }

  function renderReviewDots() {
    const dotsEl = document.getElementById("revDots");
    dotsEl.innerHTML = "";
    for (let i = 0; i < reviewQueue.length; i++) {
      const d = document.createElement("span");
      let cls = "rev-dot";
      if (i < revResults.length) cls += revResults[i] ? " ok" : " miss";
      else if (i === revIdx) cls += " cur";
      d.className = cls;
      dotsEl.appendChild(d);
    }
  }

  function renderReviewQuestion() {
    revAnswered = false;
    const q = reviewQueue[revIdx];
    document.getElementById("revCounter").textContent = "Question " + (revIdx + 1) + " of " + reviewQueue.length;
    document.getElementById("revCategory").textContent = q.category;
    document.getElementById("revQuestion").textContent = q.prompt;
    document.getElementById("revFeedback").hidden = true;
    document.getElementById("btnRevNext").hidden = true;
    renderReviewDots();

    const choicesEl = document.getElementById("revChoices");
    const seqWrap = document.getElementById("revSeqWrap");

    if (q.kind === "mcq") {
      document.getElementById("revHint").textContent = "Choose the best answer below.";
      choicesEl.hidden = false;
      seqWrap.hidden = true;
      choicesEl.innerHTML = "";
      const indexed = shuffleArr(q.choices.map((text, origIdx) => ({ text, origIdx })));
      indexed.forEach(opt => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = opt.text;
        btn.dataset.orig = String(opt.origIdx);
        btn.addEventListener("click", () => handleMcqAnswer(btn, opt.origIdx === q.answer, q));
        choicesEl.appendChild(btn);
      });
    } else {
      document.getElementById("revHint").textContent = "Tap the three cards in order from first to last.";
      choicesEl.hidden = true;
      seqWrap.hidden = false;
      seqSelection = [];
      renderSeqQuestion(q, shuffleArr(q.steps));
    }
  }

  function handleMcqAnswer(btn, isCorrect, q) {
    if (revAnswered) return;
    revAnswered = true;
    document.querySelectorAll("#revChoices .choice-btn").forEach(b => {
      b.disabled = true;
      if (Number(b.dataset.orig) === q.answer) b.classList.add("correct");
    });
    if (!isCorrect) btn.classList.add("wrong");

    revResults.push(isCorrect);
    recordAnswer(q.itemId, isCorrect);
    if (isCorrect) SFX.chime(); else SFX.gentle();

    const fb = document.getElementById("revFeedback");
    fb.hidden = false;
    fb.className = "rev-feedback " + (isCorrect ? "ok" : "miss");
    fb.textContent = (isCorrect ? "Wonderful! " : "Good try! ") + q.explain;

    const nextBtn = document.getElementById("btnRevNext");
    nextBtn.hidden = false;
    nextBtn.querySelector("span").textContent = revIdx === reviewQueue.length - 1 ? "Finish Round" : "Next Question";
    renderReviewDots();
  }

  function renderSeqQuestion(q, bankOrder) {
    if (bankOrder) currentSeqBank = bankOrder;
    const pickedEl = document.getElementById("revSeqPicked");
    const bankEl = document.getElementById("revSeqBank");
    pickedEl.innerHTML = "";
    const labels = ["First", "Second", "Third"];
    for (let i = 0; i < 3; i++) {
      const val = seqSelection[i];
      const slot = document.createElement("div");
      slot.className = "seq-slot" + (val ? " filled" : "") + (revAnswered ? " ok" : "");
      slot.innerHTML = "<span class=\"slot-idx\">" + labels[i] + "</span><span class=\"slot-txt\">" + (val || "…") + "</span>";
      pickedEl.appendChild(slot);
    }

    bankEl.innerHTML = "";
    currentSeqBank.forEach(stepText => {
      const used = seqSelection.includes(stepText);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bank-stone";
      btn.disabled = used || revAnswered;
      btn.textContent = stepText;
      btn.addEventListener("click", () => {
        if (revAnswered || seqSelection.includes(stepText)) return;
        seqSelection.push(stepText);
        SFX.pluck(500 + seqSelection.length * 60);
        if (seqSelection.length === 3) {
          const isCorrect = q.steps.every((s, idx) => s === seqSelection[idx]);
          revAnswered = true;
          revResults.push(isCorrect);
          recordAnswer(q.itemId, isCorrect);
          if (isCorrect) SFX.chime(); else SFX.gentle();
          const fb = document.getElementById("revFeedback");
          fb.hidden = false;
          fb.className = "rev-feedback " + (isCorrect ? "ok" : "miss");
          fb.textContent = (isCorrect ? "Exact order! " : ("The right order is: " + q.steps.join(" → ") + ". ")) + q.explain;
          const nextBtn = document.getElementById("btnRevNext");
          nextBtn.hidden = false;
          nextBtn.querySelector("span").textContent = revIdx === reviewQueue.length - 1 ? "Finish Round" : "Next Question";
          renderReviewDots();
        }
        renderSeqQuestion(q);
      });
      bankEl.appendChild(btn);
    });
  }

  function finishReviewRound() {
    state.roundsDone += 1;
    saveState();
    const score = revResults.filter(Boolean).length;
    document.getElementById("revBody").hidden = true;
    document.getElementById("revComplete").hidden = false;
    document.getElementById("revScoreText").textContent = "You answered " + score + " of " + reviewQueue.length + " right!";
    const masteredCount = ALL_ITEMS.filter(it => state.items[it.id].mastery >= 2).length;
    document.getElementById("revNoteText").textContent = "Your Eternal Family Keepsake now shines with " + masteredCount + " of 12 stars and stones mastered. Missed or due topics will gently return next round.";
    SFX.chord();
    playClip("audio/14_cheer.mp3", "Wonderful work! You followed the light of Jesus Christ along the Plan of Happiness and the Covenant Path.");
  }

  function renderKeepsakeView() {
    const planGrid = document.getElementById("ksPlanGrid");
    const covGrid = document.getElementById("ksCovGrid");
    planGrid.innerHTML = "";
    covGrid.innerHTML = "";

    PLAN_STAGES.forEach(s => {
      const rec = state.items[s.id];
      const cls = rec.mastery >= 2 ? "mastered" : (rec.explored ? "warm" : "");
      const tile = document.createElement("div");
      tile.className = "ks-tile " + cls + (s.isCenter ? " center-ks" : "");
      const ico = s.isCenter ? "#i-sun" : "#i-star";
      const st = rec.mastery >= 2 ? "Mastered" : (rec.explored ? "Explored" : ("Stage " + s.num));
      tile.innerHTML = "<span class=\"ks-icon\"><svg class=\"ico-sm\"><use href=\"" + ico + "\"/></svg></span><span class=\"ks-name\">" + s.shortName + "</span><span class=\"ks-state\">" + st + "</span>";
      planGrid.appendChild(tile);
    });

    COVENANT_STEPS.forEach(c => {
      const rec = state.items[c.id];
      const cls = rec.mastery >= 2 ? "mastered" : (rec.explored ? "warm" : "");
      const tile = document.createElement("div");
      tile.className = "ks-tile " + cls;
      const ico = rec.mastery >= 2 ? "#i-check" : "#i-sparkle";
      const st = rec.mastery >= 2 ? "Mastered" : (rec.explored ? "Lit" : ("Step " + c.num));
      tile.innerHTML = "<span class=\"ks-icon\"><svg class=\"ico-sm\"><use href=\"" + ico + "\"/></svg></span><span class=\"ks-name\">" + c.shortName + "</span><span class=\"ks-state\">" + st + "</span>";
      covGrid.appendChild(tile);
    });

    const mastered = ALL_ITEMS.filter(it => state.items[it.id].mastery >= 2).length;
    const explored = ALL_ITEMS.filter(it => state.items[it.id].explored).length;
    document.getElementById("ksSummaryText").textContent = mastered + " of 12 mastered · " + explored + " of 12 explored. Tap Smart Next Review to strengthen any unmastered stars or stones.";
  }

  function bindEvents() {
    document.querySelectorAll("[data-go]").forEach(el => {
      el.addEventListener("click", () => {
        SFX.pluck(523.25);
        showView(el.dataset.go);
      });
    });

    document.getElementById("btnCover").addEventListener("click", () => {
      SFX.pluck(440);
      showView("home");
    });

    document.getElementById("btnMute").addEventListener("click", () => {
      muted = !muted;
      if (muted) stopNarration();
      const btn = document.getElementById("btnMute");
      btn.classList.toggle("muted", muted);
      document.getElementById("muteIcon").innerHTML = "<use href=\"" + (muted ? "#i-mute" : "#i-speak") + "\"/>";
    });

    document.getElementById("btnWelcomeSpeak").addEventListener("click", (e) => {
      playClip(
        "audio/00_welcome.mp3",
        "Welcome to the Plan of Salvation and Covenants! Heavenly Father loves you and prepared a great plan of happiness, with Jesus Christ at the very center.",
        e.currentTarget
      );
    });

    document.getElementById("btnStageListen").addEventListener("click", (e) => {
      const s = PLAN_STAGES[selectedStageIdx];
      playClip(s.audio, s.title + ". " + s.summary, e.currentTarget);
    });
    document.getElementById("btnStagePrev").addEventListener("click", () => selectStage(selectedStageIdx - 1, false));
    document.getElementById("btnStageNext").addEventListener("click", () => selectStage(selectedStageIdx + 1, false));

    document.getElementById("covModeExplore").addEventListener("click", () => setCovMode("explore"));
    document.getElementById("covModeOrder").addEventListener("click", () => setCovMode("order"));
    document.getElementById("btnCovListen").addEventListener("click", (e) => {
      const c = COVENANT_STEPS[selectedCovIdx];
      playClip(c.audio, c.title + ". " + c.summary, e.currentTarget);
    });
    document.getElementById("btnCovPrev").addEventListener("click", () => selectCovStone(selectedCovIdx - 1, false));
    document.getElementById("btnCovNext").addEventListener("click", () => selectCovStone(selectedCovIdx + 1, false));
    document.getElementById("btnOrderReset").addEventListener("click", () => { SFX.pluck(493.88); resetOrderChallenge(); });

    document.getElementById("btnReviewIntro").addEventListener("click", (e) => {
      playClip("audio/13_review_intro.mp3", "Time for your Interleaved Plan and Covenant Review!", e.currentTarget);
    });
    document.getElementById("btnReadQuestion").addEventListener("click", (e) => {
      const q = reviewQueue[revIdx];
      if (q) {
        stopNarration();
        const clip = (window.SHR_CLIPS || {})[q.prompt];
        if (clip && window.SHRSpeech && SHRSpeech.play) {
          SHRSpeech.play(clip, { text: q.prompt });
        } else {
          speakFallback(q.prompt, e.currentTarget);
        }
      }
    });
    document.getElementById("btnRevNext").addEventListener("click", () => {
      if (revIdx < reviewQueue.length - 1) {
        revIdx += 1;
        renderReviewQuestion();
      } else {
        finishReviewRound();
      }
    });
    document.getElementById("btnRevAgain").addEventListener("click", () => {
      SFX.pluck(587.33);
      startReviewRound();
    });

    document.getElementById("btnSmartNext").addEventListener("click", () => {
      SFX.pluck(587.33);
      showView("review");
    });
    document.getElementById("btnResetAsk").addEventListener("click", () => {
      document.getElementById("resetConfirm").hidden = false;
    });
    document.getElementById("btnResetNo").addEventListener("click", () => {
      document.getElementById("resetConfirm").hidden = true;
    });
    document.getElementById("btnResetYes").addEventListener("click", () => {
      state = defaultState();
      saveState();
      document.getElementById("resetConfirm").hidden = true;
      renderKeepsakeView();
      updateCoverStats();
    });
  }

  initStarCanvas();
  bindEvents();
  updateCoverStats();
})();
