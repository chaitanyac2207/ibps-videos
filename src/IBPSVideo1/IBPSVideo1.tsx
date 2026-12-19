import React from "react";
import { AbsoluteFill, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { VideoProps, cuesFor, defaultDurations, lineSpans } from "./timing";
import { CL, NavyBackground, SceneShell, Sfx } from "./ui";

import { S01_ColdOpen } from "./scenes/S01_ColdOpen";
import { S02_WelcomePromise } from "./scenes/S02_WelcomePromise";
import { S03_WhatIsIBPSPO } from "./scenes/S03_WhatIsIBPSPO";
import { S04_JobsAndLadder } from "./scenes/S04_JobsAndLadder";
import { S05_SalaryAndBenefits } from "./scenes/S05_SalaryAndBenefits";
import { S06_ThreeStages } from "./scenes/S06_ThreeStages";
import { S07_PrelimsAnalysis } from "./scenes/S07_PrelimsAnalysis";
import { S08_MainsAnalysis } from "./scenes/S08_MainsAnalysis";
import { S09_InterviewMerit } from "./scenes/S09_InterviewMerit";
import { S10_SyllabusHeatmap } from "./scenes/S10_SyllabusHeatmap";
import { S11_IsMathsFirst } from "./scenes/S11_IsMathsFirst";
import { S12_RoadmapAndNext } from "./scenes/S12_RoadmapAndNext";
import { S13_Outro } from "./scenes/S13_Outro";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [
  S01_ColdOpen,
  S02_WelcomePromise,
  S03_WhatIsIBPSPO,
  S04_JobsAndLadder,
  S05_SalaryAndBenefits,
  S06_ThreeStages,
  S07_PrelimsAnalysis,
  S08_MainsAnalysis,
  S09_InterviewMerit,
  S10_SyllabusHeatmap,
  S11_IsMathsFirst,
  S12_RoadmapAndNext,
  S13_Outro,
];

/* ---------------- Frame-Synced Crisp Subtitle Pill Overlay ---------------- */
const Subtitles: React.FC<{ starts: number[] }> = ({ starts }) => {
  const f = useCurrentFrame();
  const i = starts.reduce((m, s, k) => (f >= s ? k : m), 0);
  const rel = f - starts[i];
  const cue = cuesFor(i).find((c) => rel >= c.s && rel < c.e);
  if (!cue) return null;

  const span = cue.e - cue.s;
  const fadeIn = Math.min(4, span / 4);
  const fadeOut = Math.min(4, span / 4);
  const op = span <= 4 ? 1 : interpolate(rel, [cue.s, cue.s + fadeIn, cue.e - fadeOut, cue.e], [0, 1, 1, 0], CL);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 24,
        display: "flex",
        justifyContent: "center",
        opacity: op,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        style={{
          maxWidth: 1580,
          padding: "12px 36px",
          borderRadius: 18,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 30,
          fontWeight: 700,
          lineHeight: 1.42,
          color: C.ink,
          background: "rgba(255, 255, 255, 0.98)",
          border: `2.5px solid ${C.teal}`,
          boxShadow: "0 14px 36px rgba(15, 23, 42, 0.14)",
        }}
      >
        {cue.t}
      </div>
    </div>
  );
};

/* ---------------- Main Video 1 Composition ---------------- */
export const IBPSVideo1: React.FC<VideoProps> = ({ durations, voiceReady, subtitles }) => {
  const frame = useCurrentFrame();
  const starts = durations.reduce<number[]>((a, _d, i) => [...a, i === 0 ? 0 : a[i - 1] + durations[i - 1]], []);
  const accent = interpolateColors(frame, starts, SCENES.map((s) => s.accent));

  return (
    <AbsoluteFill style={{ fontFamily: FONT, backgroundColor: C.bg }}>
      <NavyBackground accent={accent} />

      {SCENES.map((s, i) => {
        const Comp = SCENE_COMPONENTS[i];
        const spans = lineSpans(i);
        const isFullscreenSpecial = i === 0 || i === SCENES.length - 1;

        return (
          <Sequence key={s.id} from={starts[i]} durationInFrames={durations[i]}>
            {isFullscreenSpecial ? (
              <Comp dur={durations[i]} />
            ) : (
              <SceneShell
                sceneNum={i + 1}
                totalScenes={SCENES.length}
                title={s.title}
                category={s.category}
                accent={s.accent}
                dur={durations[i]}
              >
                <Comp dur={durations[i]} />
              </SceneShell>
            )}

            {/* Quiet whoosh only on big section transitions (skip Scene 1 cold open) */}
            {i > 0 && i < SCENES.length - 1 && <Sfx name="whoosh" at={0} vol={0.14} dur={60} />}

            {/* Per-line subtle SFX (chime / click / pop / piano_note / whoosh) — NO BGM */}
            {spans.map((sp, k) =>
              sp.sfx ? <Sfx key={`sfx-${k}`} name={sp.sfx} at={sp.s} vol={sp.sfx === "piano_note" ? 0.16 : 0.12} dur={60} /> : null
            )}

            {/* Exact 1:1 Line Audio Playback */}
            {voiceReady &&
              spans.map((sp, k) => (
                <Sequence key={k} from={sp.s} durationInFrames={Math.max(1, sp.nextS - sp.s)} premountFor={90} style={{ pointerEvents: "none" }}>
                  <Audio src={staticFile(`audio/v1/vo/${s.id}_${String(k).padStart(2, "0")}.mp3`)} volume={1} />
                </Sequence>
              ))}
          </Sequence>
        );
      })}

      {subtitles && <Subtitles starts={starts} />}
    </AbsoluteFill>
  );
};

const defaultDurs = defaultDurations();
export const DEFAULT_DURATION = defaultDurs.reduce((a, b) => a + b, 0);
export const DEFAULT_PROPS: VideoProps = {
  durations: defaultDurs,
  voiceReady: true,
  subtitles: true,
};

export const IBPSVideo1Root: React.FC = () => {
  return (
    <Composition
      id="CrackIBPSPO-Video1"
      component={IBPSVideo1}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={DEFAULT_DURATION}
      defaultProps={DEFAULT_PROPS}
    />
  );
};
