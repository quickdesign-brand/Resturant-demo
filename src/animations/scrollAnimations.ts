import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface HorizontalMenuAnimationParams {
  section: HTMLElement;
  trackViewport: HTMLElement;
  track: HTMLElement;
  progressBar: HTMLElement | null;
  onActiveDishChange: (index: number) => void;
}

export function initHorizontalMenuAnimations({
  section,
  trackViewport,
  track,
  progressBar,
  onActiveDishChange,
}: HorizontalMenuAnimationParams): () => void {
  const dishCards = Array.from(
    track.querySelectorAll<HTMLElement>("[data-dish-card]")
  );
  const dishImages = dishCards.map((card) =>
    card.querySelector<HTMLElement>("[data-dish-image]")
  );
  const dishFrames = dishCards.map((card) =>
    card.querySelector<HTMLElement>("[data-dish-frame]")
  );

  const getTravelDistance = () =>
    Math.max(0, track.scrollWidth - trackViewport.clientWidth);

  // 1. Section entrance animation (label, heading, subtitle)
  const entranceTl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    defaults: { ease: "power3.out" },
  });

  entranceTl
    .fromTo(
      section.querySelectorAll("[data-menu-eyebrow]"),
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.65 }
    )
    .fromTo(
      section.querySelectorAll("[data-menu-heading]"),
      { yPercent: 110 },
      { yPercent: 0, duration: 0.9, ease: "power4.out" },
      0.12
    )
    .fromTo(
      section.querySelectorAll("[data-menu-subtitle]"),
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7 },
      0.28
    );

  // 2. Main bidirectional horizontal scroll tween
  let lastActiveIndex = -1;

  const updateVisualDepth = (progress: number) => {
    if (progressBar) {
      gsap.set(progressBar, { scaleX: progress });
    }

    const viewportCenter = window.innerWidth * 0.5;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    dishCards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width * 0.5;
      const dist = cardCenter - viewportCenter;
      const absDist = Math.abs(dist);

      if (absDist < minDistance) {
        minDistance = absDist;
        closestIdx = idx;
      }

      // Normalized offset in [-1, 1] relative to viewport width
      const normalized = Math.max(
        -1,
        Math.min(1, dist / Math.max(1, window.innerWidth * 0.65))
      );

      const img = dishImages[idx];
      if (img) {
        // Subtle internal horizontal parallax without exposing frame edges
        gsap.set(img, {
          xPercent: normalized * -6,
        });
      }

      const frame = dishFrames[idx];
      if (frame) {
        // Gentle focal scale as dish approaches viewport center
        const focusScale = 1 + (1 - Math.abs(normalized)) * 0.032;
        gsap.set(frame, {
          scale: focusScale,
        });
      }
    });

    if (closestIdx !== lastActiveIndex) {
      lastActiveIndex = closestIdx;
      onActiveDishChange(closestIdx);
    }
  };

  const horizontalTween = gsap.to(track, {
    x: () => -getTravelDistance(),
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${Math.max(window.innerHeight, getTravelDistance() * 1.15)}`,
      pin: true,
      anticipatePin: 1,
      scrub: 0.85,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        updateVisualDepth(self.progress);
      },
      onRefresh: (self) => {
        updateVisualDepth(self.progress);
      },
    },
  });

  // 3. Masked text reveal for each dish as it enters the horizontal viewport
  dishCards.forEach((card, idx) => {
    const textLines = card.querySelectorAll<HTMLElement>("[data-dish-reveal]");
    if (textLines.length === 0) return;

    if (idx === 0) {
      gsap.fromTo(
        textLines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );
      return;
    }

    gsap.fromTo(
      textLines,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          containerAnimation: horizontalTween,
          start: "left 90%",
          toggleActions: "play none none reverse",
        },
      }
    );
  });

  // Initial depth calculation before first scroll
  updateVisualDepth(0);

  return () => {
    entranceTl.scrollTrigger?.kill();
    entranceTl.kill();
    horizontalTween.scrollTrigger?.kill();
    horizontalTween.kill();
  };
}
