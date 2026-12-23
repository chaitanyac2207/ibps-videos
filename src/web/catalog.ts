import type React from "react";

export interface SceneItem {
  id: string;
  title: string;
  lines: { sub: string }[];
}

export interface VideoPropsBase extends Record<string, unknown> {
  durations: number[];
  voiceReady: boolean;
  subtitles: boolean;
}

export interface LoadedCourse {
  id: string;
  label: string;
  title: string;
  audioFolder: string;
  component: React.ComponentType<VideoPropsBase>;
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  props: VideoPropsBase;
  scenes: SceneItem[];
}

interface CourseModule {
  SCENES: SceneItem[];
  W: number;
  H: number;
  FPS: number;
  DEFAULT_DURATION: number;
  DEFAULT_PROPS: VideoPropsBase;
  [key: string]: unknown;
}

export interface CourseCatalogEntry {
  id: string;
  shortLabel: string;
  title: string;
  audioFolder: string;
  exportName: string;
  loadModule: () => Promise<CourseModule>;
}

export const COURSE_CATALOG: CourseCatalogEntry[] = [
  {
    id: "CrackIBPSPO-Video1",
    shortLabel: "V1",
    title: "Video 1: IBPS PO Complete Guide & Roadmap",
    audioFolder: "v1",
    exportName: "IBPSVideo1",
    loadModule: () => import("../IBPSVideo1") as unknown as Promise<CourseModule>,
  },
  {
    id: "CrackIBPSPO-Video2",
    shortLabel: "V2",
    title: "Video 2: Calculation Speed (Memory Base, Fast Methods & Traps)",
    audioFolder: "v2",
    exportName: "IBPSVideo2",
    loadModule: () => import("../IBPSVideo2") as unknown as Promise<CourseModule>,
  },
  {
    id: "CrackIBPSPO-Video2-Visual",
    shortLabel: "V2 Visual",
    title: "Video 2 Visual: 62-Min Zero-to-Top Visual & Vedic Maths Masterclass",
    audioFolder: "v2_visual",
    exportName: "IBPSVideo2Visual",
    loadModule: () => import("../IBPSVideo2Visual") as unknown as Promise<CourseModule>,
  },
  {
    id: "CrackIBPSPO-Video3",
    shortLabel: "V3",
    title: "Video 3: Simplification & Approximation",
    audioFolder: "v3",
    exportName: "IBPSVideo3",
    loadModule: () => import("../IBPSVideo3") as unknown as Promise<CourseModule>,
  },
  {
    id: "CrackIBPSPO-Video3-Visual",
    shortLabel: "V3 Visual",
    title: "Video 3 Visual: 61-Min Visual & Vedic Simplification & Approximation Masterclass",
    audioFolder: "v3_visual",
    exportName: "IBPSVideo3Visual",
    loadModule: () => import("../IBPSVideo3Visual") as unknown as Promise<CourseModule>,
  },
];

export async function loadCourse(
  entry: CourseCatalogEntry,
  abortSignal: AbortSignal
): Promise<LoadedCourse> {
  const mod = await entry.loadModule();
  if (abortSignal.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }
  const component = mod[entry.exportName] as React.ComponentType<VideoPropsBase>;

  return {
    id: entry.id,
    label: entry.shortLabel,
    title: entry.title,
    audioFolder: entry.audioFolder,
    component,
    width: mod.W,
    height: mod.H,
    fps: mod.FPS,
    durationInFrames: mod.DEFAULT_DURATION,
    props: mod.DEFAULT_PROPS,
    scenes: mod.SCENES,
  };
}
