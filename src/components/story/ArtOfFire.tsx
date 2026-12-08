import { useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useImageSequence } from "../../hooks/useImageSequence";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BACKGROUND_HEX = "#100d09";
const BACKGROUND_RGB = "16, 13, 9";
const MAX_CHEF_DPR = 1.75;
const DESKTOP_MIN_ASPECT = 1.15;

interface DrawRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

function getChefFrameSrc(index: number): string {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `/assets/frames/chef-optimized/chef-frame-${frameNumber}.webp`;
}

function computeChefDrawRect(
  viewW: number,
  viewH: number,
  imgW: number,
  imgH: number
): DrawRect {
  const viewAspect = viewW / viewH;

  if (viewAspect >= DESKTOP_MIN_ASPECT) {
    // Preserve 16:9 ratio & keep chef's head, pan, and flames uncropped
    const scale = Math.min(viewW / imgW, viewH / imgH) * 0.98;
    const width = imgW * scale;
    const height = imgH * scale;
    const x = viewW > width ? (viewW - width) * 0.68 : (viewW - width) * 0.5;
    const y = (viewH - height) * 0.5;
    return { x, y, width, height };
  }

  // Portrait / mobile: full-width 16:9 cinema band so chef, pan & flames never crop
  const scale = Math.min(viewW / imgW, (viewH * 0.62) / imgH);
  const width = imgW * scale;
  const height = imgH * scale;
  const x = (viewW - width) * 0.5;
  const y = (viewH - height) * 0.54;
  return { x, y, width, height };
}

function drawEdgeFeathering(
  ctx: CanvasRenderingContext2D,
  viewW: number,
  viewH: number,
  rect: DrawRect
) {
  const featherY = Math.min(84, rect.height * 0.16);
  const featherX = Math.min(96, rect.width * 0.12);

  if (rect.y > 0) {
    const topGrad = ctx.createLinearGradient(0, rect.y, 0, rect.y + featherY);
    topGrad.addColorStop(0, `rgba(${BACKGROUND_RGB}, 1)`);
    topGrad.addColorStop(1, `rgba(${BACKGROUND_RGB}, 0)`);
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, rect.y - 1, viewW, featherY + 1);
  }

  const bottomEdge = rect.y + rect.height;
  if (bottomEdge < viewH) {
    const botGrad = ctx.createLinearGradient(
      0,
      bottomEdge - featherY,
      0,
      bottomEdge
    );
    botGrad.addColorStop(0, `rgba(${BACKGROUND_RGB}, 0)`);
    botGrad.addColorStop(1, `rgba(${BACKGROUND_RGB}, 1)`);
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, bottomEdge - featherY, viewW, featherY + 1);
  }

  if (rect.x > 0) {
    const leftGrad = ctx.createLinearGradient(rect.x, 0, rect.x + featherX, 0);
    leftGrad.addColorStop(0, `rgba(${BACKGROUND_RGB}, 1)`);
    leftGrad.addColorStop(1, `rgba(${BACKGROUND_RGB}, 0)`);
    ctx.fillStyle = leftGrad;
    ctx.fillRect(rect.x - 1, 0, featherX + 1, viewH);
  }

  const rightEdge = rect.x + rect.width;
  if (rightEdge < viewW) {
    const rightGrad = ctx.createLinearGradient(
      rightEdge - featherX,
      0,
      rightEdge,
      0
    );
    rightGrad.addColorStop(0, `rgba(${BACKGROUND_RGB}, 0)`);
    rightGrad.addColorStop(1, `rgba(${BACKGROUND_RGB}, 1)`);
    ctx.fillStyle = rightGrad;
    ctx.fillRect(rightEdge - featherX, 0, featherX + 1, viewH);
  }
}

interface ArtOfFireProps {
  shouldLoadSequence: boolean;
  shouldUseStaticFallback: boolean;
}

export default function ArtOfFire({
  shouldLoadSequence,
  shouldUseStaticFallback,
}: ArtOfFireProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fadeVeilRef = useRef<HTMLDivElement>(null);
  const headerGroupRef = useRef<HTMLDivElement>(null);
  const supportGroupRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const frameCounterRef = useRef<HTMLSpanElement>(null);

  const currentFrameRef = useRef(0);
  const lastDrawnImageRef = useRef<HTMLImageElement | null>(null);
  const viewportRef = useRef({ width: 0, height: 0 });

  const drawFrame = useCallback(
    (image: HTMLImageElement | null, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas || !image || !image.naturalWidth || !image.naturalHeight) {
        return;
      }

      if (!force && lastDrawnImageRef.current === image) {
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width: viewW, height: viewH } = viewportRef.current;
      if (viewW <= 0 || viewH <= 0) return;

      lastDrawnImageRef.current = image;

      ctx.fillStyle = BACKGROUND_HEX;
      ctx.fillRect(0, 0, viewW, viewH);

      const rect = computeChefDrawRect(
        viewW,
        viewH,
        image.naturalWidth,
        image.naturalHeight
      );

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(image, rect.x, rect.y, rect.width, rect.height);

      drawEdgeFeathering(ctx, viewW, viewH, rect);
    },
    []
  );

  const { frameCount, getFrame, prioritizeFrame } = useImageSequence({
    frameCount: 300,
    enabled: shouldLoadSequence && !shouldUseStaticFallback,
    getFrameSrc: getChefFrameSrc,
    maxConcurrentLoads: 4,
    maxCachedFrames: 110,
    priorityWindowBack: 8,
    priorityWindowAhead: 28,
    onFrameAvailable: (loadedIndex) => {
      if (
        loadedIndex === currentFrameRef.current ||
        lastDrawnImageRef.current === null
      ) {
        drawFrame(getFrame(currentFrameRef.current), true);
      }
    },
  });

  useGSAP(
    () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!track || !stage || !canvas || shouldUseStaticFallback) return;

      const syncCanvasSize = () => {
        const rect = stage.getBoundingClientRect();
        const cssWidth = Math.max(1, Math.round(rect.width));
        const cssHeight = Math.max(1, Math.round(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, MAX_CHEF_DPR);

        viewportRef.current = { width: cssWidth, height: cssHeight };

        const targetWidth = Math.round(cssWidth * dpr);
        const targetHeight = Math.round(cssHeight * dpr);

        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
          canvas.width = targetWidth;
          canvas.height = targetHeight;
        }

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        drawFrame(getFrame(currentFrameRef.current), true);
      };

      syncCanvasSize();

      let resizeRaf = 0;
      const handleResize = () => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          syncCanvasSize();
          ScrollTrigger.refresh();
        });
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(stage);
      window.addEventListener("resize", handleResize);

      // CSS sticky stage + pure scrub ScrollTrigger (no pin-spacer DOM mutations)
      const playhead = { frame: 0 };

      const fireTl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      // Advance frames 1 -> 300 on scroll down, reverse smoothly on scroll up
      fireTl.to(
        playhead,
        {
          frame: frameCount - 1,
          duration: 0.92,
          ease: "none",
          onUpdate: () => {
            const targetIndex = Math.round(playhead.frame);
            if (targetIndex !== currentFrameRef.current) {
              currentFrameRef.current = targetIndex;
              prioritizeFrame(targetIndex);
              if (frameCounterRef.current) {
                frameCounterRef.current.textContent = String(
                  targetIndex + 1
                ).padStart(3, "0");
              }
            }
            drawFrame(getFrame(targetIndex));
          },
        },
        0
      );

      if (progressBarRef.current) {
        fireTl.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.92, ease: "none" },
          0
        );
      }

      if (headerGroupRef.current) {
        fireTl
          .fromTo(
            headerGroupRef.current,
            { opacity: 0.75, y: 14 },
            { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" },
            0
          )
          .to(
            headerGroupRef.current,
            { opacity: 0, y: -16, duration: 0.12, ease: "power2.in" },
            0.86
          );
      }

      if (supportGroupRef.current) {
        fireTl
          .fromTo(
            supportGroupRef.current,
            { opacity: 0.45, y: 12 },
            { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" },
            0.08
          )
          .to(
            supportGroupRef.current,
            { opacity: 0, y: -12, duration: 0.12, ease: "power2.in" },
            0.86
          );
      }

      if (fadeVeilRef.current) {
        fireTl.fromTo(
          fadeVeilRef.current,
          { opacity: 0 },
          { opacity: 0.72, duration: 0.1, ease: "power1.inOut" },
          0.9
        );
      }

      return () => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeObserver.disconnect();
        window.removeEventListener("resize", handleResize);
      };
    },
    {
      scope: trackRef,
      dependencies: [
        frameCount,
        shouldUseStaticFallback,
        drawFrame,
        getFrame,
        prioritizeFrame,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={trackRef}
      className={
        shouldUseStaticFallback
          ? "relative w-full bg-[#100D09]"
          : "relative h-[260svh] w-full bg-[#100D09]"
      }
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-svh min-h-[580px] w-full overflow-hidden bg-[#100D09]"
      >
        {/* Static high-res poster underneath canvas until frame 1 draws (and fallback for low-perf / reduced-motion) */}
        <div
          aria-hidden={!shouldUseStaticFallback}
          className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center"
        >
          <div className="relative aspect-video w-full max-w-[1440px] overflow-hidden">
            <img
              src="/assets/images/story-optimized/chef-cooking.webp"
              alt="Chef flambéing ingredients in an open flame inside the kitchen"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#100D09] via-transparent to-[#100D09]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#100D09]/80 via-transparent to-[#100D09]/55"
            />
          </div>
        </div>

        {/* 300-Frame Canvas Sequence (transparent until first frame paints, always mounted) */}
        {!shouldUseStaticFallback && (
          <canvas
            ref={canvasRef}
            aria-label="Cinematic cooking flame sequence"
            className="absolute inset-0 z-[2] block h-full w-full"
          />
        )}

        {/* Restrained edge gradients so pan & flames remain vivid and unobstructed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[3] hidden w-[34%] bg-gradient-to-r from-[#100D09]/78 via-[#100D09]/25 to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-[26%] bg-gradient-to-b from-[#100D09]/80 via-[#100D09]/28 to-transparent lg:h-[16%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[26%] bg-gradient-to-t from-[#100D09]/90 via-[#100D09]/35 to-transparent lg:h-[18%]"
        />

        {/* End-of-sequence transition veil into Part 3 */}
        <div
          ref={fadeVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] bg-[#100D09] opacity-0"
        />

        {/* Editorial Overlay Typography */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-20 pb-10 sm:px-10 sm:pt-24 sm:pb-12 lg:px-16 lg:py-24">
          <div ref={headerGroupRef} className="max-w-md lg:max-w-lg">
            <div className="mb-3 flex items-center gap-3 sm:mb-4">
              <span aria-hidden="true" className="h-[1px] w-8 bg-[#D4AF37]" />
              <p className="text-[11px] font-semibold tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs">
                02 — OPEN FLAME
              </p>
            </div>

            <h3 className="font-display text-[clamp(2.5rem,5.4vw,4.85rem)] font-bold leading-[0.98] tracking-[-0.02em] text-[#F5F1E8] drop-shadow-[0_4px_24px_rgba(16,13,9,0.85)]">
              The Art of{" "}
              <span className="italic font-semibold text-[#F5D78E]">Fire.</span>
            </h3>
          </div>

          <div ref={supportGroupRef} className="max-w-sm">
            <p className="text-[clamp(0.95rem,1.2vw,1.1rem)] font-normal leading-[1.75] text-[#F5F1E8]/85 drop-shadow-[0_2px_16px_rgba(16,13,9,0.9)]">
              Where precision meets passion.
            </p>

            {/* Subtle scroll-progress gold hairline */}
            {!shouldUseStaticFallback && (
              <div className="mt-4 flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="relative h-[1px] w-32 bg-[#F5F1E8]/20 sm:w-44"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left scale-x-0 bg-[#D4AF37]"
                  />
                </div>
                <span className="text-[10px] font-medium tracking-[0.26em] text-[#D4AF37] uppercase">
                  <span ref={frameCounterRef}>001</span> / 300
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
