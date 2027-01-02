#!/usr/bin/env python3
"""Render Kokoro-82M af_heart narration clips and loudness-normalize them.

Requires a local Kokoro install. Does not call any online TTS service.
"""
from __future__ import annotations

import hashlib
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1]
LINES_PATH = ROOT / "scripts" / "narration-lines.json"
RESPELL_PATH = ROOT / "scripts" / "narration-respell.json"
SPEED = float(os.environ.get("KOKORO_SPEED", "0.92"))
VOICE = "af_heart"
BITRATE = os.environ.get("NARRATION_BITRATE", "96k")
SAMPLE_RATE = 24000


def clip_id(text: str) -> str:
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:12]


def load_respell() -> dict:
    if not RESPELL_PATH.exists():
        return {}
    return json.loads(RESPELL_PATH.read_text())


def speak_text(text: str, respell: dict) -> str:
    spoken = text
    # Longer keys first so "Paul Revere" wins over "Revere".
    for src, dst in sorted(respell.items(), key=lambda kv: len(kv[0]), reverse=True):
        spoken = spoken.replace(src, dst)
    return spoken


def run(cmd):
    return subprocess.run(cmd, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)


def loudnorm_two_pass(wav_path: Path, mp3_path: Path) -> dict:
    measured = measure_loudness(wav_path)
    filt = (
        "loudnorm=I=-16:TP=-1.5:LRA=11:"
        f"measured_I={measured['input_i']}:"
        f"measured_TP={measured['input_tp']}:"
        f"measured_LRA={measured['input_lra']}:"
        f"measured_thresh={measured['input_thresh']}:"
        f"offset={measured['target_offset']}:"
        "linear=true:print_format=summary"
    )
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    norm_wav = mp3_path.with_suffix(".norm.wav")
    subprocess.run(
        [
            "ffmpeg", "-y", "-hide_banner", "-i", str(wav_path),
            "-af", filt,
            "-ar", "44100", "-ac", "1",
            str(norm_wav),
        ],
        check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True,
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-hide_banner", "-i", str(norm_wav),
            "-ar", "44100", "-ac", "1", "-b:a", BITRATE,
            str(mp3_path),
        ],
        check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True,
    )
    try:
        norm_wav.unlink()
    except OSError:
        pass
    out = measure_loudness(mp3_path)
    return {
        "input_i": float(measured["input_i"]),
        "output_i": float(out["input_i"]),
        "output_tp": float(out["input_tp"]),
        "bytes": mp3_path.stat().st_size,
    }


def measure_loudness(path: Path) -> dict:
    verify = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-i", str(path),
            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
            "-f", "null", "-",
        ],
        check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True,
    )
    verr = verify.stderr
    return json.loads(verr[verr.rfind("{"):verr.rfind("}") + 1])


def synthesize(pipeline, text: str) -> np.ndarray:
    chunks = []
    for _, _, audio in pipeline(text, voice=VOICE, speed=SPEED):
        chunks.append(np.asarray(audio, dtype=np.float32))
    if not chunks:
        raise RuntimeError("Kokoro produced no audio for: " + text)
    audio = np.concatenate(chunks)
    # Tiny fade and pad so MP3 encoding does not clip the first syllable.
    fade = min(240, max(1, audio.shape[0] // 20))
    audio[:fade] *= np.linspace(0, 1, fade, dtype=np.float32)
    audio[-fade:] *= np.linspace(1, 0, fade, dtype=np.float32)
    pad = np.zeros(int(SAMPLE_RATE * 0.08), dtype=np.float32)
    return np.concatenate([pad, audio, pad])


def main():
    pages = sys.argv[1:] or ["paul-revere", "lafayette-voyage", "art-music-detective"]
    data = json.loads(LINES_PATH.read_text())
    respell = load_respell()
    from kokoro import KPipeline
    pipeline = KPipeline(lang_code="a")

    report = {"voice": VOICE, "speed": SPEED, "bitrate": BITRATE, "pages": {}}
    for page in pages:
        lines = data["pages"][page]
        out_dir = ROOT / page / "narration"
        out_dir.mkdir(parents=True, exist_ok=True)
        manifest = {"voice": "Kokoro-82M af_heart", "speed": SPEED, "clips": {}}
        stats = []
        print(f"Rendering {page}: {len(lines)} clips", flush=True)
        for i, item in enumerate(lines, 1):
            text = item["text"]
            spoken = speak_text(item.get("speak") or text, respell)
            file_name = clip_id(text) + ".mp3"
            dest = out_dir / file_name
            manifest["clips"][text] = file_name
            if dest.exists() and dest.stat().st_size > 400:
                stats.append({"text": text, "file": file_name, "skipped": True, "bytes": dest.stat().st_size})
                continue
            audio = synthesize(pipeline, spoken)
            with tempfile.TemporaryDirectory() as tmp:
                wav = Path(tmp) / "clip.wav"
                sf.write(wav, audio, SAMPLE_RATE)
                info = loudnorm_two_pass(wav, dest)
            info.update({"text": text, "speak": spoken, "file": file_name})
            stats.append(info)
            if i % 25 == 0 or i == len(lines):
                print(f"  {page} {i}/{len(lines)}", flush=True)
        (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
        loud = [s["output_i"] for s in stats if "output_i" in s]
        report["pages"][page] = {
            "clips": len(lines),
            "bytes": sum(s.get("bytes", 0) for s in stats),
            "lufs_min": min(loud) if loud else None,
            "lufs_max": max(loud) if loud else None,
            "lufs_avg": (sum(loud) / len(loud)) if loud else None,
        }
        print(json.dumps(report["pages"][page]), flush=True)
    (ROOT / "scripts" / "narration-render-report.json").write_text(json.dumps(report, indent=2) + "\n")


if __name__ == "__main__":
    main()
