import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SIGNATURE_MENU_DISHES } from "../data/menuData";
import { initHorizontalMenuAnimations } from "../animations/scrollAnimations";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Menu() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeDishIndex, setActiveDishIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const section = sectionRef.current;
      const trackViewport = trackViewportRef.current;
      const track = trackRef.current;
      if (!section || !trackViewport || !track) return;

      const cleanupAnimations = initHorizontalMenuAnimations({
        section,
        trackViewport,
        track,
        progressBar: progressBarRef.current,
        onActiveDishChange: setActiveDishIndex,
      });

      let refreshRaf = 0;
      const scheduleRefresh = () => {
        if (refreshRaf) cancelAnimationFrame(refreshRaf);
        refreshRaf = requestAnimationFrame(() => {
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });
      };

      const resizeObserver = new ResizeObserver(scheduleRefresh);
      resizeObserver.observe(track);
      resizeObserver.observe(trackViewport);

      return () => {
        if (refreshRaf) cancelAnimationFrame(refreshRaf);
        resizeObserver.disconnect();
        cleanupAnimations();
      };
    },
    {
      scope: sectionRef,
      dependencies: [prefersReducedMotion],
      revertOnUpdate: true,
    }
  );

  const totalDishes = String(SIGNATURE_MENU_DISHES.length).padStart(2, "0");
  const currentDishNumber = String(activeDishIndex + 1).padStart(2, "0");
  const currentDishName =
    SIGNATURE_MENU_DISHES[activeDishIndex]?.name ?? SIGNATURE_MENU_DISHES[0].name;

  return (
    <section
      id="menu"
      ref={sectionRef}
      aria-label="Signature Menu"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-[#100D09] pt-20 pb-8 text-[#F5F1E8] sm:pt-24 sm:pb-10 lg:h-svh"
    >
      {/* Subtle top hairline transition from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent"
      />

      {/* Stationary Section Header */}
      <header className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-6 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-16">
        <div>
          <div
            data-menu-eyebrow
            className="mb-2.5 flex items-center gap-3 sm:mb-3"
          >
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#D4AF37]" />
            <p className="text-[11px] font-semibold tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs">
              THE ART OF FLAVOUR
            </p>
          </div>

          <h2 className="font-display overflow-hidden text-[clamp(2.15rem,4.2vw,3.85rem)] font-bold leading-[1.02] tracking-[-0.015em] text-[#F5F1E8]">
            <span data-menu-heading className="block">
              Our Signature Creations.
            </span>
          </h2>
        </div>

        <div
          data-menu-subtitle
          className="flex flex-col items-start gap-1.5 md:items-end md:text-right"
        >
          <p className="max-w-xs text-sm leading-relaxed text-[#B8ADA0]">
            Exceptional ingredients. Unforgettable flavours.
          </p>
          <span className="text-[10px] font-medium tracking-[0.26em] text-[#D4AF37]/75 uppercase">
            Curated Demo Selection
          </span>
        </div>
      </header>

      {/* Horizontal Showcase Viewport */}
      <div
        ref={trackViewportRef}
        className={`relative my-auto w-full py-4 md:py-6 ${
          prefersReducedMotion
            ? "overflow-x-auto snap-x snap-mandatory"
            : "overflow-hidden"
        }`}
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-7 pl-6 pr-[10vw] sm:gap-10 sm:pl-10 md:gap-14 lg:gap-16 lg:pl-16 xl:gap-20"
        >
          {SIGNATURE_MENU_DISHES.map((dish) => (
            <article
              key={dish.id}
              data-dish-card
              className={`group relative flex w-[78vw] shrink-0 flex-col justify-between sm:w-[54vw] md:w-[40vw] lg:w-[33vw] xl:w-[29vw] ${
                prefersReducedMotion ? "snap-center" : ""
              }`}
            >
              {/* Oversized Background Dish Number */}
              <span
                aria-hidden="true"
                className="font-display pointer-events-none absolute -top-7 right-1 z-0 text-[clamp(4rem,6.5vw,6.25rem)] font-bold leading-none text-[#F5F1E8]/[0.05] select-none sm:-top-9"
              >
                {dish.number}
              </span>

              {/* Immersive Food Photography Frame */}
              <div
                data-dish-frame
                className="relative z-10 aspect-[16/10] w-full overflow-hidden border border-[#D4AF37]/15 bg-[#16120D] transition-colors duration-500 md:group-hover:border-[#D4AF37]/50"
              >
                <img
                  data-dish-image
                  src={dish.image}
                  alt={dish.alt}
                  loading="eager"
                  decoding="async"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="h-full w-[114%] max-w-none -ml-[7%] object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100D09]/60 via-transparent to-transparent"
                />
              </div>

              {/* Editorial Dish Details */}
              <div className="relative z-10 mt-4 flex flex-col gap-2 sm:mt-5">
                <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] uppercase">
                  <span className="text-[#D4AF37]">{dish.number}</span>
                  <span
                    aria-hidden="true"
                    className="h-[1px] flex-1 bg-[#D4AF37]/20 transition-colors duration-500 md:group-hover:bg-[#D4AF37]/45"
                  />
                  <span className="text-[#B8ADA0]">{dish.category}</span>
                  <span className="text-[#D4AF37]/85">{dish.demoPrice}</span>
                </div>

                <div className="overflow-hidden pt-0.5">
                  <h3
                    data-dish-reveal
                    className="font-display text-[clamp(1.55rem,2.35vw,2.25rem)] font-semibold leading-[1.08] text-[#F5F1E8] transition-transform duration-500 ease-out md:group-hover:translate-x-1.5"
                  >
                    {dish.name}
                  </h3>
                </div>

                <div className="overflow-hidden">
                  <p
                    data-dish-reveal
                    className="line-clamp-2 text-xs leading-relaxed text-[#B8ADA0] sm:text-sm"
                  >
                    {dish.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Progress & Dish Counter Bar */}
      <footer className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-16">
        <div className="flex items-baseline gap-2.5">
          <span className="font-display text-2xl font-semibold tracking-wider text-[#F5F1E8] sm:text-3xl">
            {currentDishNumber}
          </span>
          <span className="text-xs tracking-[0.2em] text-[#B8ADA0]">
            / {totalDishes}
          </span>
          <span className="ml-3 hidden text-xs tracking-[0.2em] text-[#D4AF37]/85 uppercase md:inline">
            {currentDishName}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="relative h-[1px] flex-1 max-w-sm bg-[#F5F1E8]/12 sm:max-w-md"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-[#D4AF37]"
          />
        </div>
      </footer>
    </section>
  );
}
