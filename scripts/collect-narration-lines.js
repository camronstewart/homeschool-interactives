#!/usr/bin/env node
/* Collect every narration line the three Kokoro pages can speak.
   Writes scripts/narration-lines.json for the local renderer. */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");

function norm(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function add(map, text, speak) {
  const key = norm(text);
  if (!key) return;
  if (!map[key]) map[key] = { text: key, speak: norm(speak || key) };
}

function loadAssigned(file, name) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  const sandbox = { window: {}, console };
  vm.runInNewContext(src + "\nthis.__export = " + name + ";", sandbox, { filename: file });
  return sandbox.__export;
}

function extractConsts(file, names) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  const cut = src.search(/\nlet |\nfunction |\nwindow\.renderScene/);
  const head = cut > 0 ? src.slice(0, cut) : src;
  const sandbox = {};
  vm.runInNewContext(head + "\n" + names.map((n) => "this." + n + " = " + n + ";").join("\n"), sandbox, { filename: file });
  return sandbox;
}

function storyLines(file, extras) {
  const data = extractConsts(file, ["POEM", "SCENES", "REVIEW"].filter((n) => {
    const src = fs.readFileSync(path.join(ROOT, file), "utf8");
    return src.includes("const " + n + " ");
  }));
  const lines = {};
  (data.SCENES || []).forEach((scene) => {
    add(lines, scene.say);
    add(lines, scene.say + " " + scene.more);
  });
  (data.REVIEW || []).forEach((item) => {
    add(lines, item.q);
    add(lines, item.say);
    add(lines, "Try another answer. " + item.q);
  });
  extras.forEach((text) => add(lines, text));
  if (data.POEM) add(lines, data.POEM[0] + " " + data.POEM[1]);
  return lines;
}

function artMusicLines() {
  const data = loadAssigned("art-music-detective/data.js", "window.AMD_DATA");
  const lines = {};
  const makers = data.artists.concat(data.composers);
  [
    "Art and Music. Choose Art or Music.",
    "Art. Choose how easy or hard. Easy, Medium, Hard, or Expert.",
    "Music. Choose how easy or hard. Easy, Medium, Hard, or Expert.",
    "Look around. Tap a song to listen.",
    "Who made this?",
    "Who made this music?",
    "Which period?",
    "Yes!",
    "Look again.",
    "You finished.",
    "Play again, or choose something new.",
    "Art.",
    "Music."
  ].forEach((text) => add(lines, text));
  data.levels.forEach((lv) => add(lines, lv.say));
  makers.forEach((maker) => {
    add(lines, "Meet " + maker.name + ".");
    add(lines, maker.short);
    add(lines, maker.sayClue || maker.clue);
    if (maker.clues) {
      if (maker.clues.subject) add(lines, maker.clues.subject);
      if (maker.clues.mood) add(lines, maker.clues.mood);
    }
    add(lines, maker.period);
    add(lines, "It is from the " + maker.period + ".");
    add(lines, "You picked " + maker.period + ".");
    add(lines, "You picked " + maker.short + ".");
    maker.works.forEach((work) => {
      add(lines, work.title);
      if (work.look) add(lines, work.look);
      if (work.listen) add(lines, work.listen);
      add(lines, maker.name + " made " + work.title + ".");
    });
  });
  for (let total = 6; total <= 8; total++) {
    for (let score = 0; score <= total; score++) {
      add(lines, "You found " + score + " of " + total + ".");
    }
  }
  return lines;
}

function main() {
  const paul = storyLines("paul-revere/app.js", [
    "Paul Revere's Midnight Ride. Hang one or two lanterns, ride from Charlestown to Lexington, meet Dawes and Prescott, and tap the galloping poem. Easy tap is for little hands.",
    "Yes. Two lanterns meant by sea. That is what happened.",
    "One lantern meant by land. That night the soldiers crossed by boat, so the signal was two.",
    "Two lanterns shine. The British are coming by sea.",
    "Hang the first lantern, then the second.",
    "The boat slips across the dark river.",
    "Charlestown. The ride begins.",
    "Medford. Wake the village.",
    "Lexington. Adams and Hancock are here.",
    "Follow the road in order.",
    "Yes. That is the night in order.",
    "Think what happened first."
  ]);
  const lafayette = storyLines("lafayette-voyage/app.js", [
    "Lafayette's Voyage to America. A 19-year-old marquis bought the ship La Victoire, sailed in 1777, met Washington, and became the hero of two worlds. Easy tap is for little hands.",
    "La Victoire sails for America.",
    "France. The voyage begins.",
    "The Atlantic Ocean. Weeks at sea.",
    "America. Lafayette lands in South Carolina.",
    "Follow the voyage in order.",
    "The doctor cared for Lafayette, and he got well.",
    "Yes. France sent ships, soldiers, and money.",
    "Think about ships and soldiers from France.",
    "Yes. That is Lafayette's voyage in order.",
    "Think what happened first.",
    "Why did France help America?"
  ]);
  const art = artMusicLines();
  const out = {
    voice: "af_heart",
    pages: {
      "paul-revere": Object.values(paul),
      "lafayette-voyage": Object.values(lafayette),
      "art-music-detective": Object.values(art)
    }
  };
  const dest = path.join(ROOT, "scripts/narration-lines.json");
  fs.writeFileSync(dest, JSON.stringify(out, null, 2) + "\n");
  Object.keys(out.pages).forEach((page) => {
    console.log(page + ": " + out.pages[page].length + " lines");
  });
}

main();
