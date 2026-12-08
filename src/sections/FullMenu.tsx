import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, RotateCcw, Search, Sparkles, X } from "lucide-react";
import {
  type CategoryFilter,
  type DietaryFilter,
  DIETARY_FILTERS,
  FULL_MENU_DISHES,
  type FullMenuDish,
  INITIAL_VISIBLE_DISHES,
  MENU_CATEGORIES,
  VISIBLE_DISHES_INCREMENT,
  filterMenuDishes,
  getCategoryCounts,
  sortCuratedFirst,
} from "../data/fullMenuData";
import FoodCard from "../components/FoodCard";
import DishDetails from "../components/DishDetails";
import { useMotionCapabilities } from "../hooks/useMotionCapabilities";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type TransitionMode = "initial" | "switch" | "search" | "append";

export default function FullMenu() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabsTrackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabButtonRefs = useRef<Partial<Record<CategoryFilter, HTMLButtonElement | null>>>({});
  const gridWrapperRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const { prefersReducedMotion, isLowPerformance } = useMotionCapabilities();

  // UI Selection State (activeCategory updates indicator immediately; committedCategory drives grid after exit anim)
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All Dishes");
  const [committedCategory, setCommittedCategory] = useState<CategoryFilter>("All Dishes");
  const [selectedDietary, setSelectedDietary] = useState<DietaryFilter>("All");
  const [committedDietary, setCommittedDietary] = useState<DietaryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_VISIBLE_DISHES);

  // Detail modal state
  const [modalState, setModalState] = useState<{
    dish: FullMenuDish;
    triggerEl: HTMLButtonElement | null;
  } | null>(null);

  // Animation coordination refs
  const transitionTokenRef = useRef(0);
  const exitTweenRef = useRef<gsap.core.Tween | null>(null);
  const enterTlRef = useRef<gsap.core.Timeline | null>(null);
  const transitionModeRef = useRef<TransitionMode>("initial");
  const prevRenderedCountRef = useRef(0);
  const hasEnteredSectionRef = useRef(false);

  const categoryCounts = useMemo(
    () => getCategoryCounts(FULL_MENU_DISHES, selectedDietary, searchQuery),
    [selectedDietary, searchQuery]
  );

  const filteredDishes = useMemo(() => {
    const matches = filterMenuDishes(FULL_MENU_DISHES, {
      category: committedCategory,
      dietary: committedDietary,
      searchQuery,
    });

    if (
      committedCategory === "All Dishes" &&
      committedDietary === "All" &&
      searchQuery.trim().length === 0
    ) {
      return sortCuratedFirst(matches);
    }

    return matches;
  }, [committedCategory, committedDietary, searchQuery]);

  const isProgressiveScope =
    committedCategory === "All Dishes" && searchQuery.trim().length === 0;

  const visibleDishes = useMemo(() => {
    if (!isProgressiveScope) {
      return filteredDishes;
    }
    return filteredDishes.slice(0, visibleLimit);
  }, [filteredDishes, isProgressiveScope, visibleLimit]);

  const remainingCount = Math.max(0, filteredDishes.length - visibleDishes.length);

  // 1. Update animated gold active-category indicator position
  const syncCategoryIndicator = useCallback(
    (category: CategoryFilter, immediate = false) => {
      const indicator = indicatorRef.current;
      const activeBtn = tabButtonRefs.current[category];
      if (!indicator || !activeBtn) return;

      const targetX = activeBtn.offsetLeft;
      const targetWidth = activeBtn.offsetWidth;

      if (immediate || prefersReducedMotion) {
        gsap.set(indicator, { x: targetX, width: targetWidth, opacity: 1 });
        return;
      }

      gsap.to(indicator, {
        x: targetX,
        width: targetWidth,
        opacity: 1,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    [prefersReducedMotion]
  );

  useLayoutEffect(() => {
    syncCategoryIndicator(selectedCategory, false);
  }, [selectedCategory, categoryCounts, syncCategoryIndicator]);

  useEffect(() => {
    syncCategoryIndicator(selectedCategory, true);

    const handleResize = () => {
      const tablist = tablistRef.current;
      if (tablist && tablist.scrollWidth <= tablist.clientWidth + 1) {
        tablist.scrollLeft = 0;
      }
      syncCategoryIndicator(selectedCategory, true);
    };
    window.addEventListener("resize", handleResize);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && tabsTrackRef.current) {
      observer = new ResizeObserver(() => {
        syncCategoryIndicator(selectedCategory, true);
      });
      observer.observe(tabsTrackRef.current);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        syncCategoryIndicator(selectedCategory, true);
      });
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
    };
  }, [selectedCategory, syncCategoryIndicator]);

  // 2. Section Heading Entrance Animation (ScrollTrigger, no pinning)
  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header || prefersReducedMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: header,
          start: "top 82%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        "[data-fm-rule]",
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.75, ease: "power3.inOut" }
      )
        .fromTo(
          "[data-fm-eyebrow]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.08
        )
        .fromTo(
          "[data-fm-heading-line]",
          { yPercent: 112 },
          { yPercent: 0, duration: 0.95, ease: "power4.out" },
          0.16
        )
        .fromTo(
          "[data-fm-desc]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.32
        )
        .fromTo(
          "[data-fm-controls]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.42
        );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion], revertOnUpdate: true }
  );

  // 3. Coordinated Category / Dietary Switch Handler (prevents overlapping animations)
  const commitFilterTransition = useCallback(
    (nextCategory: CategoryFilter, nextDietary: DietaryFilter) => {
      const token = ++transitionTokenRef.current;

      exitTweenRef.current?.kill();
      enterTlRef.current?.kill();

      const grid = gridRef.current;
      const wrapper = gridWrapperRef.current;
      const cards = grid
        ? Array.from(grid.querySelectorAll<HTMLElement>("[data-fullmenu-card]"))
        : [];

      if (prefersReducedMotion || cards.length === 0) {
        transitionModeRef.current = "switch";
        setCommittedCategory(nextCategory);
        setCommittedDietary(nextDietary);
        setVisibleLimit(INITIAL_VISIBLE_DISHES);
        return;
      }

      if (wrapper) {
        wrapper.style.minHeight = `${wrapper.offsetHeight}px`;
      }

      gsap.killTweensOf(cards);

      exitTweenRef.current = gsap.to(cards, {
        opacity: 0,
        y: 12,
        duration: 0.18,
        stagger: { amount: 0.06, from: "start" },
        ease: "power2.in",
        onComplete: () => {
          if (transitionTokenRef.current !== token) return;
          transitionModeRef.current = "switch";
          setCommittedCategory(nextCategory);
          setCommittedDietary(nextDietary);
          setVisibleLimit(INITIAL_VISIBLE_DISHES);
        },
      });
    },
    [prefersReducedMotion]
  );

  const handleCategorySelect = useCallback(
    (category: CategoryFilter) => {
      const btn = tabButtonRefs.current[category];
      btn?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });

      if (category === selectedCategory && committedCategory === category) {
        return;
      }

      setSelectedCategory(category);
      commitFilterTransition(category, selectedDietary);
    },
    [
      selectedCategory,
      committedCategory,
      selectedDietary,
      prefersReducedMotion,
      commitFilterTransition,
    ]
  );

  const handleDietarySelect = useCallback(
    (dietary: DietaryFilter) => {
      if (dietary === selectedDietary && committedDietary === dietary) {
        return;
      }

      setSelectedDietary(dietary);
      commitFilterTransition(selectedCategory, dietary);
    },
    [selectedDietary, committedDietary, selectedCategory, commitFilterTransition]
  );

  const handleSearchChange = useCallback(
    (value: string) => {
      transitionTokenRef.current += 1;
      exitTweenRef.current?.kill();
      setCommittedCategory(selectedCategory);
      setCommittedDietary(selectedDietary);
      transitionModeRef.current = "search";
      setSearchQuery(value);
    },
    [selectedCategory, selectedDietary]
  );

  const handleExploreMore = useCallback(() => {
    transitionModeRef.current = "append";
    setVisibleLimit((prev) => prev + VISIBLE_DISHES_INCREMENT);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("All Dishes");
    setSelectedDietary("All");
    commitFilterTransition("All Dishes", "All");
  }, [commitFilterTransition]);

  // 4. Animate Grid Entrance, Category Reveals, Progressive Appends, and Subtle Image Scroll Parallax
  useLayoutEffect(() => {
    const grid = gridRef.current;
    const wrapper = gridWrapperRef.current;
    const cards = grid
      ? Array.from(grid.querySelectorAll<HTMLElement>("[data-fullmenu-card]"))
      : [];

    const mode = transitionModeRef.current;
    const prevCount = prevRenderedCountRef.current;
    prevRenderedCountRef.current = cards.length;

    enterTlRef.current?.kill();

    if (cards.length === 0) {
      if (wrapper) wrapper.style.minHeight = "";
      return;
    }

    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0 });
      const titles = cards
        .map((c) => c.querySelector<HTMLElement>("[data-card-title]"))
        .filter((el): el is HTMLElement => el !== null);
      gsap.set(titles, { yPercent: 0 });
      if (wrapper) wrapper.style.minHeight = "";
      return;
    }

    const targets =
      mode === "append" && prevCount > 0 && prevCount < cards.length
        ? cards.slice(prevCount)
        : cards;

    const titles = targets
      .map((c) => c.querySelector<HTMLElement>("[data-card-title]"))
      .filter((el): el is HTMLElement => el !== null);

    gsap.killTweensOf([...targets, ...titles]);

    const animateIn = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (wrapper) wrapper.style.minHeight = "";
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        },
      });

      enterTlRef.current = tl;

      const isSearchMode = mode === "search";

      tl.fromTo(
        targets,
        { opacity: 0, y: isSearchMode ? 12 : 24 },
        {
          opacity: 1,
          y: 0,
          duration: isSearchMode ? 0.28 : 0.55,
          stagger: isSearchMode ? 0.02 : 0.045,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (titles.length > 0 && !isSearchMode) {
        tl.fromTo(
          titles,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.65,
            stagger: 0.045,
            ease: "power4.out",
          },
          0.08
        );
      }
    };

    if (mode === "initial" && !hasEnteredSectionRef.current && grid) {
      gsap.set(targets, { opacity: 0, y: 26 });
      if (titles.length > 0) gsap.set(titles, { yPercent: 105 });

      const trigger = ScrollTrigger.create({
        trigger: grid,
        start: "top 86%",
        once: true,
        onEnter: () => {
          hasEnteredSectionRef.current = true;
          animateIn();
        },
      });

      return () => {
        trigger.kill();
        enterTlRef.current?.kill();
      };
    }

    hasEnteredSectionRef.current = true;
    animateIn();

    return () => {
      enterTlRef.current?.kill();
    };
  }, [visibleDishes, prefersReducedMotion]);

  // 5. Subtle Scroll-Driven Image Parallax inside Cards (desktop only, cleaned up per render)
  useGSAP(
    () => {
      if (prefersReducedMotion || isLowPerformance) return;
      const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;
      if (!canHover) return;

      const grid = gridRef.current;
      if (!grid) return;

      const imgs = Array.from(
        grid.querySelectorAll<HTMLElement>("[data-fullmenu-parallax-img]")
      );

      imgs.forEach((img) => {
        const card = img.closest<HTMLElement>("[data-fullmenu-card]");
        if (!card) return;

        gsap.fromTo(
          img,
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    },
    {
      scope: gridRef,
      dependencies: [visibleDishes, prefersReducedMotion, isLowPerformance],
      revertOnUpdate: true,
    }
  );

  const handleSelectDish = useCallback(
    (dish: FullMenuDish, triggerEl: HTMLButtonElement | null) => {
      setModalState({ dish, triggerEl });
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setModalState(null);
  }, []);

  const paddedShown = String(visibleDishes.length).padStart(2, "0");
  const paddedTotal = String(filteredDishes.length).padStart(2, "0");

  return (
    <section
      id="full-menu"
      ref={sectionRef}
      aria-label="The Culinary Collection — Full Menu"
      className="relative w-full scroll-mt-20 bg-[#100D09] py-24 text-[#F5F1E8] sm:py-28 lg:py-36"
    >
      {/* Subtle Top Transition Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent"
      />

      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <header
          ref={headerRef}
          className="flex flex-col gap-8 border-b border-[#D4AF37]/15 pb-10 lg:flex-row lg:items-end lg:justify-between lg:pb-12"
        >
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3.5">
              <span
                data-fm-rule
                aria-hidden="true"
                className="h-[1px] w-8 bg-[#D4AF37]"
              />
              <p
                data-fm-eyebrow
                className="text-[11px] font-semibold tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs"
              >
                THE CULINARY COLLECTION
              </p>
            </div>

            <h2 className="font-display text-[clamp(2.45rem,4.8vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.02em] text-[#F5F1E8]">
              <span className="block overflow-hidden pb-1">
                <span data-fm-heading-line className="block">
                  Discover Your{" "}
                  <span className="italic font-semibold text-[#F5D78E]">
                    Flavour.
                  </span>
                </span>
              </span>
            </h2>

            <p
              data-fm-desc
              className="mt-4 max-w-xl text-sm leading-[1.8] text-[#B8ADA0] sm:text-base"
            >
              A carefully curated collection of extraordinary flavours, inspired
              by passion and crafted to perfection.
            </p>
          </div>

          {/* Dynamic Dish Counter & Editorial Demo Badge */}
          <div
            data-fm-desc
            className="flex flex-col items-start gap-2 lg:items-end lg:text-right"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-3xl font-semibold tracking-wider text-[#F5F1E8] sm:text-4xl">
                {paddedShown}
              </span>
              <span className="text-xs tracking-[0.2em] text-[#B8ADA0] uppercase">
                / {paddedTotal}{" "}
                {filteredDishes.length === 1 ? "Dish" : "Dishes"}
              </span>
            </div>
            <p className="flex items-center gap-2 text-[10px] font-medium tracking-[0.26em] text-[#D4AF37]/80 uppercase">
              <Sparkles aria-hidden="true" className="h-3 w-3" />
              <span>Curated Demo Collection · 90 Signatures</span>
            </p>
          </div>
        </header>

        {/* Interactive Controls: Category Tabs + Search + Verified Dietary Filters */}
        <div data-fm-controls className="mt-8 space-y-6 sm:mt-10">
          {/* Category Navigation with Animated Gold Indicator */}
          <div className="relative border-b border-[#D4AF37]/15">
            <div
              ref={tablistRef}
              role="tablist"
              aria-label="Menu categories"
              className="no-scrollbar flex w-full overflow-x-auto scroll-smooth"
            >
              <div
                ref={tabsTrackRef}
                className="relative flex w-max min-w-full items-center gap-5 pb-3.5 sm:gap-6 lg:justify-between lg:gap-4 xl:gap-5"
              >
                {MENU_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  const count = categoryCounts[category];

                  return (
                    <button
                      key={category}
                      ref={(el) => {
                        tabButtonRefs.current[category] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategorySelect(category)}
                      className={`group relative flex shrink-0 cursor-pointer items-baseline gap-1.5 py-1 text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4 lg:text-[11px] lg:tracking-[0.13em] xl:text-xs xl:tracking-[0.15em] ${
                        isActive
                          ? "text-[#F5D78E]"
                          : "text-[#B8ADA0] hover:text-[#F5F1E8]"
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`text-[10px] tracking-[0.1em] transition-colors duration-300 ${
                          isActive
                            ? "text-[#D4AF37]"
                            : "text-[#B8ADA0]/55 group-hover:text-[#D4AF37]/75"
                        }`}
                      >
                        {String(count).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}

                {/* Animated Gold Active-Category Indicator */}
                <span
                  ref={indicatorRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F5D78E] to-[#D4AF37]"
                  style={{ width: 0, opacity: 0 }}
                />
              </div>
            </div>
          </div>

          {/* Minimal Search Input & Verified Dietary Filters */}
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-sm">
              <label htmlFor="full-menu-search" className="sr-only">
                Search dishes by name, category, or description
              </label>
              <div className="flex items-center gap-3 border-b border-[#D4AF37]/25 pb-2.5 transition-colors duration-300 focus-within:border-[#D4AF37]">
                <Search
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#D4AF37]/75"
                />
                <input
                  id="full-menu-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search dishes, flavours, or categories..."
                  className="w-full bg-transparent text-sm text-[#F5F1E8] placeholder:text-[#B8ADA0]/55 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange("")}
                    aria-label="Clear search query"
                    className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center text-[#B8ADA0] transition-colors hover:text-[#F5D78E] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Verified Dietary Filters */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-[10px] font-semibold tracking-[0.24em] text-[#B8ADA0]/75 uppercase">
                Verified Dietary:
              </span>
              {DIETARY_FILTERS.map((dietary) => {
                const isActive = selectedDietary === dietary;
                return (
                  <button
                    key={dietary}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleDietarySelect(dietary)}
                    className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-2 ${
                      isActive
                        ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5D78E]"
                        : "border-[#D4AF37]/20 bg-[#16120D]/60 text-[#B8ADA0] hover:border-[#D4AF37]/45 hover:text-[#F5F1E8]"
                    }`}
                  >
                    {dietary !== "All" && (
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          dietary === "Vegetarian"
                            ? "bg-emerald-400/90"
                            : "bg-amber-500/90"
                        }`}
                      />
                    )}
                    <span>{dietary}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dish Grid / Empty Results State */}
        <div ref={gridWrapperRef} className="mt-12 sm:mt-14">
          {visibleDishes.length > 0 ? (
            <div
              ref={gridRef}
              className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14 xl:grid-cols-4"
            >
              {visibleDishes.map((dish, idx) => (
                <FoodCard
                  key={dish.id}
                  dish={dish}
                  displayNumber={String(idx + 1).padStart(2, "0")}
                  onSelect={handleSelectDish}
                  prefersReducedMotion={prefersReducedMotion}
                  isLowPerformance={isLowPerformance}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center border border-[#D4AF37]/15 bg-[#14100B]/70 px-6 py-20 text-center">
              <span
                aria-hidden="true"
                className="mb-4 h-2.5 w-2.5 rotate-45 border border-[#D4AF37]"
              />
              <h3 className="font-display text-3xl font-semibold text-[#F5F1E8] sm:text-4xl">
                No Dishes Found.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B8ADA0]">
                No culinary selections match
                {searchQuery.trim() ? ` "${searchQuery.trim()}"` : " your current filter"}
                {selectedCategory !== "All Dishes" ? ` in ${selectedCategory}` : ""}
                {selectedDietary !== "All" ? ` (${selectedDietary})` : ""}.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-7 inline-flex cursor-pointer items-center gap-2.5 border border-[#D4AF37]/60 px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#F5F1E8] uppercase transition-colors duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#100D09] focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
              >
                <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* Progressive Reveal CTA */}
        {remainingCount > 0 && (
          <div className="mt-14 flex flex-col items-center gap-4 border-t border-[#D4AF37]/15 pt-12 sm:mt-16">
            <button
              type="button"
              onClick={handleExploreMore}
              className="group inline-flex cursor-pointer items-center justify-center gap-3 border border-[#D4AF37]/65 bg-[#14100B] px-8 py-4 text-xs font-semibold tracking-[0.22em] text-[#F5F1E8] uppercase transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#100D09] focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
            >
              <span>Explore More Dishes</span>
              <span className="text-[11px] tracking-[0.14em] text-[#D4AF37] transition-colors duration-300 group-hover:text-[#100D09]/80">
                +{Math.min(VISIBLE_DISHES_INCREMENT, remainingCount)} of{" "}
                {remainingCount}
              </span>
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 text-[#D4AF37] transition-all duration-300 group-hover:translate-y-0.5 group-hover:text-[#100D09]"
              />
            </button>

            <p className="text-[11px] tracking-[0.22em] text-[#B8ADA0]/75 uppercase">
              Showing {visibleDishes.length} of {filteredDishes.length} dishes
            </p>
          </div>
        )}
      </div>

      {/* Animated Dish Detail Modal */}
      <DishDetails
        dish={modalState?.dish ?? null}
        onClose={handleCloseModal}
        returnFocusTo={modalState?.triggerEl ?? null}
        prefersReducedMotion={prefersReducedMotion}
      />
    </section>
  );
}
