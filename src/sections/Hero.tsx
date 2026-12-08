import { useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useImageSequence } from "../hooks/useImageSequence";
import MagneticButton from "../components/MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BACKGROUND_HEX = "#100d09";
const BACKGROUND_RGB = "16, 13, 9";
const MAX_DPR = 2;

// Normalized horizontal composition of the burger + golden ring + pedestal in the source frames
const BURGER_CENTER_X = 0.675;
const BURGER_SAFE_WIDTH_RATIO = 0.56;
const DESKTOP_MIN_ASPECT = 1.15;

interface DrawRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

function computeDrawRect(
  viewW: number,
  viewH: number,
  imgW: number,
  imgH: number
): DrawRect {
  const viewAspect = viewW / viewH;

  if (viewAspect >= DESKTOP_MIN_ASPECT) {
    // Desktop / laptop: preserve full frame without cropping, with subtle breathing margin
    const containScale = Math.min(viewW / imgW, viewH / imgH) * 0.96;
    const width = imgW * containScale;
    const height = imgH * containScale;

    // Anchor toward the right when extra horizontal space exists so negative space stays on the left
    const x = viewW > width ? viewW - width : (viewW - width) * 0.5;
    const y = (viewH - height) * 0.5;

    return { x, y, width, height };
  }

  // Portrait / mobile: frame the entire burger focal region cleanly without cropping it
  const maxScaleByBurgerWidth =
    (viewW * 0.94) / (imgW * BURGER_SAFE_WIDTH_RATIO);
  const maxScaleByHeight = (viewH * 0.86) / imgH;
  const scale = Math.min(maxScaleByBurgerWidth, maxScaleByHeight);

  const width = imgW * scale;
  const height = imgH * scale;
  const x = viewW * 0.5 - width * BURGER_CENTER_X;
  const y = (viewH - height) * 0.5;

  return { x, y, width, height };
}

function drawEdgeFeathering(
  ctx: CanvasRenderingContext2D,
  viewW: number,
  viewH: number,
  rect: DrawRect
) {
  const featherY = Math.min(80, rect.height * 0.14);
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

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);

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

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const { width: viewW, height: viewH } = viewportRef.current;
      if (viewW <= 0 || viewH <= 0) return;

      lastDrawnImageRef.current = image;

      ctx.fillStyle = BACKGROUND_HEX;
      ctx.fillRect(0, 0, viewW, viewH);

      const rect = computeDrawRect(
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

  const { frameCount, isFirstFrameReady, getFrame, prioritizeFrame } =
    useImageSequence({
      onFrameAvailable: (loadedIndex) => {
        // If the user is currently resting on this frame, upgrade from fallback immediately
        if (loadedIndex === currentFrameRef.current) {
          drawFrame(getFrame(loadedIndex), true);
        }
      },
    });

  // 1. Cinematic Hero Entrance Sequence (runs once when first frame is ready)
  useGSAP(
    () => {
      if (!isFirstFrameReady) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      introTl
        .fromTo(
          "[data-hero-eyebrow]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.3
        )
        .fromTo(
          "[data-hero-line]",
          { yPercent: 115 },
          { yPercent: 0, duration: 1.05, stagger: 0.18, ease: "power4.out" },
          0.6
        )
        .fromTo(
          "[data-hero-desc]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8 },
          1.2
        )
        .fromTo(
          "[data-hero-cta]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
          1.5
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8 },
          2.0
        );

      if (scrollLineRef.current) {
        gsap.fromTo(
          scrollLineRef.current,
          { scaleY: 0.4, transformOrigin: "top center", opacity: 0.4 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 1.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 2.4,
          }
        );
      }
    },
    {
      scope: sectionRef,
      dependencies: [isFirstFrameReady],
    }
  );

  // 2. Canvas Sizing & Pinned 300-Frame Scroll Choreography (registered immediately on mount)
  useGSAP(
    () => {
      const section = sectionRef.current;
      const canvas = canvasRef.current;
      if (!section || !canvas) return;

      const syncCanvasSize = () => {
        const rect = section.getBoundingClientRect();
        const cssWidth = Math.max(1, Math.round(rect.width));
        const cssHeight = Math.max(1, Math.round(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

        viewportRef.current = { width: cssWidth, height: cssHeight };

        const targetWidth = Math.round(cssWidth * dpr);
        const targetHeight = Math.round(cssHeight * dpr);

        if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
          canvas.width = targetWidth;
          canvas.height = targetHeight;
        }

        const ctx = canvas.getContext("2d", { alpha: false });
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
      resizeObserver.observe(section);
      window.addEventListener("resize", handleResize);

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        currentFrameRef.current = 0;
        drawFrame(getFrame(0), true);

        return () => {
          if (resizeRaf) cancelAnimationFrame(resizeRaf);
          resizeObserver.disconnect();
          window.removeEventListener("resize", handleResize);
        };
      }

      // Existing 300-frame Scroll-Controlled Canvas Animation (single pin, highest refreshPriority)
      const playhead = { frame: 0 };

      const heroScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 3.0)}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 10,
        },
      });

      // Play all 300 frames across 0% -> 86% of the pinned scroll distance
      heroScrollTl.to(
        playhead,
        {
          frame: frameCount - 1,
          duration: 0.86,
          ease: "none",
          onUpdate: () => {
            const targetIndex = Math.round(playhead.frame);
            if (targetIndex !== currentFrameRef.current) {
              currentFrameRef.current = targetIndex;
              prioritizeFrame(targetIndex);
            }
            drawFrame(getFrame(targetIndex));
          },
        },
        0
      );

      // Hold the completed frame briefly, then gently dissolve into #100D09 before unpinning
      heroScrollTl.to(
        canvas,
        {
          opacity: 0.15,
          scale: 0.985,
          duration: 0.14,
          ease: "power1.inOut",
        },
        0.86
      );

      // Smoothly fade & lift hero text as scroll animation begins (no conflicting pin)
      if (heroOverlayRef.current) {
        gsap.fromTo(
          heroOverlayRef.current,
          { opacity: 1, y: 0 },
          {
            opacity: 0,
            y: -44,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 0.85)}`,
              scrub: 0.5,
              invalidateOnRefresh: true,
              refreshPriority: 5,
            },
          }
        );
      }

      if (scrollIndicatorRef.current) {
        gsap.fromTo(
          scrollIndicatorRef.current,
          { opacity: 1, y: 0 },
          {
            opacity: 0,
            y: 12,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 0.35)}`,
              scrub: 0.4,
              invalidateOnRefresh: true,
              refreshPriority: 5,
            },
          }
        );
      }

      // Ensure downstream sections (Signature Menu) recalculate after Hero's pin-spacer
      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      return () => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeObserver.disconnect();
        window.removeEventListener("resize", handleResize);
      };
    },
    {
      scope: sectionRef,
      dependencies: [
        frameCount,
        drawFrame,
        getFrame,
        prioritizeFrame,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="ÉMBER Culinary Showcase"
      className="relative h-svh min-h-[580px] w-full overflow-hidden bg-[#100D09]"
    >
      {/* 300-frame Canvas Animation */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
      />

      {/* Readability gradient: top-down on mobile so burger below stays clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-[#100D09]/90 via-[#100D09]/55 to-transparent md:hidden"
      />

      {/* Readability gradient: left negative-space vignette on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-[#100D09]/90 via-[#100D09]/45 to-transparent md:block"
      />

      {/* Top and bottom atmospheric blend into #100D09 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#100D09]/50 via-transparent to-[#100D09]"
      />

      {/* Editorial Hero Content Overlay */}
      <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-start px-6 pt-24 pb-8 sm:px-10 md:justify-center md:pt-12 lg:px-16">
        <div
          ref={heroOverlayRef}
          className="max-w-lg lg:max-w-xl xl:max-w-2xl"
        >
          {/* Eyebrow */}
          <div
            data-hero-eyebrow
            className="mb-4 flex items-center gap-3 md:mb-6"
          >
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-[#D4AF37]"
            />
            <p className="text-[11px] font-semibold tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs">
              BEYOND ORDINARY DINING
            </p>
          </div>

          {/* Masked Editorial Headline */}
          <h1 className="font-display text-[clamp(2.65rem,5.5vw,5.25rem)] font-bold leading-[0.96] tracking-[-0.02em] text-[#F5F1E8]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                The Art of
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block">
                Extraordinary{" "}
                <span className="italic font-semibold text-[#D4AF37]">
                  Taste.
                </span>
              </span>
            </span>
          </h1>

          {/* Description */}
          <p
            data-hero-desc
            className="mt-4 max-w-md text-[clamp(0.9375rem,1.15vw,1.0625rem)] font-normal leading-[1.7] text-[#B8ADA0] md:mt-6"
          >
            Crafted with passion. Served with perfection. Discover a culinary
            experience beyond the ordinary.
          </p>

          {/* CTA Buttons */}
          <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-4 md:mt-9">
            <div data-hero-cta>
              <MagneticButton
                href="#full-menu"
                className="group border border-[#D4AF37] bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#100D09] uppercase hover:bg-[#F5F1E8] hover:border-[#F5F1E8]"
              >
                <span>Explore Menu</span>
                <ArrowRight
                  aria-hidden="true"
                  className="ml-2.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </MagneticButton>
            </div>

            <div data-hero-cta>
              <MagneticButton
                href="#reservation"
                className="group border border-[#D4AF37]/55 bg-[#100D09]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#F5F1E8] uppercase backdrop-blur-xs hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                <span>Book a Table</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-2 h-4 w-4 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-6 flex items-center gap-3.5 sm:bottom-8 sm:left-10 lg:left-16"
        >
          <span className="relative flex h-8 w-[1px] justify-center bg-[#D4AF37]/25">
            <span
              ref={scrollLineRef}
              className="h-full w-full bg-[#D4AF37]"
            />
          </span>
          <span className="text-[10px] font-medium tracking-[0.32em] text-[#B8ADA0] uppercase">
            SCROLL TO EXPERIENCE
          </span>
        </div>
      </div>

      {/* Subtle initial veil until frame 1 is ready */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#100D09] transition-opacity duration-500 ${
          isFirstFrameReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="h-[1px] w-24 overflow-hidden bg-white/10">
          <div className="h-full w-1/2 animate-pulse bg-[#D4AF37]" />
        </div>
      </div>
    </section>
  );
}
