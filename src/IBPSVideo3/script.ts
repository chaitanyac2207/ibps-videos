import rawScript from "./script.json";
import type { SfxName } from "./ui";

export type ScriptLine = {
  sub: string;
  tts: string;
  cue: string;
  pause: number;
  sfx?: SfxName;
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

export const SCENES: SceneMeta[] = rawScript as SceneMeta[];
