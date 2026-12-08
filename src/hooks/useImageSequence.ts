import { useCallback, useEffect, useRef, useState } from "react";

const FRAME_COUNT = 300;
const DEFAULT_MAX_CONCURRENT_LOADS = 6;
const DEFAULT_PRIORITY_WINDOW_BACK = 6;
const DEFAULT_PRIORITY_WINDOW_AHEAD = 24;
const ANCHOR_KEYFRAME_INTERVAL = 20;

type FrameStatus = "idle" | "loading" | "loaded" | "error";

export interface UseImageSequenceOptions {
  frameCount?: number;
  onFrameAvailable?: (index: number) => void;
  getFrameSrc?: (index: number) => string;
  enabled?: boolean;
  maxConcurrentLoads?: number;
  maxCachedFrames?: number;
  priorityWindowBack?: number;
  priorityWindowAhead?: number;
}

export interface UseImageSequenceResult {
  frameCount: number;
  isFirstFrameReady: boolean;
  hasAnyFrameReady: boolean;
  getFrame: (index: number) => HTMLImageElement | null;
  prioritizeFrame: (index: number) => void;
}

function getDefaultBurgerFrameSrc(index: number): string {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `/assets/frames/ezgif-frame-${frameNumber}.jpg`;
}

export function useImageSequence(
  options: UseImageSequenceOptions = {}
): UseImageSequenceResult {
  const frameCount = options.frameCount ?? FRAME_COUNT;
  const enabled = options.enabled ?? true;
  const maxConcurrentLoads =
    options.maxConcurrentLoads ?? DEFAULT_MAX_CONCURRENT_LOADS;
  const maxCachedFrames = options.maxCachedFrames ?? Number.POSITIVE_INFINITY;
  const priorityWindowBack =
    options.priorityWindowBack ?? DEFAULT_PRIORITY_WINDOW_BACK;
  const priorityWindowAhead =
    options.priorityWindowAhead ?? DEFAULT_PRIORITY_WINDOW_AHEAD;

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const statusRef = useRef<FrameStatus[]>([]);
  const lastUsedTickRef = useRef<number[]>([]);
  const tickCounterRef = useRef(0);
  const centerIndexRef = useRef(0);
  const queueRef = useRef<number[]>([]);
  const activeCountRef = useRef(0);
  const disposedRef = useRef(false);
  const hasSeededRef = useRef(false);

  const enabledRef = useRef(enabled);
  const maxConcurrentRef = useRef(maxConcurrentLoads);
  const maxCachedRef = useRef(maxCachedFrames);
  const windowBackRef = useRef(priorityWindowBack);
  const windowAheadRef = useRef(priorityWindowAhead);
  const onFrameAvailableRef = useRef(options.onFrameAvailable);
  const getFrameSrcRef = useRef(options.getFrameSrc ?? getDefaultBurgerFrameSrc);

  useEffect(() => {
    enabledRef.current = enabled;
    maxConcurrentRef.current = maxConcurrentLoads;
    maxCachedRef.current = maxCachedFrames;
    windowBackRef.current = priorityWindowBack;
    windowAheadRef.current = priorityWindowAhead;
    onFrameAvailableRef.current = options.onFrameAvailable;
    getFrameSrcRef.current = options.getFrameSrc ?? getDefaultBurgerFrameSrc;
  }, [
    enabled,
    maxConcurrentLoads,
    maxCachedFrames,
    priorityWindowBack,
    priorityWindowAhead,
    options.onFrameAvailable,
    options.getFrameSrc,
  ]);

  const [readyFrameCount, setReadyFrameCount] = useState<number | null>(null);
  const [anyReadyFrameCount, setAnyReadyFrameCount] = useState<number | null>(
    null
  );
  const isFirstFrameReady = readyFrameCount === frameCount;
  const hasAnyFrameReady = anyReadyFrameCount === frameCount;

  const evictDistantFramesIfNeeded = useCallback(() => {
    const limit = maxCachedRef.current;
    if (!Number.isFinite(limit)) return;

    let loadedCount = 0;
    for (let i = 0; i < statusRef.current.length; i += 1) {
      if (statusRef.current[i] === "loaded") {
        loadedCount += 1;
      }
    }

    if (loadedCount <= limit) return;

    const center = centerIndexRef.current;
    const protectStart = Math.max(0, center - windowBackRef.current);
    const protectEnd = Math.min(frameCount - 1, center + windowAheadRef.current);

    // Collect non-anchor, out-of-window loaded frames sorted oldest-used first
    const candidates: number[] = [];
    for (let i = 0; i < frameCount; i += 1) {
      if (statusRef.current[i] !== "loaded") continue;
      if (i === 0 || i % ANCHOR_KEYFRAME_INTERVAL === 0) continue;
      if (i >= protectStart && i <= protectEnd) continue;
      candidates.push(i);
    }

    candidates.sort(
      (a, b) => (lastUsedTickRef.current[a] ?? 0) - (lastUsedTickRef.current[b] ?? 0)
    );

    let toEvict = loadedCount - limit;
    for (let i = 0; i < candidates.length && toEvict > 0; i += 1) {
      const idx = candidates[i];
      const img = imagesRef.current[idx];
      if (img) {
        img.onload = null;
        img.onerror = null;
      }
      imagesRef.current[idx] = null;
      statusRef.current[idx] = "idle";
      toEvict -= 1;
    }
  }, [frameCount]);

  const pumpQueueRef = useRef<() => void>(() => {});

  const pumpQueue = useCallback(() => {
    if (disposedRef.current || !enabledRef.current) return;

    while (
      activeCountRef.current < maxConcurrentRef.current &&
      queueRef.current.length > 0
    ) {
      const nextIndex = queueRef.current.shift();
      if (nextIndex === undefined) break;

      if (statusRef.current[nextIndex] !== "idle") {
        continue;
      }

      statusRef.current[nextIndex] = "loading";
      activeCountRef.current += 1;

      const img = new Image();
      img.decoding = "async";
      if (nextIndex === 0) {
        img.fetchPriority = "high";
      }

      const finalize = (status: "loaded" | "error") => {
        if (disposedRef.current) return;
        activeCountRef.current = Math.max(0, activeCountRef.current - 1);
        statusRef.current[nextIndex] = status;

        if (status === "loaded") {
          tickCounterRef.current += 1;
          lastUsedTickRef.current[nextIndex] = tickCounterRef.current;
          imagesRef.current[nextIndex] = img;
          evictDistantFramesIfNeeded();
          setAnyReadyFrameCount(frameCount);
          if (nextIndex === 0) {
            setReadyFrameCount(frameCount);
          }
          onFrameAvailableRef.current?.(nextIndex);
        } else if (nextIndex === 0) {
          // Unblock initial render even if frame 0 fails so nearest fallback can show
          setReadyFrameCount(frameCount);
        }

        pumpQueueRef.current();
      };

      img.onload = () => finalize("loaded");
      img.onerror = () => finalize("error");
      img.src = getFrameSrcRef.current(nextIndex);
    }
  }, [evictDistantFramesIfNeeded, frameCount]);

  useEffect(() => {
    pumpQueueRef.current = pumpQueue;
  }, [pumpQueue]);

  // Reset buffers when frameCount changes
  useEffect(() => {
    disposedRef.current = false;
    hasSeededRef.current = false;
    imagesRef.current = new Array<HTMLImageElement | null>(frameCount).fill(null);
    statusRef.current = new Array<FrameStatus>(frameCount).fill("idle");
    lastUsedTickRef.current = new Array<number>(frameCount).fill(0);
    activeCountRef.current = 0;
    queueRef.current = [];

    return () => {
      disposedRef.current = true;
      queueRef.current = [];
      imagesRef.current.forEach((img) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      });
      imagesRef.current = [];
      statusRef.current = [];
      lastUsedTickRef.current = [];
    };
  }, [frameCount]);

  // Seed queue only once enabled (supports lazy section loading)
  useEffect(() => {
    enabledRef.current = enabled;
    if (!enabled || disposedRef.current) return;

    if (!hasSeededRef.current) {
      hasSeededRef.current = true;
      const seeded = new Set<number>();
      seeded.add(0);

      for (let i = 10; i < frameCount; i += 10) {
        seeded.add(i);
      }
      for (let i = 1; i < frameCount; i += 1) {
        seeded.add(i);
      }

      queueRef.current = Array.from(seeded);
    }

    pumpQueue();
  }, [enabled, frameCount, pumpQueue]);

  const prioritizeFrame = useCallback(
    (centerIndex: number) => {
      if (disposedRef.current) return;

      const clamped = Math.max(0, Math.min(frameCount - 1, Math.round(centerIndex)));
      centerIndexRef.current = clamped;

      const start = Math.max(0, clamped - windowBackRef.current);
      const end = Math.min(frameCount - 1, clamped + windowAheadRef.current);

      const priorityIndices: number[] = [];
      // Exact target first, then radiate outward toward ahead frames
      if (statusRef.current[clamped] === "idle") {
        priorityIndices.push(clamped);
      }
      const maxOffset = Math.max(clamped - start, end - clamped);
      for (let offset = 1; offset <= maxOffset; offset += 1) {
        const ahead = clamped + offset;
        if (ahead <= end && statusRef.current[ahead] === "idle") {
          priorityIndices.push(ahead);
        }
        const behind = clamped - offset;
        if (behind >= start && statusRef.current[behind] === "idle") {
          priorityIndices.push(behind);
        }
      }

      if (priorityIndices.length === 0) return;

      const prioritySet = new Set(priorityIndices);
      const remaining = queueRef.current.filter((idx) => !prioritySet.has(idx));
      queueRef.current = [...priorityIndices, ...remaining];
      pumpQueue();
    },
    [frameCount, pumpQueue]
  );

  const getFrame = useCallback(
    (index: number): HTMLImageElement | null => {
      const clamped = Math.max(0, Math.min(frameCount - 1, Math.round(index)));
      const exact = imagesRef.current[clamped];
      if (exact && exact.naturalWidth > 0) {
        tickCounterRef.current += 1;
        lastUsedTickRef.current[clamped] = tickCounterRef.current;
        return exact;
      }

      // Fallback to nearest loaded frame to prevent blank frames or flicker
      for (let offset = 1; offset < frameCount; offset += 1) {
        const prev = clamped - offset;
        if (prev >= 0) {
          const prevImg = imagesRef.current[prev];
          if (prevImg && prevImg.naturalWidth > 0) return prevImg;
        }
        const next = clamped + offset;
        if (next < frameCount) {
          const nextImg = imagesRef.current[next];
          if (nextImg && nextImg.naturalWidth > 0) return nextImg;
        }
      }

      return null;
    },
    [frameCount]
  );

  return {
    frameCount,
    isFirstFrameReady,
    hasAnyFrameReady,
    getFrame,
    prioritizeFrame,
  };
}
