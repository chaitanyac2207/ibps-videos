import React from "react";
import { AbsoluteFill, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { VideoProps, cuesFor, defaultDurations, lineSpans } from "./timing";
import { CL, LightBackground, SceneShell, Sfx } from "./ui";

import { S01_Opening } from "./scenes/S01_Opening";
import { S02_FourStepMethod } from "./scenes/S02_FourStepMethod";
import { S03_PercentFractions } from "./scenes/S03_PercentFractions";
import { S04_Identities } from "./scenes/S04_Identities";
import { S05_Decimals } from "./scenes/S05_Decimals";
import { S06_PowersIndices } from "./scenes/S06_PowersIndices";
import { S07_MissingNumbers } from "./scenes/S07_MissingNumbers";
import { S08_ExamLink3A } from "./scenes/S08_ExamLink3A";
import { S09_ApproxOpening } from "./scenes/S09_ApproxOpening";
import { S10_RoundFriendly } from "./scenes/S10_RoundFriendly";
import { S11_RootsCubes } from "./scenes/S11_RootsCubes";
import { S12_ErrorControl } from "./scenes/S12_ErrorControl";
import { S13_OptionGapLastDigit } from "./scenes/S13_OptionGapLastDigit";
import { S14_WorkedExamples3B } from "./scenes/S14_WorkedExamples3B";
import { S15_ApproxTrapsTime } from "./scenes/S15_ApproxTrapsTime";
import { S16_Bridge3C } from "./scenes/S16_Bridge3C";
import { S17_FractionalPowers } from "./scenes/S17_FractionalPowers";
import { S18_Surds } from "./scenes/S18_Surds";
import { S19_LongChains } from "./scenes/S19_LongChains";
import { S20_MissingTwoStep } from "./scenes/S20_MissingTwoStep";
import { S21_TrapsTen3C } from "./scenes/S21_TrapsTen3C";
import { S22_TimePlan } from "./scenes/S22_TimePlan";
import { S23_MasteryGates } from "./scenes/S23_MasteryGates";
import { S24_PlanAndOutro } from "./scenes/S24_PlanAndOutro";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [
  S01_Opening,
  S02_FourStepMethod,
  S03_PercentFractions,
  S04_Identities,
  S05_Decimals,
  S06_PowersIndices,
  S07_MissingNumbers,
  S08_ExamLink3A,
  S09_ApproxOpening,
  S10_RoundFriendly,
  S11_RootsCubes,
  S12_ErrorControl,
  S13_OptionGapLastDigit,
  S14_WorkedExamples3B,
  S15_ApproxTrapsTime,
  S16_Bridge3C,
  S17_FractionalPowers,
  S18_Surds,
  S19_LongChains,
  S20_MissingTwoStep,
  S21_TrapsTen3C,
  S22_TimePlan,
  S23_MasteryGates,
  S24_PlanAndOutro,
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

/* ---------------- Main Video 3 Composition (NO BGM, SFX ONLY) ---------------- */
export const IBPSVideo3: React.FC<VideoProps> = ({ durations, voiceReady, subtitles }) => {
  const frame = useCurrentFrame();
  const starts = durations.reduce<number[]>((a, _d, i) => [...a, i === 0 ? 0 : a[i - 1] + durations[i - 1]], []);
  const accent = interpolateColors(frame, starts, SCENES.map((s) => s.accent));

  return (
    <AbsoluteFill style={{ fontFamily: FONT, backgroundColor: C.bg }}>
      <LightBackground accent={accent} />

      {/* Zero Background Music — Crisp SFX Cues Only */}
      {SCENES.map((s, i) => {
        const Comp = SCENE_COMPONENTS[i];
        const spans = lineSpans(i);
        const isFullscreenSpecial = i === 0 || i === SCENES.length - 1;
        const moduleTag =
          i < 8 ? "3A • SIMPLIFICATION" : i < 16 ? "3B • APPROXIMATION" : "3C • MAINS & GATES";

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
                moduleTag={moduleTag}
              >
                <Comp dur={durations[i]} />
              </SceneShell>
            )}

            {/* Subtle Transition Whoosh between scenes */}
            {i > 0 && i < SCENES.length - 1 && <Sfx name="whoosh" at={0} vol={0.13} dur={55} />}

            {/* Line-synced subtle SFX markers + 1:1 Male Voice Narration */}
            {spans.map((sp, k) => {
              const sfxName = s.lines[k]?.sfx;
              return (
                <React.Fragment key={k}>
                  {sfxName && <Sfx name={sfxName} at={Math.max(0, sp.s - 2)} vol={sfxName === "chime" ? 0.15 : 0.11} dur={55} />}
                  {voiceReady && (
                    <Sequence from={sp.s} durationInFrames={Math.max(1, sp.nextS - sp.s)} premountFor={90} style={{ pointerEvents: "none" }}>
                      <Audio src={staticFile(`audio/v3/vo/${s.id}_${String(k).padStart(2, "0")}.mp3`)} volume={1} />
                    </Sequence>
                  )}
                </React.Fragment>
              );
            })}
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

export const IBPSVideo3Root: React.FC = () => {
  return (
    <Composition
      id="CrackIBPSPO-Video3"
      component={IBPSVideo3}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={DEFAULT_DURATION}
      defaultProps={DEFAULT_PROPS}
    />
  );
};
