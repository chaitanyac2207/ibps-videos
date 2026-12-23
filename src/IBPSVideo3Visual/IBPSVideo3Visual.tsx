import React from "react";
import { AbsoluteFill, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { VideoProps, cuesFor, defaultDurations, lineSpans } from "./timing";
import { CL, LightBackground, SceneShell, Sfx } from "./ui";

import { S01_Opening } from "./scenes/S01_Opening";
import { S02_FourStepMethod } from "./scenes/S02_FourStepMethod";
import { S03_BodmasFence } from "./scenes/S03_BodmasFence";
import { S04_PercentFractions } from "./scenes/S04_PercentFractions";
import { S05_AlgebraIdentities } from "./scenes/S05_AlgebraIdentities";
import { S06_DecimalsBalance } from "./scenes/S06_DecimalsBalance";
import { S07_PowersIndices } from "./scenes/S07_PowersIndices";
import { S08_MissingBalance } from "./scenes/S08_MissingBalance";
import { S09_ExamLink3A } from "./scenes/S09_ExamLink3A";
import { S10_ApproxIntro } from "./scenes/S10_ApproxIntro";
import { S11_FriendlyRounding } from "./scenes/S11_FriendlyRounding";
import { S12_RootsGap } from "./scenes/S12_RootsGap";
import { S13_ErrorSpeedometer } from "./scenes/S13_ErrorSpeedometer";
import { S14_OptionGapDigit } from "./scenes/S14_OptionGapDigit";
import { S15_WorkedExamples3B } from "./scenes/S15_WorkedExamples3B";
import { S16_ApproxTraps } from "./scenes/S16_ApproxTraps";
import { S17_FractionalPowers } from "./scenes/S17_FractionalPowers";
import { S18_SurdsConjugates } from "./scenes/S18_SurdsConjugates";
import { S19_MainsChains } from "./scenes/S19_MainsChains";
import { S20_NestedMixed } from "./scenes/S20_NestedMixed";
import { S21_MissingTwoStep } from "./scenes/S21_MissingTwoStep";
import { S22_TrapsTenShield } from "./scenes/S22_TrapsTenShield";
import { S23_PaceAndGates } from "./scenes/S23_PaceAndGates";
import { S24_PlanOutro } from "./scenes/S24_PlanOutro";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [
  S01_Opening,
  S02_FourStepMethod,
  S03_BodmasFence,
  S04_PercentFractions,
  S05_AlgebraIdentities,
  S06_DecimalsBalance,
  S07_PowersIndices,
  S08_MissingBalance,
  S09_ExamLink3A,
  S10_ApproxIntro,
  S11_FriendlyRounding,
  S12_RootsGap,
  S13_ErrorSpeedometer,
  S14_OptionGapDigit,
  S15_WorkedExamples3B,
  S16_ApproxTraps,
  S17_FractionalPowers,
  S18_SurdsConjugates,
  S19_MainsChains,
  S20_NestedMixed,
  S21_MissingTwoStep,
  S22_TrapsTenShield,
  S23_PaceAndGates,
  S24_PlanOutro,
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
          fontSize: 29,
          fontWeight: 700,
          lineHeight: 1.4,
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

/* ---------------- Main Standalone Video 3 Visual Composition ---------------- */
export const IBPSVideo3Visual: React.FC<VideoProps> = ({ durations, voiceReady, subtitles }) => {
  const frame = useCurrentFrame();
  const starts = durations.reduce<number[]>((a, _d, i) => [...a, i === 0 ? 0 : a[i - 1] + durations[i - 1]], []);
  const accent = interpolateColors(frame, starts, SCENES.map((s) => s.accent));

  return (
    <AbsoluteFill style={{ fontFamily: FONT, backgroundColor: C.bg }}>
      <LightBackground accent={accent} />

      {SCENES.map((s, i) => {
        const Comp = SCENE_COMPONENTS[i];
        const spans = lineSpans(i);
        const isFullscreenSpecial = i === 0;
        const moduleTag =
          i < 9
            ? "M3A • EXACT SIMPLIFICATION"
            : i < 16
            ? "M3B • SMART APPROXIMATION"
            : "M3C • MAINS MASTERY";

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

            {i > 0 && i < SCENES.length - 1 && <Sfx name="whoosh" at={0} vol={0.13} dur={55} />}

            {spans.map((sp, k) => {
              const sfxName = s.lines[k]?.sfx;
              return (
                <React.Fragment key={k}>
                  {sfxName && <Sfx name={sfxName} at={Math.max(0, sp.s - 2)} vol={sfxName === "chime" ? 0.15 : 0.11} dur={55} />}
                  {voiceReady && (
                    <Sequence from={sp.s} durationInFrames={Math.max(1, sp.nextS - sp.s)} premountFor={90} style={{ pointerEvents: "none" }}>
                      <Audio src={staticFile(`audio/v3_visual/vo/${s.id}_${String(k).padStart(2, "0")}.mp3`)} volume={1} />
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

export const IBPSVideo3VisualRoot: React.FC = () => {
  return (
    <Composition
      id="CrackIBPSPO-Video3-Visual"
      component={IBPSVideo3Visual}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={DEFAULT_DURATION}
      defaultProps={DEFAULT_PROPS}
    />
  );
};
