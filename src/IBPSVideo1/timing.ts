import { SCENES } from "./script";
import { FPS } from "./theme";
import type { SfxName } from "./ui";
import timingData from "../../public/audio/v1/timing.json";

export type LineSpan = {
  s: number;
  e: number;
  nextS: number;
  cue: string;
  sfx?: SfxName;
  sub: string;
};

export type VideoProps = {
  durations: number[];
  voiceReady: boolean;
  subtitles: boolean;
};

// Exact scene durations measured from generated MP3s + per-line natural pauses
export const measuredDurations = (): number[] => {
  return timingData.scenes.map((sc) => {
    const leadFrames = Math.round((sc.lead ?? 0.6) * FPS);
    const tailFrames = Math.round((sc.tail ?? 1.5) * FPS);
    const linesFrames = sc.lines.reduce((acc: number, sec: number, idx: number) => {
      const pauseSec = sc.pauses?.[idx] ?? 0.6;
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
    const pauseFrames = Math.round((sc.pauses?.[idx] ?? 0.6) * FPS);
    const e = s + durFrames;
    cur = e + pauseFrames;
    const ln = meta.lines[idx];
    return {
      s,
      e,
      nextS: cur,
      cue: ln?.cue ?? "",
      sfx: ln?.sfx,
      sub: ln?.sub ?? "",
    };
  });
};

export type SubtitleCue = { s: number; e: number; t: string };

export const cuesFor = (sceneIndex: number): SubtitleCue[] => {
  return lineSpans(sceneIndex).map((sp) => ({
    s: sp.s,
    e: Math.min(sp.nextS, sp.e + 9), // keep visible slightly past voice end without bleeding into long pause
    t: sp.sub,
  }));
};

export const getStepIndex = (frame: number, sceneIndex: number): number => {
  const spans = lineSpans(sceneIndex);
  let step = 0;
  for (let k = 0; k < spans.length; k++) {
    if (frame >= spans[k].s) {
      step = k;
    }
  }
  return step;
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
  const cueStart = spans.find((sp) => sp.cue === activeSpan?.cue)?.s ?? 0;
  const activeCue = activeSpan?.cue ?? "";
  return {
    step,
    activeCue,
    cueFrame: Math.max(0, frame - cueStart),
    lineFrame: Math.max(0, frame - (activeSpan?.s ?? 0)),
    spans,
  };
};
