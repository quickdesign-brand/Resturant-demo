import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(useGSAP);

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Track scroll state for frosted-glass transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    if (!isMobileOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileOpen]);

  // 0–0.6s staggered navbar entrance
  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.45 }
      ).fromTo(
        "[data-nav-stagger]",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.05 },
        0.15
      );
    },
    { scope: headerRef }
  );

  // Mobile overlay entrance animation
  useGSAP(
    () => {
      if (!isMobileOpen || !mobileOverlayRef.current) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        mobileOverlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      ).fromTo(
        "[data-mobile-link]",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.06 },
        0.1
      );
    },
    { scope: mobileOverlayRef, dependencies: [isMobileOpen] }
  );

  const closeMobileMenu = () => setIsMobileOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "border-b border-[#D4AF37]/15 bg-[#100D09]/80 py-3.5 backdrop-blur-md"
            : "border-b border-transparent bg-transparent py-5 md:py-6"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16"
        >
          {/* Bespoke Wordmark */}
          <a
            href="#home"
            data-nav-stagger
            className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
            aria-label="ÉMBER Home"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 border border-[#D4AF37] transition-transform duration-500 group-hover:rotate-[135deg]"
            />
            <span className="font-display text-2xl font-bold tracking-[0.22em] text-[#F5F1E8] sm:text-[1.75rem]">
              <span className="text-[#D4AF37]">É</span>MBER
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} data-nav-stagger>
                <a
                  href={item.href}
                  className="group relative py-1 text-[13px] font-medium tracking-[0.16em] text-[#B8ADA0] uppercase transition-colors duration-300 hover:text-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Outlined CTA + Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block" data-nav-stagger>
              <MagneticButton
                href="#reservation"
                className="group relative overflow-hidden border border-[#D4AF37]/60 px-6 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#F5F1E8] uppercase hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                <span>Book a Table</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-2 h-3.5 w-3.5 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#D4AF37]/30 text-[#F5F1E8] transition-colors duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-2 lg:hidden"
            >
              {isMobileOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      {isMobileOpen && (
        <div
          id="mobile-navigation-overlay"
          ref={mobileOverlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#100D09]/98 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile primary navigation" className="my-auto">
            <ul className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <li
                  key={item.label}
                  data-mobile-link
                  className="border-b border-[#D4AF37]/15 pb-4"
                >
                  <a
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="group flex items-baseline justify-between focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
                  >
                    <span className="font-display text-4xl font-semibold tracking-wide text-[#F5F1E8] transition-colors duration-300 group-hover:text-[#D4AF37] sm:text-5xl">
                      {item.label}
                    </span>
                    <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]/70">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div data-mobile-link className="space-y-4 border-t border-[#D4AF37]/15 pt-6">
            <a
              href="#reservation"
              onClick={closeMobileMenu}
              className="flex w-full items-center justify-center gap-2 border border-[#D4AF37] bg-[#D4AF37]/10 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#F5F1E8] uppercase transition-colors duration-300 hover:bg-[#D4AF37] hover:text-[#100D09] focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-2"
            >
              <span>Book a Table</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <p className="text-center text-[11px] tracking-[0.25em] text-[#B8ADA0] uppercase">
              Beyond Ordinary Dining
            </p>
          </div>
        </div>
      )}
    </>
  );
}
