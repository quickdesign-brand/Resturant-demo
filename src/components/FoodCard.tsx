import { memo, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import type { FullMenuDish } from "../data/fullMenuData";

export interface FoodCardProps {
  dish: FullMenuDish;
  displayNumber: string;
  onSelect: (dish: FullMenuDish, triggerEl: HTMLButtonElement | null) => void;
  prefersReducedMotion: boolean;
  isLowPerformance: boolean;
}

const BASE_IMAGE_SCALE = 1.04;
const HOVER_IMAGE_SCALE = 1.09;

function FoodCardComponent({
  dish,
  displayNumber,
  onSelect,
  prefersReducedMotion,
  isLowPerformance,
}: FoodCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tiltFrameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const lightOverlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const tiltFrame = tiltFrameRef.current;
    const image = imageRef.current;
    const lightOverlay = lightOverlayRef.current;
    const title = titleRef.current;
    if (!tiltFrame || !image) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!canHover || prefersReducedMotion || isLowPerformance) {
      gsap.set(tiltFrame, { clearProps: "transform" });
      gsap.set(image, { x: 0, y: 0, scale: BASE_IMAGE_SCALE });
      if (lightOverlay) gsap.set(lightOverlay, { opacity: 0 });
      if (title) gsap.set(title, { x: 0 });
      return;
    }

    gsap.set(tiltFrame, {
      transformPerspective: 1100,
      transformStyle: "preserve-3d",
    });
    gsap.set(image, { scale: BASE_IMAGE_SCALE, x: 0, y: 0 });
    if (lightOverlay) gsap.set(lightOverlay, { opacity: 0 });

    const rotXTo = gsap.quickTo(tiltFrame, "rotateX", {
      duration: 0.45,
      ease: "power3.out",
    });
    const rotYTo = gsap.quickTo(tiltFrame, "rotateY", {
      duration: 0.45,
      ease: "power3.out",
    });
    const imgXTo = gsap.quickTo(image, "x", {
      duration: 0.5,
      ease: "power3.out",
    });
    const imgYTo = gsap.quickTo(image, "y", {
      duration: 0.5,
      ease: "power3.out",
    });
    const imgScaleTo = gsap.quickTo(image, "scale", {
      duration: 0.65,
      ease: "power3.out",
    });
    const titleXTo = title
      ? gsap.quickTo(title, "x", { duration: 0.4, ease: "power3.out" })
      : null;

    const lightXTo = lightOverlay
      ? gsap.quickTo(lightOverlay, "x", { duration: 0.4, ease: "power3.out" })
      : null;
    const lightYTo = lightOverlay
      ? gsap.quickTo(lightOverlay, "y", { duration: 0.4, ease: "power3.out" })
      : null;
    const lightOpacityTo = lightOverlay
      ? gsap.quickTo(lightOverlay, "opacity", {
          duration: 0.35,
          ease: "power2.out",
        })
      : null;

    const handlePointerMove = (e: Event) => {
      const pointerEvent = e as PointerEvent;
      if (pointerEvent.pointerType === "touch") return;

      const rect = tiltFrame.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = Math.max(
        -0.5,
        Math.min(0.5, (pointerEvent.clientX - rect.left) / rect.width - 0.5)
      );
      const ny = Math.max(
        -0.5,
        Math.min(0.5, (pointerEvent.clientY - rect.top) / rect.height - 0.5)
      );

      rotXTo(-ny * 6.5);
      rotYTo(nx * 7.5);
      imgXTo(-nx * 14);
      imgYTo(-ny * 10);
      imgScaleTo(HOVER_IMAGE_SCALE);
      titleXTo?.(4);

      if (lightXTo && lightYTo && lightOpacityTo) {
        lightXTo(nx * rect.width * 0.45);
        lightYTo(ny * rect.height * 0.45);
        lightOpacityTo(1);
      }
    };

    const handlePointerLeave = () => {
      rotXTo(0);
      rotYTo(0);
      imgXTo(0);
      imgYTo(0);
      imgScaleTo(BASE_IMAGE_SCALE);
      titleXTo?.(0);
      lightOpacityTo?.(0);
    };

    const target: HTMLElement = buttonRef.current ?? tiltFrame;
    target.addEventListener("pointermove", handlePointerMove);
    target.addEventListener("pointerleave", handlePointerLeave);
    target.addEventListener("pointercancel", handlePointerLeave);

    return () => {
      target.removeEventListener("pointermove", handlePointerMove);
      target.removeEventListener("pointerleave", handlePointerLeave);
      target.removeEventListener("pointercancel", handlePointerLeave);
      gsap.killTweensOf([tiltFrame, image, lightOverlay, title].filter(Boolean));
      gsap.set(tiltFrame, { rotateX: 0, rotateY: 0 });
      gsap.set(image, { x: 0, y: 0, scale: BASE_IMAGE_SCALE });
      if (lightOverlay) gsap.set(lightOverlay, { opacity: 0, x: 0, y: 0 });
      if (title) gsap.set(title, { x: 0 });
    };
  }, [prefersReducedMotion, isLowPerformance]);

  return (
    <article
      ref={cardRef}
      data-fullmenu-card
      className="relative flex flex-col"
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => onSelect(dish, buttonRef.current)}
        aria-label={`Inspect ${dish.name} in ${dish.category}`}
        className="group relative flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
      >
        {/* 3D Perspective Photographic Frame */}
        <div
          ref={tiltFrameRef}
          className="relative aspect-[16/10] w-full overflow-hidden border border-[#D4AF37]/15 bg-[#16120D] transition-colors duration-500 will-change-transform md:group-hover:border-[#D4AF37]/55"
        >
          <img
            ref={imageRef}
            data-fullmenu-parallax-img
            src={dish.image}
            alt={dish.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full scale-[1.04] object-cover object-center will-change-transform"
          />

          {/* Cinematic Bottom Dark Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100D09]/80 via-[#100D09]/10 to-[#100D09]/20"
          />

          {/* Soft Pointer-Following Golden Lighting Sheen */}
          <div
            ref={lightOverlayRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1/2 opacity-0 mix-blend-screen"
            style={{
              background:
                "radial-gradient(circle at center, rgba(245, 215, 142, 0.22) 0%, rgba(212, 175, 55, 0.08) 32%, transparent 62%)",
            }}
          />

          {/* Subtle Golden Inner Border Glow on Hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-[#F5D78E]/0 transition-colors duration-500 md:group-hover:border-[#F5D78E]/25"
          />

          {/* Subtle Corner View Cue */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 inline-flex h-7 w-7 items-center justify-center border border-[#D4AF37]/30 bg-[#100D09]/75 text-[#D4AF37] opacity-0 backdrop-blur-xs transition-all duration-300 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Editorial Typography & Metadata */}
        <div className="mt-3.5 flex flex-1 flex-col gap-2 sm:mt-4">
          <div className="flex items-center gap-2.5 text-[10px] font-medium tracking-[0.22em] uppercase sm:text-[11px]">
            <span className="text-[#D4AF37]">{displayNumber}</span>
            <span
              aria-hidden="true"
              className="h-[1px] flex-1 bg-[#D4AF37]/20 transition-colors duration-500 md:group-hover:bg-[#D4AF37]/50"
            />
            <span className="text-[#B8ADA0]">{dish.category}</span>
            {dish.price && (
              <span className="text-[#F5D78E]/90">{dish.price}</span>
            )}
          </div>

          <div className="overflow-hidden pt-0.5">
            <h3
              ref={titleRef}
              data-card-title
              className="font-display text-[clamp(1.35rem,1.65vw,1.65rem)] font-semibold leading-[1.12] text-[#F5F1E8] transition-colors duration-300 md:group-hover:text-[#F5D78E]"
            >
              {dish.name}
            </h3>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-[#B8ADA0] sm:text-[13px]">
            {dish.description}
          </p>

          {dish.dietary && (
            <div className="mt-auto pt-1.5">
              <span className="inline-flex items-center gap-1.5 border border-[#D4AF37]/20 bg-[#16120D] px-2 py-0.5 text-[10px] font-medium tracking-[0.18em] text-[#B8ADA0] uppercase">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    dish.dietary === "Vegetarian"
                      ? "bg-emerald-400/85"
                      : "bg-amber-500/85"
                  }`}
                />
                {dish.dietary}
              </span>
            </div>
          )}
        </div>
      </button>
    </article>
  );
}

const FoodCard = memo(FoodCardComponent);
export default FoodCard;
