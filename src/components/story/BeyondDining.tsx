import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface BeyondDiningProps {
  prefersReducedMotion: boolean;
  isLowPerformance: boolean;
}

export default function BeyondDining({
  prefersReducedMotion,
  isLowPerformance,
}: BeyondDiningProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskFrameRef = useRef<HTMLDivElement>(null);
  const interiorImgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || prefersReducedMotion) return;

      // 1. Scroll-controlled image-mask expansion
      if (maskFrameRef.current && !isLowPerformance) {
        gsap.fromTo(
          maskFrameRef.current,
          { clipPath: "inset(8% 6% 8% 6%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 88%",
              end: "top 22%",
              scrub: 0.75,
            },
          }
        );
      }

      // 2. Smooth cinematic zoom & subtle vertical parallax
      if (interiorImgRef.current && !isLowPerformance) {
        gsap.fromTo(
          interiorImgRef.current,
          { scale: 1.15, yPercent: -5 },
          {
            scale: 1.02,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.85,
            },
          }
        );
      }

      // 3. Overlay editorial typography reveal
      const textTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 62%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      textTl
        .fromTo(
          "[data-story4-rule]",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.85, ease: "power3.inOut" }
        )
        .fromTo(
          "[data-story4-eyebrow]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.08
        )
        .fromTo(
          "[data-story4-line]",
          { yPercent: 115 },
          { yPercent: 0, duration: 1.0, stagger: 0.16, ease: "power4.out" },
          0.16
        )
        .fromTo(
          "[data-story4-copy]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.44
        );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion, isLowPerformance],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[#100D09] pt-10 sm:pt-16"
    >
      {/* Full-Width Cinematic Stage */}
      <div
        ref={maskFrameRef}
        className="relative min-h-[76svh] w-full overflow-hidden sm:min-h-[84svh] lg:min-h-[92svh]"
      >
        <img
          ref={interiorImgRef}
          src="/assets/images/story-optimized/restaurant-interior.webp"
          alt="Candlelit marble dining tables, emerald velvet seating, and warm amber lighting inside the restaurant"
          loading="lazy"
          decoding="async"
          onLoad={() => ScrollTrigger.refresh()}
          className="absolute inset-0 h-full w-full object-cover object-[58%_55%] will-change-transform"
        />

        {/* Warm golden ambient lighting overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_38%,rgba(212,175,55,0.16),transparent_62%)]"
        />

        {/* Directional dark readability vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#100D09]/88 via-[#100D09]/45 to-transparent"
        />

        {/* Top & Seamless Bottom Dark Transition into Next Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#100D09] via-[#100D09]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#100D09] via-[#100D09]/80 to-transparent sm:h-64"
        />

        {/* Editorial Overlay Content */}
        <div className="relative z-10 mx-auto flex min-h-[76svh] w-full max-w-[1440px] flex-col justify-end px-6 pt-24 pb-20 sm:min-h-[84svh] sm:px-10 sm:pb-24 lg:min-h-[92svh] lg:px-16 lg:pb-28">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3.5 sm:mb-6">
              <span
                data-story4-rule
                aria-hidden="true"
                className="h-[1px] w-10 bg-[#D4AF37]"
              />
              <p
                data-story4-eyebrow
                className="text-[11px] font-semibold tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs"
              >
                04 — BEYOND DINING
              </p>
            </div>

            <h3 className="font-display text-[clamp(2.65rem,5.8vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.02em] text-[#F5F1E8]">
              <span className="block overflow-hidden pb-1">
                <span data-story4-line className="block">
                  More Than a Meal.
                </span>
              </span>
              <span className="block overflow-hidden pb-4 -mb-2">
                <span data-story4-line className="block">
                  An{" "}
                  <span className="italic font-semibold text-[#F5D78E]">
                    Experience.
                  </span>
                </span>
              </span>
            </h3>

            <p
              data-story4-copy
              className="mt-6 max-w-md text-[clamp(0.95rem,1.2vw,1.1rem)] font-normal leading-[1.8] text-[#B8ADA0] sm:mt-7"
            >
              Warm candlelight, unhurried conversation, and an evening shaped
              with quiet intention from the first pour to the final course.
            </p>
          </div>
        </div>
      </div>

      {/* Seamless gold horizon hairline closing the Our Story section */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto h-px w-full max-w-[1440px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent"
      />
    </div>
  );
}
