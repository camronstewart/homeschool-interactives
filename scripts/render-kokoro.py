#!/usr/bin/env python3
"""Render narration lines with local Kokoro-82M af_heart and loudnorm them.

Usage:
  /tmp/kokoro-venv/bin/python scripts/render-kokoro.py queue.json

queue.json:
  { "bitrate": "96k", "items": [ {"page":"earth-layers","text":"...","file":"k0001.mp3"} ] }
"""
from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODEL = Path("/tmp/kokoro-models/kokoro-v1.0.onnx")
VOICES = Path("/tmp/kokoro-models/voices-v1.0.bin")
SPEED = 0.88

# Phonetic respellings for the synthesizer only. Page wording stays unchanged.
PRONOUNCE = [
    (r"\bNephi\b", "Nee-fye"),
    (r"\bMoroni\b", "Moh-roh-nye"),
    (r"\bMelchizedek\b", "Mel-KIZ-eh-dek"),
    (r"\bLiahona\b", "Lee-uh-HO-nuh"),
    (r"\bZarahemla\b", "Zair-uh-HEM-luh"),
    (r"\bAlma\b", "Al-muh"),
    (r"\bAbinadi\b", "Uh-BIN-uh-dye"),
    (r"\bMosiah\b", "Mo-ZY-uh"),
    (r"\bHelaman\b", "HEE-luh-mun"),
    (r"\bLehi\b", "LEE-high"),
    (r"\bSariah\b", "Suh-RY-uh"),
    (r"\bLaman\b", "LAY-mun"),
    (r"\bLemuel\b", "LEM-yoo-ul"),
    (r"\bGidgiddoni\b", "Gid-gid-DOH-nye"),
    (r"\bEther\b", "EE-ther"),
    (r"\bJared\b", "JAIR-ed"),
    (r"\bMahonri\b", "Muh-HAHN-rye"),
    (r"\bCumorah\b", "Kuh-MORE-uh"),
    (r"\bPalmyra\b", "Pal-MY-ruh"),
    (r"\bKirtland\b", "KURT-lund"),
    (r"\bNauvoo\b", "NAW-voo"),
    (r"\bMichelangelo\b", "My-kel-AN-jel-oh"),
    (r"\bSistine\b", "SIS-teen"),
    (r"\bCanaletto\b", "Kan-uh-LET-oh"),
    (r"\bGuardi\b", "GWAR-dee"),
    (r"\bBurano\b", "Boo-RAH-noh"),
    (r"\bMurano\b", "Moo-RAH-noh"),
    (r"\bVivaldi\b", "Vih-VAHL-dee"),
    (r"\bLeutze\b", "LOIT-suh"),
    (r"\bGlover\b", "GLUV-er"),
    (r"\bKnox\b", "Nox"),
    (r"\bTrenton\b", "TREN-tun"),
    (r"\bHessians\b", "HESH-unz"),
    (r"\bLafayette\b", "Lah-fee-ET"),
    (r"\bShenandoah\b", "Shen-un-DOH-uh"),
    (r"\bRappahannock\b", "Rap-uh-HAN-uk"),
    (r"\bBonneville\b", "BON-uh-vil"),
    (r"\bgneiss\b", "nice"),
    (r"\bGiotto\b", "JOT-oh"),
    (r"\bGhirlandaio\b", "Geer-lun-DYE-oh"),
    (r"\bPerugino\b", "Pair-oo-JEE-noh"),
    (r"\bBotticelli\b", "Bot-ih-CHEL-ee"),
    (r"\bciao\b", "chow"),
    (r"\bCiao\b", "Chow"),
    (r"\bgrazie\b", "GRAHT-see-eh"),
    (r"\bPietà\b", "pee-eh-TAH"),
]


def spoken_form(text: str) -> str:
    out = text
    for pat, repl in PRONOUNCE:
        out = re.sub(pat, repl, out)
    return out


def run(cmd):
    subprocess.check_call(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def loudnorm(wav: Path, mp3: Path, bitrate: str) -> None:
    probe = subprocess.check_output(
        [
            "ffmpeg", "-y", "-i", str(wav),
            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
            "-f", "null", "-",
        ],
        stderr=subprocess.STDOUT,
        text=True,
    )
    start = probe.rfind("{")
    end = probe.rfind("}")
    stats = json.loads(probe[start : end + 1])
    filt = (
        "loudnorm=I=-16:TP=-1.5:LRA=11:"
        f"measured_I={stats['input_i']}:"
        f"measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:"
        f"measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:"
        "linear=true"
    )
    run([
        "ffmpeg", "-y", "-i", str(wav),
        "-af", filt,
        "-ar", "44100", "-ac", "1",
        "-codec:a", "libmp3lame", "-b:a", bitrate,
        str(mp3),
    ])


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit("usage: render-kokoro.py queue.json")
    queue = json.loads(Path(sys.argv[1]).read_text())
    bitrate = queue.get("bitrate") or "96k"
    items = queue["items"]
    from kokoro_onnx import Kokoro
    import soundfile as sf

    kokoro = Kokoro(str(MODEL), str(VOICES))
    done = 0
    skipped = 0
    for item in items:
        page = item["page"]
        text = item["text"]
        filename = item["file"]
        dest_dir = ROOT / page / "audio"
        dest_dir.mkdir(parents=True, exist_ok=True)
        dest = dest_dir / filename
        if dest.exists() and dest.stat().st_size > 400 and not item.get("force"):
            skipped += 1
            continue
        samples, sr = kokoro.create(spoken_form(text), voice="af_heart", speed=SPEED, lang="en-us")
        with tempfile.TemporaryDirectory() as tmp:
            wav = Path(tmp) / "clip.wav"
            sf.write(str(wav), samples, sr)
            loudnorm(wav, dest, bitrate)
        done += 1
        if done % 25 == 0:
            print(f"rendered {done} skipped {skipped} / {len(items)}", flush=True)
    print(f"done rendered={done} skipped={skipped} total={len(items)} bitrate={bitrate}")


if __name__ == "__main__":
    main()
