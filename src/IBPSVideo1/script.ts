import rawScenes from "./script.json";
import type { SfxName } from "./ui";

export type ScriptLine = {
  cue: string;
  pause: number;
  sfx?: SfxName;
  sub: string;
  tts: string;
};

export type SceneMeta = {
  id: string;
  title: string;
  category: string;
  accent: string;
  lead: number;
  tail: number;
  lines: ScriptLine[];
};

export const SCENES: SceneMeta[] = rawScenes as SceneMeta[];
