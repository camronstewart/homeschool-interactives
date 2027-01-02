#!/usr/bin/env python3
"""Bring narration MP3s to consistent -16 LUFS / -1.5 dBTP after Kokoro render."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGES = ["paul-revere", "lafayette-voyage", "art-music-detective"]
BITRATE = "96k"


def measure(path: Path) -> dict:
    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-i", str(path),
            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
            "-f", "null", "-",
        ],
        check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True,
    )
    err = proc.stderr
    return json.loads(err[err.rfind("{"):err.rfind("}") + 1])


def correct(path: Path, bitrate: str) -> dict:
    info = measure(path)
    for _ in range(4):
        loud = float(info["input_i"])
        peak = float(info["input_tp"])
        if abs(loud + 16.0) <= 0.7 and peak <= -1.45:
            break
        drift = -16.0 - loud
        tmp = path.with_suffix(".fix.mp3")
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-i", str(path),
                "-af", f"volume={drift:.2f}dB,alimiter=limit=0.84:level=disabled",
                "-ar", "44100", "-ac", "1", "-b:a", bitrate,
                str(tmp),
            ],
            check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True,
        )
        tmp.replace(path)
        info = measure(path)
    return {
        "file": path.name,
        "i": float(info["input_i"]),
        "tp": float(info["input_tp"]),
        "bytes": path.stat().st_size,
    }


def main():
    import os
    bitrate = os.environ.get("NARRATION_BITRATE", BITRATE)
    report = {}
    for page in PAGES:
        folder = ROOT / page / "narration"
        rows = []
        files = sorted(folder.glob("*.mp3"))
        print(f"{page}: {len(files)} clips", flush=True)
        for i, path in enumerate(files, 1):
            rows.append(correct(path, bitrate))
            if i % 50 == 0 or i == len(files):
                print(f"  {page} {i}/{len(files)}", flush=True)
        loud = [r["i"] for r in rows]
        peaks = [r["tp"] for r in rows]
        report[page] = {
            "clips": len(rows),
            "bytes": sum(r["bytes"] for r in rows),
            "lufs_min": min(loud) if loud else None,
            "lufs_max": max(loud) if loud else None,
            "lufs_avg": (sum(loud) / len(loud)) if loud else None,
            "tp_max": max(peaks) if peaks else None,
        }
        print(json.dumps(report[page]), flush=True)
    total = sum(v["bytes"] for v in report.values())
    clips = sum(v["clips"] for v in report.values())
    print(f"total clips {clips}, {total} bytes, {total/1e6:.2f} MB")
    (ROOT / "scripts" / "narration-loudness-report.json").write_text(json.dumps(report, indent=2) + "\n")


if __name__ == "__main__":
    main()
