import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";
import ChefStoryIntro from "../components/story/ChefStoryIntro";
import ArtOfFire from "../components/story/ArtOfFire";
import CraftedWithPassion from "../components/story/CraftedWithPassion";
import BeyondDining from "../components/story/BeyondDining";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoadSequence, setShouldLoadSequence] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  const { prefersReducedMotion, isLowPerformance, shouldUseStaticFallback } =
    useMotionCapabilities();

  useGSAP(
    () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope: sectionRef }
  );

  // Begin loading the 300 chef frames only as the visitor approaches Our Story
  useEffect(() => {
    if (shouldUseStaticFallback || shouldLoadSequence) return;

    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadSequence(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "1600px 0px 600px 0px",
        threshold: 0,
      }
    );

    const handleHashChange = () => {
      if (window.location.hash === "#about") {
        setShouldLoadSequence(true);
        observer.disconnect();
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    observer.observe(section);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      observer.disconnect();
    };
  }, [shouldLoadSequence, shouldUseStaticFallback]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="Our Story"
      className="relative w-full bg-[#100D09] text-[#F5F1E8]"
    >
      {/* Part 1 — The Chef's Story */}
      <ChefStoryIntro
        prefersReducedMotion={prefersReducedMotion}
        isLowPerformance={isLowPerformance}
      />

      {/* Part 2 — The Art of Fire (300-frame ScrollTrigger Canvas) */}
      <ArtOfFire
        shouldLoadSequence={shouldLoadSequence}
        shouldUseStaticFallback={shouldUseStaticFallback}
      />

      {/* Part 3 — Crafted with Passion (Layered Editorial Composition) */}
      <CraftedWithPassion
        prefersReducedMotion={prefersReducedMotion}
        isLowPerformance={isLowPerformance}
      />

      {/* Part 4 — Beyond Dining (Full-Width Cinematic Interior Reveal) */}
      <BeyondDining
        prefersReducedMotion={prefersReducedMotion}
        isLowPerformance={isLowPerformance}
      />
    </section>
  );
}
