import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import type { FullMenuDish } from "../data/fullMenuData";

export interface DishDetailsProps {
  dish: FullMenuDish | null;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
  prefersReducedMotion: boolean;
}

export default function DishDetails({
  dish,
  onClose,
  returnFocusTo,
  prefersReducedMotion,
}: DishDetailsProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isClosingRef = useRef(false);

  const restoreFocus = useCallback(() => {
    if (returnFocusTo && typeof returnFocusTo.focus === "function") {
      requestAnimationFrame(() => returnFocusTo.focus());
    }
  }, [returnFocusTo]);

  const handleAnimatedClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const overlay = overlayRef.current;
    const dialog = dialogRef.current;

    if (prefersReducedMotion || !overlay || !dialog) {
      onClose();
      restoreFocus();
      return;
    }

    gsap.killTweensOf([overlay, dialog]);

    const exitTl = gsap.timeline({
      onComplete: () => {
        onClose();
        restoreFocus();
      },
    });

    exitTl
      .to(dialog, {
        opacity: 0,
        scale: 0.95,
        y: 16,
        duration: 0.22,
        ease: "power2.in",
      })
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        },
        0.04
      );
  }, [onClose, prefersReducedMotion, restoreFocus]);

  // Lenis-compatible scroll lock, initial focus, Escape key, and Tab focus trapping
  useEffect(() => {
    if (!dish) return;
    isClosingRef.current = false;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("ember:scroll-lock", { detail: { locked: true } })
    );

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleAnimatedClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.dispatchEvent(
        new CustomEvent("ember:scroll-lock", { detail: { locked: false } })
      );
    };
  }, [dish, handleAnimatedClose]);

  // GSAP Entrance Animation
  useEffect(() => {
    if (!dish) return;
    const overlay = overlayRef.current;
    const dialog = dialogRef.current;
    if (!overlay || !dialog) return;

    if (prefersReducedMotion) {
      gsap.set([overlay, dialog], { clearProps: "all", opacity: 1 });
      return;
    }

    gsap.killTweensOf([overlay, dialog]);

    const enterTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    enterTl
      .fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.28 })
      .fromTo(
        dialog,
        { opacity: 0, scale: 0.94, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.42 },
        0.04
      );

    return () => {
      enterTl.kill();
    };
  }, [dish, prefersReducedMotion]);

  if (!dish) return null;

  const handleReservationClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("reservation");
    handleAnimatedClose();
    if (target) {
      e.preventDefault();
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }
  };

  return (
    <div
      ref={overlayRef}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          handleAnimatedClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#100D09]/88 p-4 backdrop-blur-md sm:p-6 md:p-10"
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-modal-title"
        aria-describedby="dish-modal-description"
        className="relative my-auto w-full max-w-4xl border border-[#D4AF37]/30 bg-[#14100B] text-[#F5F1E8] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
      >
        {/* Subtle Inner Architectural Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 border border-[#D4AF37]/10"
        />

        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleAnimatedClose}
          aria-label="Close dish details"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D4AF37]/35 bg-[#100D09]/85 text-[#F5F1E8] transition-colors duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#100D09] focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-2 sm:top-6 sm:right-6"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>

        <div className="relative z-10 grid grid-cols-1 items-center gap-6 p-6 sm:p-8 md:grid-cols-12 md:gap-10 md:p-10">
          {/* Framed Culinary Photograph (sized cleanly to preserve crisp resolution) */}
          <div className="md:col-span-6">
            <div className="relative mx-auto flex aspect-[16/10] w-full max-w-[440px] items-center justify-center overflow-hidden border border-[#D4AF37]/25 bg-[#100D09]">
              <img
                src={dish.image}
                alt={dish.alt}
                className="h-full w-full scale-[1.04] object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100D09]/60 via-transparent to-[#100D09]/15"
              />
            </div>
            <p className="mt-3 text-center text-[10px] tracking-[0.24em] text-[#B8ADA0]/75 uppercase md:text-left">
              {dish.isDemoContent
                ? "Curated Demo Showcase · Visual Presentation"
                : "Culinary Presentation"}
            </p>
          </div>

          {/* Editorial Dish Details */}
          <div className="flex flex-col md:col-span-6">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-[#D4AF37] uppercase">
              <span>{dish.number}</span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[#D4AF37]/50" />
              <span>{dish.category}</span>
            </div>

            <h3
              id="dish-modal-title"
              className="font-display mt-3 text-[clamp(2rem,3.6vw,2.85rem)] font-bold leading-[1.05] text-[#F5F1E8]"
            >
              {dish.name}
            </h3>

            <p
              id="dish-modal-description"
              className="mt-4 text-sm leading-[1.8] text-[#B8ADA0] sm:text-[15px]"
            >
              {dish.description}
            </p>

            {/* Price & Verified Dietary Row */}
            <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-[#D4AF37]/15 py-4">
              {dish.price && (
                <div>
                  <span className="block text-[10px] tracking-[0.22em] text-[#B8ADA0] uppercase">
                    Sample Menu Price
                  </span>
                  <span className="font-display text-xl font-semibold tracking-wide text-[#F5D78E]">
                    {dish.price}
                  </span>
                </div>
              )}

              {dish.dietary && (
                <div className="ml-auto">
                  <span className="inline-flex items-center gap-2 border border-[#D4AF37]/25 bg-[#100D09] px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-[#F5F1E8] uppercase">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        dish.dietary === "Vegetarian"
                          ? "bg-emerald-400"
                          : "bg-amber-500"
                      }`}
                    />
                    {dish.dietary}
                  </span>
                </div>
              )}
            </div>

            {dish.isDemoContent && (
              <p className="mt-3 flex items-center gap-2 text-[11px] leading-relaxed text-[#B8ADA0]/80">
                <Sparkles
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]/75"
                />
                <span>
                  Demo dish title and pricing shown for editorial preview. Allergen
                  and ingredient details are confirmed at table service.
                </span>
              </p>
            )}

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#reservation"
                onClick={handleReservationClick}
                className="group inline-flex items-center justify-center gap-2.5 border border-[#D4AF37] bg-[#D4AF37] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#100D09] uppercase transition-colors duration-300 hover:border-[#F5F1E8] hover:bg-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
              >
                <span>Reserve a Table</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <button
                type="button"
                onClick={handleAnimatedClose}
                className="cursor-pointer border border-[#D4AF37]/35 px-5 py-3 text-xs font-semibold tracking-[0.2em] text-[#F5F1E8] uppercase transition-colors duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
              >
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
