import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { prefetch, staticFile } from "remotion";
import { COURSE_CATALOG, loadCourse, type LoadedCourse } from "./catalog";

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2];

const formatTime = (frames: number, fps: number): string => {
  const totalSec = Math.max(0, Math.floor(frames / fps));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

const getInitialVideoId = (): string => {
  if (typeof window === "undefined") {
    return COURSE_CATALOG[0].id;
  }
  const param = new URLSearchParams(window.location.search).get("v");
  if (param && COURSE_CATALOG.some((c) => c.id === param)) {
    return param;
  }
  return COURSE_CATALOG[0].id;
};

type PrefetchEntry = {
  sceneIdx: number;
  handle: { free: () => void; waitUntilDone: () => Promise<string> };
};

type SeekFeedback = {
  side: "left" | "right";
  seconds: number;
  key: number;
};

type OrientationApi = {
  lock?: (orientation: string) => Promise<void>;
  unlock?: () => void;
};

type FullscreenEl = HTMLDivElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

type FullscreenDoc = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

export const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(getInitialVideoId);
  const [course, setCourse] = useState<LoadedCourse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [subtitles, setSubtitles] = useState<boolean>(true);
  const [currentScene, setCurrentScene] = useState<number>(0);
  const [currentFrame, setCurrentFrame] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [controlsVisible, setControlsVisible] = useState<boolean>(true);
  const [nativeFullscreen, setNativeFullscreen] = useState<boolean>(false);
  const [pseudoFullscreen, setPseudoFullscreen] = useState<boolean>(false);
  const [isPortraitScreen, setIsPortraitScreen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerHeight > window.innerWidth : false
  );
  const [seekFeedback, setSeekFeedback] = useState<SeekFeedback | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const playerRef = useRef<PlayerRef>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefetchMapRef = useRef<Map<string, PrefetchEntry>>(new Map());

  const hideControlsTimerRef = useRef<number | null>(null);
  const singleTapTimerRef = useRef<number | null>(null);
  const seekFeedbackTimerRef = useRef<number | null>(null);
  const lastTapRef = useRef<{ time: number; side: "left" | "right" } | null>(null);
  const lastSeekTimeRef = useRef<number>(0);
  const seekAccRef = useRef<{ side: "left" | "right"; seconds: number }>({ side: "right", seconds: 0 });
  const isScrubbingRef = useRef<boolean>(false);

  const isFullscreen = nativeFullscreen || pseudoFullscreen;
  const shouldRotatePseudo = pseudoFullscreen && isPortraitScreen;

  const selectedIndex = useMemo(
    () => Math.max(0, COURSE_CATALOG.findIndex((c) => c.id === selectedId)),
    [selectedId]
  );
  const selectedEntry = COURSE_CATALOG[selectedIndex];

  const scheduleAutoHide = useCallback(
    (playingNow: boolean) => {
      if (hideControlsTimerRef.current !== null) {
        window.clearTimeout(hideControlsTimerRef.current);
        hideControlsTimerRef.current = null;
      }
      if (playingNow && !isScrubbingRef.current) {
        hideControlsTimerRef.current = window.setTimeout(() => {
          setControlsVisible(false);
        }, 3200);
      }
    },
    []
  );

  // Track viewport orientation for pseudo-fullscreen fallback (e.g. iOS Safari)
  useEffect(() => {
    const onResize = () => {
      setIsPortraitScreen(window.innerHeight > window.innerWidth);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  // Prefetch small shared SFX once so transitions never stall on mobile
  useEffect(() => {
    const sfxHandles = ["whoosh", "pop", "click", "chime", "piano_note", "impact", "rise", "swipe"].map((name) =>
      prefetch(staticFile(`audio/sfx/${name}.wav`), {
        method: "blob-url",
        contentType: "audio/wav",
      })
    );
    return () => {
      sfxHandles.forEach((h) => h.free());
    };
  }, []);

  // Sync URL ?v= without reloading
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("v", selectedId);
    window.history.replaceState(null, "", url.toString());
  }, [selectedId]);

  // Load selected composition lazily
  useEffect(() => {
    const ac = new AbortController();
    setLoading(true);
    setErrorMsg(null);
    setCurrentScene(0);
    setCurrentFrame(0);
    setIsPlaying(false);
    setIsBuffering(false);
    setControlsVisible(true);

    loadCourse(selectedEntry, ac.signal)
      .then((loaded) => {
        if (!ac.signal.aborted) {
          setCourse(loaded);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!ac.signal.aborted) {
          const msg = err instanceof Error ? err.message : "Failed to load video";
          setErrorMsg(msg);
          setLoading(false);
        }
      });

    return () => {
      ac.abort();
    };
  }, [selectedEntry]);

  // Free all voiceover prefetches when switching videos or unmounting
  useEffect(() => {
    const map = prefetchMapRef.current;
    return () => {
      map.forEach((entry) => entry.handle.free());
      map.clear();
    };
  }, [selectedId]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (hideControlsTimerRef.current !== null) window.clearTimeout(hideControlsTimerRef.current);
      if (singleTapTimerRef.current !== null) window.clearTimeout(singleTapTimerRef.current);
      if (seekFeedbackTimerRef.current !== null) window.clearTimeout(seekFeedbackTimerRef.current);
    };
  }, []);

  const sceneStarts = useMemo(() => {
    if (!course) return [];
    const starts: number[] = [];
    let acc = 0;
    for (let i = 0; i < course.props.durations.length; i++) {
      starts.push(acc);
      acc += course.props.durations[i];
    }
    return starts;
  }, [course]);

  // Lookahead prefetch for current + next scene's MP3s (keeps mobile RAM bounded)
  useEffect(() => {
    if (!course || !course.props.voiceReady) return;
    const map = prefetchMapRef.current;
    const minKeep = Math.max(0, currentScene - 1);
    const maxKeep = Math.min(course.scenes.length - 1, currentScene + 1);

    map.forEach((entry, key) => {
      if (entry.sceneIdx < minKeep || entry.sceneIdx > maxKeep) {
        entry.handle.free();
        map.delete(key);
      }
    });

    for (let sIdx = currentScene; sIdx <= maxKeep; sIdx++) {
      const sc = course.scenes[sIdx];
      if (!sc) continue;
      for (let k = 0; k < sc.lines.length; k++) {
        const lineKey = `${course.id}:${sIdx}:${k}`;
        if (!map.has(lineKey)) {
          const idxStr = k < 10 ? `0${k}` : `${k}`;
          const src = staticFile(`audio/${course.audioFolder}/vo/${sc.id}_${idxStr}.mp3`);
          const handle = prefetch(src, {
            method: "blob-url",
            contentType: "audio/mpeg",
          });
          map.set(lineKey, { sceneIdx: sIdx, handle });
        }
      }
    }
  }, [course, currentScene]);

  // Sync Player events -> state
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const updateFrame = (f: number) => {
      if (!isScrubbingRef.current) {
        setCurrentFrame(f);
      }
      if (sceneStarts.length > 0) {
        let idx = 0;
        for (let i = 0; i < sceneStarts.length; i++) {
          if (f >= sceneStarts[i]) idx = i;
          else break;
        }
        setCurrentScene((prev) => (prev === idx ? prev : idx));
      }
    };

    const onFrameUpdate = (e: { detail: { frame: number } }) => updateFrame(e.detail.frame);
    const onSeeked = (e: { detail: { frame: number } }) => updateFrame(e.detail.frame);
    const onPlay = () => {
      setIsPlaying(true);
      scheduleAutoHide(true);
    };
    const onPause = () => {
      setIsPlaying(false);
      setControlsVisible(true);
      scheduleAutoHide(false);
    };
    const onEnded = () => {
      setIsPlaying(false);
      setControlsVisible(true);
      scheduleAutoHide(false);
    };
    const onMuteChange = (e: { detail: { isMuted: boolean } }) => setIsMuted(e.detail.isMuted);
    const onWaiting = () => setIsBuffering(true);
    const onResume = () => setIsBuffering(false);

    player.addEventListener("frameupdate", onFrameUpdate);
    player.addEventListener("seeked", onSeeked);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("ended", onEnded);
    player.addEventListener("mutechange", onMuteChange);
    player.addEventListener("waiting", onWaiting);
    player.addEventListener("resume", onResume);

    return () => {
      player.removeEventListener("frameupdate", onFrameUpdate);
      player.removeEventListener("seeked", onSeeked);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("ended", onEnded);
      player.removeEventListener("mutechange", onMuteChange);
      player.removeEventListener("waiting", onWaiting);
      player.removeEventListener("resume", onResume);
    };
  }, [sceneStarts, course, scheduleAutoHide]);

  // Listen to native fullscreen changes and unlock orientation on exit
  useEffect(() => {
    const doc = document as FullscreenDoc;
    const onFsChange = () => {
      const fsEl = doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
      const active = Boolean(stageRef.current && fsEl === stageRef.current);
      setNativeFullscreen(active);
      if (!active) {
        const orient = (window.screen as unknown as { orientation?: OrientationApi }).orientation;
        try {
          orient?.unlock?.();
        } catch {
          // Ignore browsers that do not support orientation unlock
        }
      }
    };

    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("webkitfullscreenchange", onFsChange);
    };
  }, []);

  // Lock body scroll in pseudo-fullscreen fallback
  useEffect(() => {
    if (!pseudoFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPseudoFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pseudoFullscreen]);

  const inputProps = useMemo(() => {
    if (!course) return null;
    return {
      ...course.props,
      subtitles,
    };
  }, [course, subtitles]);

  const triggerSeekDelta = useCallback(
    (side: "left" | "right") => {
      const player = playerRef.current;
      if (!player || !course) return;
      const deltaFrames = (side === "left" ? -10 : 10) * course.fps;
      const baseFrame = player.getCurrentFrame();
      const target = Math.max(0, Math.min(course.durationInFrames - 1, baseFrame + deltaFrames));
      player.seekTo(target);
      setCurrentFrame(target);

      const now = Date.now();
      if (now - lastSeekTimeRef.current < 850 && seekAccRef.current.side === side) {
        seekAccRef.current = { side, seconds: seekAccRef.current.seconds + 10 };
      } else {
        seekAccRef.current = { side, seconds: 10 };
      }
      lastSeekTimeRef.current = now;
      setSeekFeedback({ side, seconds: seekAccRef.current.seconds, key: now });

      if (seekFeedbackTimerRef.current !== null) {
        window.clearTimeout(seekFeedbackTimerRef.current);
      }
      seekFeedbackTimerRef.current = window.setTimeout(() => {
        setSeekFeedback(null);
      }, 650);
    },
    [course]
  );

  // Single tap toggles controls (NEVER pauses/plays); double tap left/right seeks -10s / +10s
  const handleStagePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (!stageRef.current || !course) return;

      const rect = stageRef.current.getBoundingClientRect();
      const ratio = shouldRotatePseudo
        ? (e.clientY - rect.top) / Math.max(1, rect.height)
        : (e.clientX - rect.left) / Math.max(1, rect.width);
      const side: "left" | "right" = ratio < 0.5 ? "left" : "right";
      const now = Date.now();
      const last = lastTapRef.current;

      if (last && now - last.time < 280 && last.side === side) {
        if (singleTapTimerRef.current !== null) {
          window.clearTimeout(singleTapTimerRef.current);
          singleTapTimerRef.current = null;
        }
        lastTapRef.current = null;
        triggerSeekDelta(side);
        return;
      }

      lastTapRef.current = { time: now, side };
      if (singleTapTimerRef.current !== null) {
        window.clearTimeout(singleTapTimerRef.current);
      }
      singleTapTimerRef.current = window.setTimeout(() => {
        lastTapRef.current = null;
        singleTapTimerRef.current = null;
        setControlsVisible((prev) => {
          const next = !prev;
          scheduleAutoHide(next && isPlaying);
          return next;
        });
      }, 240);
    },
    [course, isPlaying, scheduleAutoHide, shouldRotatePseudo, triggerSeekDelta]
  );

  const handleTogglePlay = useCallback(
    (e: React.SyntheticEvent) => {
      e.stopPropagation();
      const player = playerRef.current;
      if (!player) return;
      player.toggle(e);
      setControlsVisible(true);
      scheduleAutoHide(!player.isPlaying());
    },
    [scheduleAutoHide]
  );

  const handleToggleMute = useCallback(
    (e: React.SyntheticEvent) => {
      e.stopPropagation();
      const player = playerRef.current;
      if (!player) return;
      if (player.isMuted()) {
        player.unmute();
      } else {
        player.mute();
      }
      scheduleAutoHide(isPlaying);
    },
    [isPlaying, scheduleAutoHide]
  );

  const handleCycleSpeed = useCallback(
    (e: React.SyntheticEvent) => {
      e.stopPropagation();
      setPlaybackRate((prev) => {
        const idx = PLAYBACK_RATES.indexOf(prev);
        return PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length];
      });
      scheduleAutoHide(isPlaying);
    },
    [isPlaying, scheduleAutoHide]
  );

  const handleToggleFullscreen = useCallback(
    async (e: React.SyntheticEvent) => {
      e.stopPropagation();
      const stage = stageRef.current as FullscreenEl | null;
      const doc = document as FullscreenDoc;
      const orient = (window.screen as unknown as { orientation?: OrientationApi }).orientation;

      if (pseudoFullscreen) {
        setPseudoFullscreen(false);
        return;
      }

      if (nativeFullscreen) {
        try {
          if (doc.exitFullscreen) {
            await doc.exitFullscreen();
          } else if (doc.webkitExitFullscreen) {
            await doc.webkitExitFullscreen();
          }
        } catch {
          // Ignore exit errors
        }
        try {
          orient?.unlock?.();
        } catch {
          // Ignore unlock errors
        }
        return;
      }

      if (stage) {
        try {
          if (stage.requestFullscreen) {
            await stage.requestFullscreen();
            try {
              await orient?.lock?.("landscape");
            } catch {
              // Some desktop/mobile browsers reject orientation.lock; native fullscreen still works
            }
            scheduleAutoHide(isPlaying);
            return;
          }
          if (stage.webkitRequestFullscreen) {
            await stage.webkitRequestFullscreen();
            try {
              await orient?.lock?.("landscape");
            } catch {
              // Ignore unsupported lock
            }
            scheduleAutoHide(isPlaying);
            return;
          }
        } catch {
          // Fall through to rotated landscape fallback (e.g. iOS Safari)
        }
      }

      setPseudoFullscreen(true);
      scheduleAutoHide(isPlaying);
    },
    [isPlaying, nativeFullscreen, pseudoFullscreen, scheduleAutoHide]
  );

  const handleJumpScene = useCallback(
    (sceneIdx: number, e: React.SyntheticEvent) => {
      const player = playerRef.current;
      const startFrame = sceneStarts[sceneIdx];
      if (!player || startFrame === undefined) return;
      setCurrentScene(sceneIdx);
      setCurrentFrame(startFrame);
      player.seekTo(startFrame);
      player.play(e);
    },
    [sceneStarts]
  );

  const handleCopyShare = useCallback(() => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    if (window.navigator && window.navigator.clipboard) {
      window.navigator.clipboard
        .writeText(url)
        .then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        })
        .catch(() => undefined);
    }
  }, []);

  const renderLoading = useCallback(
    () => (
      <div className="player-loading">
        <div className="spinner" />
        <span>Buffering audio &amp; visuals…</span>
      </div>
    ),
    []
  );

  const goPrev = () => {
    if (selectedIndex > 0) setSelectedId(COURSE_CATALOG[selectedIndex - 1].id);
  };

  const goNext = () => {
    if (selectedIndex < COURSE_CATALOG.length - 1) {
      setSelectedId(COURSE_CATALOG[selectedIndex + 1].id);
    }
  };

  const showOverlay = controlsVisible;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-badge">IBPS</div>
            <div className="brand-text">
              <div className="brand-title">Crack IBPS PO Course</div>
              <div className="brand-sub">{selectedEntry.title}</div>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className={`btn ${subtitles ? "btn-active" : ""}`}
              onClick={() => setSubtitles((v) => !v)}
              aria-pressed={subtitles}
            >
              CC {subtitles ? "On" : "Off"}
            </button>
            <button type="button" className="btn" onClick={handleCopyShare}>
              {copied ? "Copied!" : "Share"}
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
        <section className="course-strip-wrap" aria-label="Course selector">
          <div className="course-select-row">
            <select
              className="course-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              aria-label="Select video lesson"
            >
              {COURSE_CATALOG.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div className="course-pills">
            {COURSE_CATALOG.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`course-pill ${item.id === selectedId ? "course-pill-active" : ""}`}
                onClick={() => setSelectedId(item.id)}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
        </section>

        <section className="player-card">
          <div
            ref={stageRef}
            className={[
              "player-stage",
              nativeFullscreen ? "player-stage-fs" : "",
              pseudoFullscreen ? "player-stage-pseudo-fs" : "",
              shouldRotatePseudo ? "player-stage-rotated" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {loading || !course || !inputProps ? (
              <div className="player-loading">
                {errorMsg ? (
                  <span>{errorMsg}</span>
                ) : (
                  <>
                    <div className="spinner" />
                    <span>Loading {selectedEntry.shortLabel}…</span>
                  </>
                )}
              </div>
            ) : (
              <>
                <Player
                  key={course.id}
                  ref={playerRef}
                  component={course.component}
                  inputProps={inputProps}
                  durationInFrames={course.durationInFrames}
                  compositionWidth={course.width}
                  compositionHeight={course.height}
                  fps={course.fps}
                  playbackRate={playbackRate}
                  preservePitch
                  style={{ width: "100%", height: "100%" }}
                  controls={false}
                  clickToPlay={false}
                  doubleClickToFullscreen={false}
                  allowFullscreen={false}
                  numberOfSharedAudioTags={0}
                  defaultPremountInSeconds={3}
                  audioLatencyHint="playback"
                  bufferStateDelayInMilliseconds={250}
                  renderLoading={renderLoading}
                  acknowledgeRemotionLicense
                />

                {/* Tap-to-show-controls & Double-tap left/right +/-10s layer */}
                <div className="gesture-layer" onPointerUp={handleStagePointerUp} />

                {isBuffering && isPlaying && (
                  <div className="buffering-badge">Buffering…</div>
                )}

                {seekFeedback && (
                  <div
                    key={seekFeedback.key}
                    className={`seek-feedback ${
                      seekFeedback.side === "left" ? "seek-feedback-left" : "seek-feedback-right"
                    }`}
                  >
                    {seekFeedback.side === "left"
                      ? `« ${seekFeedback.seconds}s`
                      : `${seekFeedback.seconds}s »`}
                  </div>
                )}

                {/* Custom mobile-first controls overlay (stays visible in landscape fullscreen) */}
                <div
                  className={`controls-overlay ${showOverlay ? "controls-overlay-visible" : ""}`}
                >
                  <button
                    type="button"
                    className="center-play-btn"
                    onPointerUp={(e) => e.stopPropagation()}
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? "❚❚" : "▶"}
                  </button>

                  <div className="controls-bar" onPointerUp={(e) => e.stopPropagation()}>
                    <input
                      type="range"
                      className="seek-slider"
                      min={0}
                      max={Math.max(1, course.durationInFrames - 1)}
                      value={Math.min(currentFrame, Math.max(1, course.durationInFrames - 1))}
                      aria-label="Seek video timeline"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        isScrubbingRef.current = true;
                        scheduleAutoHide(false);
                      }}
                      onChange={(e) => {
                        e.stopPropagation();
                        const nextFrame = Number(e.target.value);
                        setCurrentFrame(nextFrame);
                        playerRef.current?.seekTo(nextFrame);
                      }}
                      onPointerUp={(e) => {
                        e.stopPropagation();
                        isScrubbingRef.current = false;
                        scheduleAutoHide(isPlaying);
                      }}
                      onPointerCancel={() => {
                        isScrubbingRef.current = false;
                        scheduleAutoHide(isPlaying);
                      }}
                    />

                    <div className="controls-row">
                      <div className="controls-group">
                        <button
                          type="button"
                          className="ctrl-btn"
                          onClick={handleTogglePlay}
                          aria-label={isPlaying ? "Pause" : "Play"}
                        >
                          {isPlaying ? "❚❚" : "▶"}
                        </button>
                        <button
                          type="button"
                          className="ctrl-btn ctrl-btn-seek"
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerSeekDelta("left");
                          }}
                          aria-label="Back 10 seconds"
                        >
                          -10s
                        </button>
                        <button
                          type="button"
                          className="ctrl-btn ctrl-btn-seek"
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerSeekDelta("right");
                          }}
                          aria-label="Forward 10 seconds"
                        >
                          +10s
                        </button>
                        <span className="time-readout">
                          {formatTime(currentFrame, course.fps)} /{" "}
                          {formatTime(course.durationInFrames, course.fps)}
                        </span>
                      </div>

                      <div className="controls-group">
                        <button
                          type="button"
                          className="ctrl-btn"
                          onClick={handleToggleMute}
                          aria-label={isMuted ? "Unmute" : "Mute"}
                        >
                          {isMuted ? "🔇" : "🔊"}
                        </button>
                        <button
                          type="button"
                          className="ctrl-btn"
                          onClick={handleCycleSpeed}
                          aria-label="Playback speed"
                        >
                          {playbackRate}x
                        </button>
                        <button
                          type="button"
                          className={`ctrl-btn ${subtitles ? "ctrl-btn-active" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSubtitles((v) => !v);
                            scheduleAutoHide(isPlaying);
                          }}
                          aria-label="Toggle subtitles"
                        >
                          CC
                        </button>
                        <button
                          type="button"
                          className="ctrl-btn ctrl-btn-fs"
                          onClick={handleToggleFullscreen}
                          aria-label={isFullscreen ? "Exit fullscreen" : "Enter landscape fullscreen"}
                        >
                          {isFullscreen ? "✕" : "⛶"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="video-meta-bar">
            <div>
              <div className="video-meta-title">{selectedEntry.title}</div>
              <div className="video-meta-sub">
                {course
                  ? `${course.scenes.length} scenes • ${formatTime(course.durationInFrames, course.fps)} total • Double-tap left/right ±10s`
                  : "Preparing video…"}
              </div>
            </div>
            <div className="nav-buttons">
              <button type="button" className="btn" onClick={goPrev} disabled={selectedIndex === 0}>
                ← Prev
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={goNext}
                disabled={selectedIndex >= COURSE_CATALOG.length - 1}
              >
                Next →
              </button>
            </div>
          </div>
        </section>

        {course && (
          <section className="chapters-card" aria-label="Scene chapters">
            <div className="chapters-header">
              <div className="chapters-title">Scenes</div>
              <div className="chapters-count">
                Scene {currentScene + 1} / {course.scenes.length}
              </div>
            </div>
            <div className="chapters-grid">
              {course.scenes.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  className={`chapter-item ${idx === currentScene ? "chapter-item-active" : ""}`}
                  onClick={(e) => handleJumpScene(idx, e)}
                >
                  <span className="chapter-num">{idx + 1}</span>
                  <div className="chapter-info">
                    <div className="chapter-name">{sc.title}</div>
                    <div className="chapter-time">
                      {formatTime(sceneStarts[idx] ?? 0, course.fps)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
