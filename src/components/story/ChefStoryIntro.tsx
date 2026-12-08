import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ChefStoryIntroProps {
  prefersReducedMotion: boolean;
  isLowPerformance: boolean;
}

export default function ChefStoryIntro({
  prefersReducedMotion,
  isLowPerformance,
}: ChefStoryIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgWordRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitMaskRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || prefersReducedMotion) return;

      // 1. Staggered editorial entrance (eyebrow, gold rules, line-by-line headline, prose)
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      introTl
        .fromTo(
          "[data-story1-rule]",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.85, stagger: 0.12, ease: "power3.inOut" }
        )
        .fromTo(
          "[data-story1-eyebrow]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.1
        )
        .fromTo(
          "[data-story1-line]",
          { yPercent: 115 },
          { yPercent: 0, duration: 1.0, stagger: 0.16, ease: "power4.out" },
          0.18
        )
        .fromTo(
          "[data-story1-copy]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          0.48
        );

      // 2. Masked portrait reveal
      if (portraitMaskRef.current) {
        gsap.fromTo(
          portraitMaskRef.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: portraitMaskRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (isLowPerformance) return;

      // 3. Scrubbed vertical image parallax, gentle scroll scale, and watermark drift
      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { y: 36 },
          {
            y: -36,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          }
        );
      }

      if (portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { scale: 1.09 },
          {
            scale: 1.0,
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

      if (bgWordRef.current) {
        gsap.fromTo(
          bgWordRef.current,
          { xPercent: -4, y: 28 },
          {
            xPercent: 4,
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      }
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
      className="relative overflow-hidden bg-[#100D09] py-24 sm:py-32 lg:py-40"
    >
      {/* Top hairline separator transitioning from Signature Menu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent"
      />

      {/* Subtle oversized architectural background typography */}
      <div
        ref={bgWordRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <span className="font-display block whitespace-nowrap text-[clamp(5.2rem,17vw,16rem)] font-bold tracking-[0.06em] leading-none text-[#F5F1E8]/[0.024] uppercase">
          PHILOSOPHY
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Asymmetric Editorial Typography */}
          <div className="lg:col-span-6 lg:pr-8">
            <div className="mb-6 flex items-center gap-3.5 sm:mb-8">
              <span
                data-story1-rule
                aria-hidden="true"
                className="h-[1px] w-10 bg-[#D4AF37]"
              />
              <p
                data-story1-eyebrow
                className="text-[11px] font-semibold tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs"
              >
                BEHIND EVERY FLAVOUR
              </p>
            </div>

            <h2 className="font-display text-[clamp(2.85rem,6.4vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.02em] text-[#F5F1E8]">
              <span className="block overflow-hidden pb-1.5">
                <span data-story1-line className="block">
                  Every Flavour
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span data-story1-line className="block">
                  Has a{" "}
                  <span className="italic font-semibold text-[#F5D78E]">
                    Story.
                  </span>
                </span>
              </span>
            </h2>

            {/* Gold horizontal divider */}
            <div
              data-story1-rule
              aria-hidden="true"
              className="mt-8 h-[1px] w-24 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/20 sm:mt-10 sm:w-32"
            />

            <p
              data-story1-copy
              className="mt-7 max-w-md text-[clamp(0.95rem,1.2vw,1.1rem)] font-normal leading-[1.8] text-[#B8ADA0] sm:mt-8"
            >
              Great food begins with passion, exceptional ingredients and an
              unwavering dedication to the art of cooking.
            </p>

            {/* Restrained editorial chapter index */}
            <div
              data-story1-copy
              className="mt-10 flex items-center gap-4 text-[10px] font-medium tracking-[0.3em] text-[#B8ADA0]/75 uppercase sm:mt-14"
            >
              <span className="text-[#D4AF37]">01</span>
              <span
                aria-hidden="true"
                className="h-[1px] w-8 bg-[#D4AF37]/35"
              />
              <span>THE CHEF&apos;S PHILOSOPHY</span>
            </div>
          </div>

          {/* Right Column: Asymmetric Portrait Frame with Parallax & Mask Reveal */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div ref={portraitWrapRef} className="relative mx-auto max-w-md lg:max-w-none">
              {/* Architectural offset gold frame accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 bottom-5 left-5 border border-[#D4AF37]/20 sm:-top-4 sm:-right-4 sm:bottom-6 sm:left-6"
              />

              <div
                ref={portraitMaskRef}
                className="relative aspect-[3/4] w-full overflow-hidden border border-[#D4AF37]/25 bg-[#16120D]"
              >
                <img
                  ref={portraitImgRef}
                  src="/assets/images/story-optimized/chef-portrait.webp"
                  alt="Executive chef standing with calm composure in a warm kitchen glow"
                  loading="lazy"
                  decoding="async"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="h-full w-full object-cover object-[50%_14%] will-change-transform"
                />

                {/* Subtle warm obsidian vignette for seamless atmospheric depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100D09]/55 via-transparent to-[#100D09]/15"
                />
              </div>

              {/* Minimal caption line below portrait */}
              <div
                data-story1-copy
                className="mt-4 flex items-center justify-between text-[10px] tracking-[0.26em] text-[#B8ADA0]/80 uppercase"
              >
                <span>DISCIPLINE &amp; DEVOTION</span>
                <span className="text-[#D4AF37]/85">AT THE HEARTH</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
