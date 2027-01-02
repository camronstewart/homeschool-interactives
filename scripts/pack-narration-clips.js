#!/usr/bin/env node
/* Copy rendered narration MP3s into the numbered clip layout used by
   SHRSpeech.play(), and write the text-to-file map each page loads. */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const LINES = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/narration-lines.json"), "utf8"));

const PAGES = {
  "paul-revere": { dir: "paul-revere/audio", prefix: "audio/" },
  "lafayette-voyage": { dir: "lafayette-voyage/audio", prefix: "audio/" },
  "art-music-detective": { dir: "art-music-detective/narration", prefix: "narration/", clipsFile: "art-music-detective/audio/clips.js" }
};

function clipId(text) {
  return crypto.createHash("sha1").update(text).digest("hex").slice(0, 12);
}

function pad(n) {
  return String(n).padStart(3, "0");
}

function main() {
  Object.keys(PAGES).forEach((page) => {
    const spec = PAGES[page];
    const srcDir = path.join(ROOT, page, "narration");
    const destDir = path.join(ROOT, spec.dir);
    fs.mkdirSync(destDir, { recursive: true });
    const lines = LINES.pages[page].slice().sort((a, b) => a.text.localeCompare(b.text));
    const map = {};
    lines.forEach((item, index) => {
      const src = path.join(srcDir, clipId(item.text) + ".mp3");
      if (!fs.existsSync(src)) throw new Error("Missing clip for " + page + ": " + item.text);
      const name = pad(index + 1) + ".mp3";
      const dest = path.join(destDir, name);
      if (path.resolve(src) !== path.resolve(dest)) fs.copyFileSync(src, dest);
      map[item.text] = spec.prefix + name;
    });
    const clipsPath = path.join(ROOT, spec.clipsFile || (spec.dir + "/clips.js"));
    const body = "window.SHR_CLIPS = " + JSON.stringify(map, null, 2) + ";\n";
    fs.writeFileSync(clipsPath, body);
    if (spec.dir !== page + "/narration") {
      fs.rmSync(srcDir, { recursive: true, force: true });
    } else {
      fs.readdirSync(srcDir).forEach((name) => {
        if (/^[0-9a-f]{12}\.mp3$/.test(name)) fs.unlinkSync(path.join(srcDir, name));
      });
    }
    console.log(page + ": " + lines.length + " clips");
  });
}

main();
