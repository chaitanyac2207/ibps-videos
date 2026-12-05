"""Synthesizes peaceful Telugu+English male voiceover (te-IN-MohanNeural) for IBPSVideo1.
BGM is intentionally omitted (SFX only, matching Videos 2 and 3).
Measures exact MP3 lengths with mutagen and outputs public/audio/v1/timing.json.
"""
import argparse
import asyncio
import json
import os
import sys
from mutagen.mp3 import MP3

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = os.path.join(ROOT, "src", "IBPSVideo1", "script.json")
VO_DIR = os.path.join(ROOT, "public", "audio", "v1", "vo")
OUT_JSON = os.path.join(ROOT, "public", "audio", "v1", "timing.json")

ap = argparse.ArgumentParser()
ap.add_argument("--voice", default="te-IN-MohanNeural")
ap.add_argument("--rate", default="-5%")
ap.add_argument("--only", default=None)
a = ap.parse_args()

with open(SCRIPT, "r", encoding="utf-8") as f:
    scenes = json.load(f)

os.makedirs(VO_DIR, exist_ok=True)


def fname(sid, i):
    return os.path.join(VO_DIR, f"{sid}_{i:02d}.mp3")


async def synth_one(text, path, sem):
    import edge_tts
    async with sem:
        for _attempt in range(5):
            try:
                await edge_tts.Communicate(text, a.voice, rate=a.rate).save(path)
                if os.path.exists(path) and os.path.getsize(path) > 500:
                    return
            except Exception as e:
                print(f"  retry {os.path.basename(path)}: {e}")
            await asyncio.sleep(1.0)
        sys.exit(f"Failed to generate {path}")


async def run(jobs):
    sem = asyncio.Semaphore(6)
    await asyncio.gather(*[synth_one(t, p, sem) for t, p in jobs])


# Clean stale MP3s when running a full regeneration so extra old files never linger
if not a.only:
    for fn in os.listdir(VO_DIR):
        if fn.endswith(".mp3"):
            os.remove(os.path.join(VO_DIR, fn))

targets = [s for s in scenes if not a.only or s["id"] == a.only]
jobs = [(ln["tts"], fname(s["id"], i)) for s in targets for i, ln in enumerate(s["lines"])]
print(f"Synthesizing {len(jobs)} voice files for Video 1 ({a.voice}, rate={a.rate}, NO BGM)...")
asyncio.run(run(jobs))

res = []
total_speech_sec = 0.0
total_full_sec = 0.0
for s in scenes:
    line_secs = []
    pauses = []
    for i, ln in enumerate(s["lines"]):
        p = fname(s["id"], i)
        if not os.path.exists(p):
            sys.exit(f"Missing {p}")
        sec = round(MP3(p).info.length, 3)
        line_secs.append(sec)
        pauses.append(ln.get("pause", 0.9))
    s_dur = round(s.get("lead", 0.6) + sum(line_secs) + sum(pauses) + s.get("tail", 1.6), 3)
    total_speech_sec += sum(line_secs)
    total_full_sec += s_dur
    res.append({
        "id": s["id"],
        "lead": s.get("lead", 0.6),
        "tail": s.get("tail", 1.6),
        "lines": line_secs,
        "pauses": pauses,
        "totalSec": s_dur,
    })
    print(f"  {s['id']}: speech={sum(line_secs):5.1f}s -> scene total={s_dur:5.1f}s ({s_dur/60:.2f}m)")

os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
with open(OUT_JSON, "w", encoding="utf-8") as f:
    json.dump({
        "voiceReady": True,
        "bgmRemoved": True,
        "voice": a.voice,
        "rate": a.rate,
        "totalSec": round(total_full_sec, 3),
        "scenes": res,
    }, f, indent=2)

print(f"\n[SUCCESS] timing.json saved: speech={total_speech_sec/60:.2f}m, FULL VIDEO={total_full_sec:.1f}s = {total_full_sec/60:.2f} mins")
