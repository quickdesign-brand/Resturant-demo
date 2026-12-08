import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CraftedWithPassionProps {
  prefersReducedMotion: boolean;
  isLowPerformance: boolean;
}

export default function CraftedWithPassion({
  prefersReducedMotion,
  isLowPerformance,
}: CraftedWithPassionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ingredientsWrapRef = useRef<HTMLDivElement>(null);
  const ingredientsMaskRef = useRef<HTMLDivElement>(null);
  const ingredientsImgRef = useRef<HTMLImageElement>(null);

  const prepWrapRef = useRef<HTMLDivElement>(null);
  const prepMaskRef = useRef<HTMLDivElement>(null);
  const prepImgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || prefersReducedMotion) return;

      // 1. Typography entrance
      const textTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      textTl
        .fromTo(
          "[data-story3-rule]",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.85, stagger: 0.12, ease: "power3.inOut" }
        )
        .fromTo(
          "[data-story3-eyebrow]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.08
        )
        .fromTo(
          "[data-story3-line]",
          { yPercent: 115 },
          { yPercent: 0, duration: 0.95, stagger: 0.16, ease: "power4.out" },
          0.16
        )
        .fromTo(
          "[data-story3-copy]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          0.42
        );

      // 2. Masked image reveals (distinct directions for layered depth)
      if (ingredientsMaskRef.current) {
        gsap.fromTo(
          ingredientsMaskRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ingredientsMaskRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (prepMaskRef.current) {
        gsap.fromTo(
          prepMaskRef.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: prepMaskRef.current,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      if (isLowPerformance) return;

      // 3. Differential parallax speeds & subtle inner scale using matchMedia
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);
          const backDelta = isDesktop ? 38 : 18;
          const frontDelta = isDesktop ? 88 : 34;

          if (ingredientsWrapRef.current) {
            gsap.fromTo(
              ingredientsWrapRef.current,
              { y: backDelta },
              {
                y: -backDelta,
                ease: "none",
                scrollTrigger: {
                  trigger: container,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }

          if (prepWrapRef.current) {
            gsap.fromTo(
              prepWrapRef.current,
              { y: frontDelta },
              {
                y: -frontDelta,
                ease: "none",
                scrollTrigger: {
                  trigger: container,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.7,
                },
              }
            );
          }

          if (ingredientsImgRef.current) {
            gsap.fromTo(
              ingredientsImgRef.current,
              { scale: 1.1 },
              {
                scale: 1.0,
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

          if (prepImgRef.current) {
            gsap.fromTo(
              prepImgRef.current,
              { scale: 1.12 },
              {
                scale: 1.02,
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
        }
      );

      return () => mm.revert();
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
      className="relative overflow-hidden bg-[#100D09] py-24 sm:py-32 lg:py-44"
    >
      {/* Subtle hairline top divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Asymmetric Header Block */}
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-3.5 sm:mb-6">
            <span
              data-story3-rule
              aria-hidden="true"
              className="h-[1px] w-10 bg-[#D4AF37]"
            />
            <p
              data-story3-eyebrow
              className="text-[11px] font-semibold tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs"
            >
              03 — CRAFT &amp; PROVENANCE
            </p>
          </div>

          <h3 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] font-bold leading-[0.96] tracking-[-0.02em] text-[#F5F1E8]">
            <span className="block overflow-hidden pb-1">
              <span data-story3-line className="block">
                Crafted with Passion.
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-story3-line className="block">
                Perfected with{" "}
                <span className="italic font-semibold text-[#F5D78E]">
                  Care.
                </span>
              </span>
            </span>
          </h3>
        </div>

        {/* Layered Overlapping Editorial Composition */}
        <div className="relative mt-12 sm:mt-16 lg:mt-6">
          {/* Layer 1 (Back, slower parallax): Fresh Ingredients */}
          <div
            ref={ingredientsWrapRef}
            className="relative z-10 ml-auto w-[92%] sm:w-[80%] lg:w-[64%]"
          >
            <div
              ref={ingredientsMaskRef}
              className="relative aspect-[16/10] w-full overflow-hidden border border-[#D4AF37]/20 bg-[#16120D]"
            >
              <img
                ref={ingredientsImgRef}
                src="/assets/images/story-optimized/fresh-ingredients.webp"
                alt="Fresh vine tomatoes, basil, rosemary, garlic, olive oil, and whole spices on dark veined marble"
                loading="lazy"
                decoding="async"
                onLoad={() => ScrollTrigger.refresh()}
                className="h-full w-full object-cover object-center will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100D09]/50 via-transparent to-transparent"
              />
            </div>

            <div
              data-story3-copy
              className="mt-3.5 flex items-center justify-between text-[10px] tracking-[0.26em] text-[#B8ADA0]/75 uppercase"
            >
              <span>PURE BOTANICALS &amp; PRODUCE</span>
              <span className="text-[#D4AF37]/80">FIRST SELECTION</span>
            </div>
          </div>

          {/* Layer 2 (Front overlapping, faster parallax): Food Preparation */}
          <div
            ref={prepWrapRef}
            className="relative z-20 -mt-8 mr-auto w-[86%] sm:-mt-16 sm:w-[64%] lg:-mt-48 lg:w-[46%]"
          >
            <div
              ref={prepMaskRef}
              className="relative aspect-[3/2] w-full overflow-hidden border border-[#D4AF37]/30 bg-[#16120D] shadow-[0_36px_90px_rgba(0,0,0,0.75)]"
            >
              <img
                ref={prepImgRef}
                src="/assets/images/story-optimized/food-preparation.webp"
                alt="Chef carefully finishing a plated dish with tweezers and micro-herbs"
                loading="lazy"
                decoding="async"
                onLoad={() => ScrollTrigger.refresh()}
                className="h-full w-full object-cover object-[50%_26%] will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100D09]/55 via-transparent to-[#100D09]/10"
              />
            </div>

            <div
              data-story3-copy
              className="mt-3.5 flex items-center justify-between text-[10px] tracking-[0.26em] text-[#B8ADA0]/75 uppercase"
            >
              <span>AT THE PASS</span>
              <span className="text-[#D4AF37]/80">DELIBERATE FINISH</span>
            </div>
          </div>

          {/* Lower-Right Asymmetric Editorial Prose */}
          <div
            data-story3-copy
            className="mt-12 max-w-md sm:mt-16 lg:ml-auto lg:-mt-28 lg:w-[42%] lg:pr-6"
          >
            <div
              data-story3-rule
              aria-hidden="true"
              className="mb-6 h-[1px] w-20 bg-[#D4AF37]/60"
            />
            <p className="text-[clamp(0.95rem,1.2vw,1.08rem)] font-normal leading-[1.82] text-[#B8ADA0]">
              Every plate begins long before the flame — in vibrant botanicals,
              sun-ripened produce, and the quiet discipline of finishing each
              element by hand.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
