import { SCENES } from "./script";
import { FPS } from "./theme";
import timingData from "../../public/audio/v2/timing.json";

export type LineSpan = {
  s: number;
  e: number;
  nextS: number;
  cue: string;
  sub: string;
};

export type VideoProps = {
  durations: number[];
  voiceReady: boolean;
  subtitles: boolean;
};

export const measuredDurations = (): number[] => {
  return timingData.scenes.map((sc) => {
    const leadFrames = Math.round((sc.lead ?? 0.6) * FPS);
    const tailFrames = Math.round((sc.tail ?? 1.6) * FPS);
    const linesFrames = sc.lines.reduce((acc: number, sec: number, idx: number) => {
      const pauseSec = sc.pauses?.[idx] ?? 0.75;
      return acc + Math.ceil(sec * FPS) + Math.round(pauseSec * FPS);
    }, 0);
    return leadFrames + linesFrames + tailFrames;
  });
};

export const defaultDurations = measuredDurations;

export const lineSpans = (sceneIndex: number): LineSpan[] => {
  const sc = timingData.scenes[sceneIndex];
  const meta = SCENES[sceneIndex];
  let cur = Math.round((sc.lead ?? 0.6) * FPS);

  return sc.lines.map((sec: number, idx: number) => {
    const s = cur;
    const durFrames = Math.ceil(sec * FPS);
    const pauseFrames = Math.round((sc.pauses?.[idx] ?? 0.75) * FPS);
    const e = s + durFrames;
    cur = e + pauseFrames;
    const ln = meta.lines[idx];
    return {
      s,
      e,
      nextS: cur,
      cue: ln?.cue ?? "",
      sub: ln?.sub ?? "",
    };
  });
};

export type SubtitleCue = { s: number; e: number; t: string };

export const cuesFor = (sceneIndex: number): SubtitleCue[] => {
  return lineSpans(sceneIndex).map((sp) => ({
    s: sp.s,
    e: Math.min(sp.nextS, sp.e + 9),
    t: sp.sub,
  }));
};

export const useSceneTiming = (frame: number, sceneIndex: number) => {
  const spans = lineSpans(sceneIndex);
  let step = 0;
  for (let k = 0; k < spans.length; k++) {
    if (frame >= spans[k].s) {
      step = k;
    }
  }
  const activeSpan = spans[step];
  const activeCue = activeSpan?.cue ?? "";
  const cueStart = spans.find((sp) => sp.cue === activeCue)?.s ?? 0;

  const cueStartFrame = (cue: string): number => spans.find((sp) => sp.cue === cue)?.s ?? 999999;
  const reached = (cue: string): boolean => frame >= cueStartFrame(cue);

  const pauseProgress = (cue: string): { active: boolean; progress: number; remLabel: string } => {
    const sp = spans.find((x) => x.cue === cue);
    if (!sp) return { active: false, progress: 0, remLabel: "READY" };
    // Countdown during the silent pause after the question is spoken (plus final 1s of line)
    const countStart = Math.max(sp.s, sp.e - 15);
    const countEnd = sp.nextS;
    if (frame < sp.s) return { active: false, progress: 0, remLabel: "WAIT" };
    if (frame >= countEnd) return { active: false, progress: 1, remLabel: "TIME UP!" };
    const p = Math.min(1, Math.max(0, (frame - countStart) / Math.max(1, countEnd - countStart)));
    const secs = Math.max(0, Math.ceil((countEnd - frame) / FPS));
    return { active: true, progress: p, remLabel: `${secs}s LEFT` };
  };

  // Smooth 15s circular countdown spanning the Pause & Try window until answer reveal cue
  const pauseRing = (cue: string, doneCue?: string) => {
    const sp = spans.find((x) => x.cue === cue);
    if (!sp) return { active: false, progress: 0, secondsRemaining15: 15, done: false };
    const done = doneCue ? reached(doneCue) : frame >= sp.nextS;
    if (done) return { active: false, progress: 1, secondsRemaining15: 0, done: true };
    if (frame < sp.s) return { active: false, progress: 0, secondsRemaining15: 15, done: false };
    const p = Math.min(1, Math.max(0, (frame - sp.s) / Math.max(1, sp.nextS - sp.s)));
    const rem15 = Math.max(1, Math.ceil((1 - p) * 15));
    return { active: true, progress: p, secondsRemaining15: rem15, done: false };
  };

  return {
    step,
    activeCue,
    cueFrame: Math.max(0, frame - cueStart),
    lineFrame: Math.max(0, frame - (activeSpan?.s ?? 0)),
    spans,
    reached,
    pauseProgress,
    pauseRing,
  };
};
