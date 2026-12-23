import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeftRight,
  Binary,
  Bot,
  Brain,
  Cable,
  ChevronLeft,
  ChevronRight,
  CircuitBoard,
  Code2,
  Cpu,
  FileCode2,
  FileSearch,
  Languages,
  Layers,
  MessageSquareCode,
  Microchip,
  Network,
  Pause,
  Play,
  ScanLine,
  Share2,
  SquareCode,
  Terminal,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  siC,
  siCplusplus,
  siCss,
  siFastapi,
  siFigma,
  siGit,
  siGithub,
  siGooglecolab,
  siHtml5,
  siJavascript,
  siKicad,
  siMongodb,
  siOpencv,
  siOpenjdk,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siStmicroelectronics,
  siStreamlit,
  siTensorflow,
  type SimpleIcon,
} from "simple-icons";
import { SKILL_CATEGORIES } from "../data/portfolioData";

interface CarouselSkill {
  name: string;
  category: string;
  iconName: string;
}

const BRAND_ICONS: Record<string, SimpleIcon> = {
  siC,
  siCplusplus,
  siCss,
  siFastapi,
  siFigma,
  siGit,
  siGithub,
  siGooglecolab,
  siHtml5,
  siJavascript,
  siKicad,
  siMongodb,
  siOpencv,
  siOpenjdk,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siStmicroelectronics,
  siStreamlit,
  siTensorflow,
};

const LUCIDE_ICONS: Record<string, LucideIcon> = {
  ArrowLeftRight,
  Binary,
  Bot,
  Brain,
  Cable,
  CircuitBoard,
  Code2,
  FileCode2,
  FileSearch,
  Languages,
  Layers,
  MessageSquareCode,
  Microchip,
  Network,
  ScanLine,
  Share2,
  SquareCode,
  Terminal,
  TrendingUp,
  Workflow,
};

function PosterIcon({ iconName }: { iconName: string }) {
  const brandIcon = BRAND_ICONS[iconName];

  if (brandIcon) {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-11 h-11 sm:w-12 sm:h-12 fill-current transition-transform duration-300"
      >
        <path d={brandIcon.path} />
      </svg>
    );
  }

  const FallbackIcon = LUCIDE_ICONS[iconName] || Cpu;
  return (
    <FallbackIcon
      aria-hidden="true"
      strokeWidth={1.65}
      className="w-11 h-11 sm:w-12 sm:h-12 transition-transform duration-300"
    />
  );
}

// Piecewise linear interpolation for crisp, evenly separated 3D cover-flow slots
function sampleCurve(absDelta: number, stops: number[]): number {
  const maxIndex = stops.length - 1;
  if (absDelta >= maxIndex) return stops[maxIndex];
  const low = Math.floor(absDelta);
  const t = absDelta - low;
  // Subtle smoothstep eases transitions around slot centers
  const eased = t;
  return stops[low] + (stops[low + 1] - stops[low]) * eased;
}

function getCircularDelta(index: number, position: number, total: number): number {
  let delta = index - position;
  const half = total / 2;
  delta = ((((delta % total) + total + half) % total) - half);
  return delta;
}

// Desktop curve stops for |delta| = 0, 1, 2, 3, 4, 5
const SLOT_X_DESKTOP = [0, 244, 444, 608, 742, 856];
const SLOT_Z = [116, 12, -88, -184, -274, -356];
const SLOT_ROT_Y = [0, 27, 41, 49, 55, 60];
const SLOT_SCALE = [1.06, 0.9, 0.78, 0.68, 0.59, 0.52];
const SLOT_OPACITY = [1, 0.94, 0.78, 0.54, 0.26, 0];

const AUTO_SPEED_CARDS_PER_SEC = 0.24; // Calm cinematic pacing (~4.2s per poster)
const INACTIVITY_RESUME_MS = 2600;

export const Technologies: React.FC = () => {
  const skills = useMemo<CarouselSkill[]>(() => {
    const seen = new Set<string>();
    const list: CarouselSkill[] = [];
    for (const category of SKILL_CATEGORIES) {
      for (const skill of category.skills) {
        const key = skill.name.trim().toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          list.push({
            name: skill.name,
            category: category.name,
            iconName: skill.iconName,
          });
        }
      }
    }
    return list;
  }, []);

  const total = skills.length;

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const posRef = useRef<number>(0);
  const targetPosRef = useRef<number | null>(null);
  const velocityRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragMovedRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const lastPointerXRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);
  const lastInteractionRef = useRef<number>(0);
  const activeIndexRef = useRef<number>(0);
  const xMultiplierRef = useRef<number>(1);
  const visibleLimitRef = useRef<number>(4.55);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isUserPaused, setIsUserPaused] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [isDraggingUI, setIsDraggingUI] = useState<boolean>(false);

  const isUserPausedRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    isUserPausedRef.current = isUserPaused;
  }, [isUserPaused]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const applyTransforms = useCallback(
    (position: number) => {
      const xScale = xMultiplierRef.current;
      const limit = visibleLimitRef.current;
      const reduced = reducedMotionRef.current;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const delta = getCircularDelta(i, position, total);
        const abs = Math.abs(delta);

        if (abs > limit) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
          el.style.transform = `translate3d(-50%, -50%, -400px) scale(0.4)`;
          el.dataset.active = "false";
          continue;
        }

        const sign = delta < 0 ? -1 : 1;
        const x = sign * sampleCurve(abs, SLOT_X_DESKTOP) * xScale;
        const z = sampleCurve(abs, SLOT_Z) * (reduced ? 0.45 : 1);
        const rotY = reduced ? 0 : -sign * sampleCurve(abs, SLOT_ROT_Y);
        const scale = sampleCurve(abs, SLOT_SCALE);
        const opacity = sampleCurve(abs, SLOT_OPACITY);
        const zIndex = Math.round(100 - abs * 18);
        const isCenter = abs < 0.42;

        el.style.visibility = "visible";
        el.style.pointerEvents = abs < 3.4 ? "auto" : "none";
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.dataset.active = isCenter ? "true" : "false";

        // Subtle depth softening for far-away posters while keeping center & neighbors crisp
        const blur = abs <= 1.1 ? 0 : Math.min(2.2, (abs - 1.1) * 0.65);
        el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
      }

      const rounded = ((Math.round(position) % total) + total) % total;
      if (rounded !== activeIndexRef.current) {
        activeIndexRef.current = rounded;
        setActiveIndex(rounded);
      }
    },
    [total]
  );

  // Responsive spacing based on stage width
  useEffect(() => {
    const updateSizing = () => {
      const w = stageRef.current?.clientWidth || window.innerWidth;
      if (w < 480) {
        xMultiplierRef.current = 0.64;
        visibleLimitRef.current = 2.6;
      } else if (w < 640) {
        xMultiplierRef.current = 0.72;
        visibleLimitRef.current = 3.1;
      } else if (w < 1024) {
        xMultiplierRef.current = 0.84;
        visibleLimitRef.current = 3.8;
      } else if (w < 1280) {
        xMultiplierRef.current = 0.94;
        visibleLimitRef.current = 4.4;
      } else {
        xMultiplierRef.current = 1;
        visibleLimitRef.current = 4.65;
      }
      applyTransforms(posRef.current);
    };

    updateSizing();
    window.addEventListener("resize", updateSizing);
    return () => window.removeEventListener("resize", updateSizing);
  }, [applyTransforms]);

  // Continuous 60fps Cover Flow animation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (isDraggingRef.current) {
        // Position directly tracks pointer during drag
      } else if (targetPosRef.current !== null) {
        // Smooth ease toward clicked/arrow target card along shortest circular path
        const diff = getCircularDelta(targetPosRef.current, posRef.current, total);
        if (Math.abs(diff) < 0.003) {
          posRef.current = ((targetPosRef.current % total) + total) % total;
          targetPosRef.current = null;
          velocityRef.current = 0;
        } else {
          const ease = 1 - Math.exp(-7.5 * dt);
          posRef.current += diff * ease;
        }
      } else if (Math.abs(velocityRef.current) > 0.02) {
        // Gentle inertial coast after drag flick
        posRef.current += velocityRef.current * dt;
        const damping = Math.exp(-4.8 * dt);
        velocityRef.current *= damping;
        if (Math.abs(velocityRef.current) <= 0.02) {
          velocityRef.current = 0;
          lastInteractionRef.current = now;
        }
      } else {
        // Seamless slow automatic rotation (pauses on hover, drag, manual pause, or reduced motion)
        const inactiveLongEnough =
          lastInteractionRef.current === 0 ||
          now - lastInteractionRef.current >= INACTIVITY_RESUME_MS;

        if (
          !isUserPausedRef.current &&
          !reducedMotionRef.current &&
          !isHoveredRef.current &&
          inactiveLongEnough
        ) {
          posRef.current += AUTO_SPEED_CARDS_PER_SEC * dt;
        }
      }

      // Normalize to [0, total) seamlessly
      posRef.current = ((posRef.current % total) + total) % total;
      applyTransforms(posRef.current);

      rafId = requestAnimationFrame(tick);
    };

    applyTransforms(posRef.current);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransforms, total]);

  const goToRelative = useCallback(
    (step: number) => {
      const base =
        targetPosRef.current !== null
          ? targetPosRef.current
          : Math.round(posRef.current);
      targetPosRef.current = (((base + step) % total) + total) % total;
      velocityRef.current = 0;
      lastInteractionRef.current = performance.now();
    },
    [total]
  );

  const bringToCenter = useCallback(
    (index: number) => {
      const delta = getCircularDelta(index, posRef.current, total);
      if (Math.abs(delta) < 0.08) return;
      targetPosRef.current = index;
      velocityRef.current = 0;
      lastInteractionRef.current = performance.now();
    },
    [total]
  );

  // Pointer drag / touch swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only handle primary mouse button or touch/pen
    if (e.pointerType === "mouse" && e.button !== 0) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    setIsDraggingUI(true);
    targetPosRef.current = null;
    velocityRef.current = 0;
    dragStartXRef.current = e.clientX;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    lastInteractionRef.current = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max(0.008, (now - lastPointerTimeRef.current) / 1000);

    if (Math.abs(e.clientX - dragStartXRef.current) > 6) {
      dragMovedRef.current = true;
    }

    const pixelsPerCard = 210 * xMultiplierRef.current;
    const dCards = -dx / pixelsPerCard;
    posRef.current = ((posRef.current + dCards) % total + total) % total;

    // Smoothed instantaneous velocity for gentle flick momentum
    const instVel = dCards / dt;
    velocityRef.current = velocityRef.current * 0.55 + Math.max(-7, Math.min(7, instVel)) * 0.45;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
    lastInteractionRef.current = now;
  };

  const endPointerDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDraggingUI(false);
    lastInteractionRef.current = performance.now();

    // If it was a gentle drag without much momentum, snap softly to nearest card
    if (dragMovedRef.current && Math.abs(velocityRef.current) < 0.75) {
      velocityRef.current = 0;
      targetPosRef.current = ((Math.round(posRef.current) % total) + total) % total;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToRelative(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToRelative(-1);
    } else if (e.key === " " && document.activeElement === stageRef.current) {
      e.preventDefault();
      setIsUserPaused((prev) => !prev);
    }
  };

  const activeSkill = skills[activeIndex];
  const isPlaying = !isUserPaused && !prefersReducedMotion;

  return (
    <section
      id="technologies"
      onKeyDown={handleKeyDown}
      className="min-h-[100svh] flex flex-col justify-center py-20 sm:py-24 bg-[#F7F8F3] border-b border-[#DCE5DC] overflow-x-clip"
    >
      {/* Heading */}
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-8 sm:mb-10 text-center">
        <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#39745A] block mb-2">
          STACK &amp; TOOLKIT
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#203B32] tracking-tight text-balance">
          Technologies &amp; Tools
        </h2>
        <p className="text-[#65766C] text-sm sm:text-base mt-2.5 max-w-xl mx-auto leading-relaxed">
          Drag, swipe, or click any card to bring it center stage.
        </p>
      </div>

      {/* 3D Cover Flow Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Technologies and Tools 3D Cover Flow"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          endPointerDrag();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPointerDrag}
        onPointerCancel={endPointerDrag}
        className={`relative w-full h-[310px] sm:h-[360px] lg:h-[400px] select-none outline-none focus-visible:ring-2 focus-visible:ring-[#39745A]/50 focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F8F3] ${
          isDraggingUI ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          perspective: "1300px",
          perspectiveOrigin: "50% 50%",
          touchAction: "pan-y",
        }}
      >
        {/* Subtle center stage floor shadow to anchor the floating 3D arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-4 sm:bottom-5 -translate-x-1/2 w-[260px] sm:w-[440px] h-10 rounded-full blur-2xl opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(32,59,50,0.28) 0%, rgba(57,116,90,0.08) 55%, transparent 80%)",
          }}
        />

        {/* Soft horizontal edge fades so entering/exiting posters emerge smoothly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 lg:w-36 z-[150] bg-gradient-to-r from-[#F7F8F3] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 lg:w-36 z-[150] bg-gradient-to-l from-[#F7F8F3] to-transparent"
        />

        {/* 3D Poster Deck */}
        <div
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {skills.map((skill, index) => {
            const isHighlighted = index === activeIndex;
            return (
              <button
                key={skill.name}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                type="button"
                aria-label={`${skill.name}, ${skill.category}`}
                onClick={() => {
                  if (dragMovedRef.current) {
                    dragMovedRef.current = false;
                    return;
                  }
                  bringToCenter(index);
                }}
                style={{
                  left: "50%",
                  top: "50%",
                  backfaceVisibility: "hidden",
                  willChange: "transform, opacity",
                }}
                className={`group absolute w-[164px] h-[222px] sm:w-[198px] sm:h-[262px] lg:w-[224px] lg:h-[296px] rounded-[22px] border flex flex-col items-center justify-between px-4 py-5 sm:px-5 sm:py-6 text-center transition-[border-color,box-shadow,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39745A] ${
                  isHighlighted
                    ? "bg-[#FFFFFF] border-[#39745A]/55 shadow-[0_24px_56px_rgba(32,59,50,0.18),0_4px_14px_rgba(57,116,90,0.10)]"
                    : "bg-[#FFFFFF] border-[#DCE5DC] shadow-[0_12px_30px_rgba(32,59,50,0.08)] hover:border-[#8BB69A]"
                }`}
              >
                {/* Top category label */}
                <span
                  className={`text-[10px] sm:text-[11px] font-medium tracking-[0.06em] uppercase leading-tight line-clamp-1 transition-colors duration-300 ${
                    isHighlighted ? "text-[#39745A]" : "text-[#65766C]"
                  }`}
                >
                  {skill.category}
                </span>

                {/* Large center icon showcase medallion */}
                <div
                  className={`w-[78px] h-[78px] sm:w-[92px] sm:h-[92px] lg:w-[104px] lg:h-[104px] rounded-2xl border flex items-center justify-center transition-all duration-300 ${
                    isHighlighted
                      ? "bg-gradient-to-br from-[#F7F8F3] to-[#E3EEE5] border-[#8BB69A]/50 text-[#203B32] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
                      : "bg-[#F7F8F3] border-[#DCE5DC] text-[#39745A] group-hover:text-[#203B32] group-hover:bg-[#E3EEE5]/70"
                  }`}
                >
                  <PosterIcon iconName={skill.iconName} />
                </div>

                {/* Technology name & subtle poster index */}
                <div className="w-full space-y-1.5">
                  <div
                    className={`font-display font-bold text-sm sm:text-base lg:text-[1.08rem] leading-tight tracking-[-0.015em] px-1 truncate transition-colors duration-300 ${
                      isHighlighted ? "text-[#203B32]" : "text-[#203B32]/85"
                    }`}
                  >
                    {skill.name}
                  </div>
                  <div className="text-[10px] font-mono tabular-nums text-[#65766C]/80">
                    {String(index + 1).padStart(2, "0")} / {total}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls & Active Technology Readout */}
      <div className="w-full max-w-3xl mx-auto px-5 sm:px-8 mt-6 sm:mt-8 flex flex-col items-center gap-4">
        <div className="text-center min-h-[2.25rem]" aria-live="polite">
          <div className="text-base sm:text-lg font-display font-bold text-[#203B32] leading-tight">
            {activeSkill?.name}
          </div>
          <div className="text-xs text-[#65766C] mt-0.5 tabular-nums">
            {activeSkill?.category} · {activeIndex + 1} of {total}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => goToRelative(-1)}
            aria-label="Previous technology"
            className="w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#DCE5DC] text-[#203B32] hover:bg-[#203B32] hover:text-[#F7F8F3] hover:border-[#203B32] flex items-center justify-center shadow-2xs transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39745A]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (prefersReducedMotion) {
                setPrefersReducedMotion(false);
                reducedMotionRef.current = false;
                setIsUserPaused(false);
                lastInteractionRef.current = 0;
              } else {
                setIsUserPaused((prev) => !prev);
                lastInteractionRef.current = 0;
              }
            }}
            aria-label={isPlaying ? "Pause automatic rotation" : "Resume automatic rotation"}
            className="h-11 px-5 rounded-full bg-[#FFFFFF] border border-[#DCE5DC] text-[#203B32] hover:border-[#39745A] hover:text-[#39745A] text-xs font-bold inline-flex items-center gap-2 shadow-2xs transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39745A]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => goToRelative(1)}
            aria-label="Next technology"
            className="w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#DCE5DC] text-[#203B32] hover:bg-[#203B32] hover:text-[#F7F8F3] hover:border-[#203B32] flex items-center justify-center shadow-2xs transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39745A]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
