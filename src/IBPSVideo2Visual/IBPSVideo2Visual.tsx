import React from "react";
import { AbsoluteFill, Composition, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./script";
import { C, FONT, FPS, H, W } from "./theme";
import { VideoProps, cuesFor, defaultDurations, lineSpans } from "./timing";
import { CL, LightBackground, SceneShell, Sfx } from "./ui";

import { S01_Opening } from "./scenes/S01_Opening";
import { S02_PlaceValueAdd } from "./scenes/S02_PlaceValueAdd";
import { S03_VedicSubtraction } from "./scenes/S03_VedicSubtraction";
import { S04_BODMASVisual } from "./scenes/S04_BODMASVisual";
import { S05_DivisibilityVisual } from "./scenes/S05_DivisibilityVisual";
import { S06_PrimesSieve } from "./scenes/S06_PrimesSieve";
import { S07_VedicFriendlyMult } from "./scenes/S07_VedicFriendlyMult";
import { S08_Vedic11And12 } from "./scenes/S08_Vedic11And12";
import { S09_VedicUrdhva2x2 } from "./scenes/S09_VedicUrdhva2x2";
import { S10_Vedic3x3Base100 } from "./scenes/S10_Vedic3x3Base100";
import { S11_SpecialProducts } from "./scenes/S11_SpecialProducts";
import { S12_FastDivisionCancel } from "./scenes/S12_FastDivisionCancel";
import { S13_TablesAndSquares } from "./scenes/S13_TablesAndSquares";
import { S14_VedicSquares } from "./scenes/S14_VedicSquares";
import { S15_CubesIndicesSurds } from "./scenes/S15_CubesIndicesSurds";
import { S16_VedicSqRootPortal } from "./scenes/S16_VedicSqRootPortal";
import { S17_VedicCubeRoot } from "./scenes/S17_VedicCubeRoot";
import { S18_FractionPercentSlicer } from "./scenes/S18_FractionPercentSlicer";
import { S19_PercentRotation } from "./scenes/S19_PercentRotation";
import { S20_VedicBeejank } from "./scenes/S20_VedicBeejank";
import { S21_ApproximationGauge } from "./scenes/S21_ApproximationGauge";
import { S22_ExamTrapsShield } from "./scenes/S22_ExamTrapsShield";
import { S23_RealExamLab } from "./scenes/S23_RealExamLab";
import { S24_MasteryOutro } from "./scenes/S24_MasteryOutro";

const SCENE_COMPONENTS: React.FC<{ dur: number }>[] = [
  S01_Opening,
  S02_PlaceValueAdd,
  S03_VedicSubtraction,
  S04_BODMASVisual,
  S05_DivisibilityVisual,
  S06_PrimesSieve,
  S07_VedicFriendlyMult,
  S08_Vedic11And12,
  S09_VedicUrdhva2x2,
  S10_Vedic3x3Base100,
  S11_SpecialProducts,
  S12_FastDivisionCancel,
  S13_TablesAndSquares,
  S14_VedicSquares,
  S15_CubesIndicesSurds,
  S16_VedicSqRootPortal,
  S17_VedicCubeRoot,
  S18_FractionPercentSlicer,
  S19_PercentRotation,
  S20_VedicBeejank,
  S21_ApproximationGauge,
  S22_ExamTrapsShield,
  S23_RealExamLab,
  S24_MasteryOutro,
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

/* ---------------- Main Standalone Visual Masterclass Composition ---------------- */
export const IBPSVideo2Visual: React.FC<VideoProps> = ({ durations, voiceReady, subtitles }) => {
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
          i < 6
            ? "M1 • VISUAL FOUNDATIONS"
            : i < 12
            ? "M2 • VEDIC MULTIPLY & DIV"
            : i < 17
            ? "M3 • SQUARES, CUBES & ROOTS"
            : "M4 • FRACTIONS, BEEJANK & LAB";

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
                      <Audio src={staticFile(`audio/v2_visual/vo/${s.id}_${String(k).padStart(2, "0")}.mp3`)} volume={1} />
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

export const IBPSVideo2VisualRoot: React.FC = () => {
  return (
    <Composition
      id="CrackIBPSPO-Video2-Visual"
      component={IBPSVideo2Visual}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={DEFAULT_DURATION}
      defaultProps={DEFAULT_PROPS}
    />
  );
};
