import React from "react";
import { AbsoluteFill, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { VideoProps, cuesFor, defaultDurations, lineSpans } from "./timing";
import { CL, LightBackground, SceneShell, Sfx } from "./ui";

import { S01_Opening } from "./scenes/S01_Opening";
import { S02_BODMAS } from "./scenes/S02_BODMAS";
import { S03_DivisibilityPrimes } from "./scenes/S03_DivisibilityPrimes";
import { S04_TablesAndSquares } from "./scenes/S04_TablesAndSquares";
import { S05_CubesAndRoots } from "./scenes/S05_CubesAndRoots";
import { S06_FractionPercent } from "./scenes/S06_FractionPercent";
import { S07_ExamLink2A } from "./scenes/S07_ExamLink2A";
import { S08_MemorySystem } from "./scenes/S08_MemorySystem";
import { S09_FastMethodsIntro } from "./scenes/S09_FastMethodsIntro";
import { S10_AddAndSubtract } from "./scenes/S10_AddAndSubtract";
import { S11_MultiplyFriendly } from "./scenes/S11_MultiplyFriendly";
import { S12_Multiply11 } from "./scenes/S12_Multiply11";
import { S13_DivideAndPercent } from "./scenes/S13_DivideAndPercent";
import { S14_ExamLink2B } from "./scenes/S14_ExamLink2B";
import { S15_Transition2C } from "./scenes/S15_Transition2C";
import { S16_FastSquares } from "./scenes/S16_FastSquares";
import { S17_SpecialProducts } from "./scenes/S17_SpecialProducts";
import { S18_EstimationChecking } from "./scenes/S18_EstimationChecking";
import { S19_TrapsPart1 } from "./scenes/S19_TrapsPart1";
import { S20_TrapsPart2 } from "./scenes/S20_TrapsPart2";
import { S21_ExamStrategyAndGates } from "./scenes/S21_ExamStrategyAndGates";
import { S22_RoadmapAndOutro } from "./scenes/S22_RoadmapAndOutro";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [
  S01_Opening,
  S02_BODMAS,
  S03_DivisibilityPrimes,
  S04_TablesAndSquares,
  S05_CubesAndRoots,
  S06_FractionPercent,
  S07_ExamLink2A,
  S08_MemorySystem,
  S09_FastMethodsIntro,
  S10_AddAndSubtract,
  S11_MultiplyFriendly,
  S12_Multiply11,
  S13_DivideAndPercent,
  S14_ExamLink2B,
  S15_Transition2C,
  S16_FastSquares,
  S17_SpecialProducts,
  S18_EstimationChecking,
  S19_TrapsPart1,
  S20_TrapsPart2,
  S21_ExamStrategyAndGates,
  S22_RoadmapAndOutro,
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

/* ---------------- Main Video 2 Composition (NO BGM, SFX ONLY) ---------------- */
export const IBPSVideo2: React.FC<VideoProps> = ({ durations, voiceReady, subtitles }) => {
  const frame = useCurrentFrame();
  const starts = durations.reduce<number[]>((a, _d, i) => [...a, i === 0 ? 0 : a[i - 1] + durations[i - 1]], []);
  const accent = interpolateColors(frame, starts, SCENES.map((s) => s.accent));

  return (
    <AbsoluteFill style={{ fontFamily: FONT, backgroundColor: C.bg }}>
      <LightBackground accent={accent} />

      {/* BGM Intentionally Removed — Crisp SFX Cues Only */}
      {SCENES.map((s, i) => {
        const Comp = SCENE_COMPONENTS[i];
        const spans = lineSpans(i);
        const isFullscreenSpecial = i === 0 || i === SCENES.length - 1;
        const moduleTag =
          i < 8 ? "2A • MEMORY BASE" : i < 15 ? "2B • FAST METHODS" : "2C • SQUARES & TRAPS";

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
                      <Audio src={staticFile(`audio/v2/vo/${s.id}_${String(k).padStart(2, "0")}.mp3`)} volume={1} />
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

export const IBPSVideo2Root: React.FC = () => {
  return (
    <Composition
      id="CrackIBPSPO-Video2"
      component={IBPSVideo2}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={DEFAULT_DURATION}
      defaultProps={DEFAULT_PROPS}
    />
  );
};
