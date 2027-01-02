# Stewart Homeschooling Resources

This repository is the family site at https://stewarthomeschool.com/. Keep the custom domain, GitHub Pages deployment from `main`, and existing activity URLs.

## Catalog

[`catalog.js`](catalog.js) is the single catalog for Home, Library, Printables, videos, and month views. Add a new item by appending one object to `apps`, `printables`, or `videos`. Do not rename published `href` paths.

## Offline downloads are required for every catalog item

Every current and future catalog item must be available to download for offline use. This includes activities, printable PDFs, videos, and any other resource type the site lists.

The same rule applies to later changes inside an existing item: new poems, images, audio, scripts, fonts, and other assets must be included in that item's download, and a device that already saved the item must be able to detect the update.

Do not depend on a contributor remembering to rebuild `offline-manifest.json`. The deploy workflow rebuilds the complete file list from the catalog and the repository before publishing. That list must include every catalog category, shared activity files, and every file in an activity folder, including assets loaded by `import()`, `import.meta.url`, query strings, or padded filenames.

GitHub Pages currently publishes `main` directly. Do not change that repository setting yourself. After Pages is switched to GitHub Actions, the deploy workflow must rebuild the manifest before publishing so the first deploy is complete.

Downloads stay optional. The site must not automatically download full-size activities, PDFs, or videos. Existing saved downloads must keep working. No profiles or tracking.

After adding or changing catalog content, run:

```bash
npm install
npm run test:offline
npm run test:deploy
```

## Other standing constraints

- Branding is Stewart Homeschooling Resources.
- The whole site remains one installable web app.
- Use local bundled fonts and assets. The only allowed external links are lds.org and churchofjesuschrist.org.
- Save controls must not cover activity controls on desktop, iPad, or iPhone.
- New pages that read aloud should use pre-rendered Kokoro-82M `af_heart` narration clips, played through `SHRSpeech.play()` in [`native-speech.js`](native-speech.js). Keep device `speechSynthesis` only as a fallback when a clip is missing or fails to load. Do not use paid or online TTS.
- Load `native-speech.js` before the activity speech code. Speak from a tap (`touchend` or `click`), never from a silent volume-0 unlock utterance. After `speechSynthesis.cancel()`, wait a short gap before the next fallback `speak()`. If a chosen fallback voice never starts, retry with the engine default `en-US` voice.
- Put narration MP3s in the activity folder so the offline download includes them. Normalize clips to -16 LUFS, 44.1 kHz mono. Stop the current clip before starting a new one. Mute, Again/replay, and Stop must still work.
- iPhone sound effects made with Web Audio must call `SHRSpeech.unlockPlayback()` on the first tap. That sets `navigator.audioSession.type = "playback"` when Safari has it, and starts a quiet looping `<audio>` element so the ring/silent switch does not mute the page.
