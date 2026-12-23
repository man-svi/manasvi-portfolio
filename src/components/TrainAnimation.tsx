import React, { useEffect, useRef, useState } from "react";
import { useSpring, animated } from "@react-spring/web";
import { Sparkles } from "lucide-react";
import { TRAIN_WORDS } from "../data/portfolioData";

interface TrainAnimationProps {
  onSelectWord?: (word: string) => void;
}

export const TrainAnimation: React.FC<TrainAnimationProps> = ({ onSelectWord }) => {
  const pathRef = useRef<SVGPathElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Animation state
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [activeCarriage, setActiveCarriage] = useState<string | null>(null);
  const [trainOffset, setTrainOffset] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // React Spring for physics-based speed transitions
  const springSpeed = useSpring({
    speed: isPlaying && !prefersReducedMotion ? speedMultiplier : 0,
    config: { tension: 120, friction: 14 },
  });

  // Track path definition in viewBox 0 0 1600 240
  // An undulating coaster-style track
  const trackPathString =
    "M -250 145 C 50 85, 220 185, 520 130 C 780 75, 960 180, 1220 120 C 1460 70, 1620 165, 1900 125";

  // Visible trestle support pillings at regular X intervals
  const trestlePillarX = [
    60, 160, 260, 360, 460, 560, 660, 760, 860, 960, 1060, 1160, 1260, 1360, 1460, 1540
  ];

  // RequestAnimationFrame loop for continuous silky smooth motion
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());
  const pathLengthRef = useRef<number>(2200);

  useEffect(() => {
    if (pathRef.current) {
      pathLengthRef.current = pathRef.current.getTotalLength();
    }
  }, []);

  useEffect(() => {
    const animate = (currentTime: number) => {
      const delta = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      const currentSpeed = springSpeed.speed.get();
      if (currentSpeed > 0 && pathLengthRef.current > 0) {
        // Base travel velocity in SVG units per second
        const velocity = 85 * currentSpeed;
        setTrainOffset((prev) => (prev + velocity * delta) % pathLengthRef.current);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [springSpeed.speed]);

  // Carriages setup
  // Engine is at front, followed by the 8 word carriages
  const CARRIAGE_WIDTH = 92;
  const CARRIAGE_GAP = 22;
  const ENGINE_WIDTH = 110;
  const SPACING = CARRIAGE_WIDTH + CARRIAGE_GAP; // 114px between carriages

  // Color schemes for alternating carriages
  const carriageColors = [
    { bg: "#203B32", text: "#F7F8F3", border: "#39745A", accent: "#8BB69A" },
    { bg: "#39745A", text: "#F7F8F3", border: "#8BB69A", accent: "#E3EEE5" },
    { bg: "#8BB69A", text: "#203B32", border: "#203B32", accent: "#F7F8F3" },
    { bg: "#E3EEE5", text: "#203B32", border: "#8BB69A", accent: "#39745A" },
  ];

  // Helper to sample coordinates and tangent angle along track
  const getTrackPointAndAngle = (dist: number) => {
    if (!pathRef.current) return { x: 0, y: 135, angle: 0 };
    const total = pathLengthRef.current || 2200;
    // Normalize distance to [0, total)
    const normDist = ((dist % total) + total) % total;
    const p1 = pathRef.current.getPointAtLength(normDist);
    const sampleAhead = (normDist + 3) % total;
    const p2 = pathRef.current.getPointAtLength(sampleAhead);
    const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
    return { x: p1.x, y: p1.y, angle };
  };

  // Engine position is ahead of all carriages
  const enginePos = getTrackPointAndAngle(trainOffset + 8 * SPACING);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden border-t border-[#DCE5DC] bg-[#EDF2EB]/50 py-1 sm:py-3 select-none transition-colors"
      onMouseEnter={() => {
        // Slow slightly on hover so user can easily read and click
        if (isPlaying && speedMultiplier === 1) {
          setSpeedMultiplier(0.65);
        }
      }}
      onMouseLeave={() => {
        if (isPlaying && speedMultiplier === 0.65) {
          setSpeedMultiplier(1);
        }
      }}
    >
      {/* SVG Canvas for Track, Trestle, Parallax Landscape & Moving Train */}
      <div className="relative w-full h-[190px] sm:h-[210px] md:h-[230px]">
        <svg
          viewBox="0 0 1600 240"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Parallax distant hills gradients */}
            <linearGradient id="hillGradDistant" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E3EEE5" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#F7F8F3" stopOpacity="0.1" />
            </linearGradient>

            <linearGradient id="hillGradMid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D4E4D7" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#E3EEE5" stopOpacity="0.2" />
            </linearGradient>

            {/* Locomotive Gold Headlight Beam */}
            <linearGradient id="headlightBeam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.75" />
              <stop offset="50%" stopColor="#FEF08A" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
            </linearGradient>

            {/* Train wheel drop shadow filter */}
            <filter id="shadowCarriage" x="-10%" y="-10%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#203B32" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* PARALLAX LAYER 1: Distant subtle mountain ridges (slow drift) */}
          <g style={{ transform: `translateX(${-(trainOffset * 0.12) % 400}px)` }}>
            <path
              d="M -400 180 Q -200 80, 0 150 T 400 120 T 800 150 T 1200 100 T 1600 140 T 2000 110 T 2400 180 L 2400 240 L -400 240 Z"
              fill="url(#hillGradDistant)"
            />
          </g>

          {/* PARALLAX LAYER 2: Mid-ground rolling sage hills (medium drift) */}
          <g style={{ transform: `translateX(${-(trainOffset * 0.28) % 400}px)` }}>
            <path
              d="M -400 195 Q -150 140, 100 170 T 500 155 T 900 175 T 1300 145 T 1700 180 T 2100 160 T 2500 200 L 2500 240 L -400 240 Z"
              fill="url(#hillGradMid)"
            />
          </g>

          {/* PARALLAX LAYER 3: Distant decorative telegraph poles / minimalist trees */}
          <g style={{ transform: `translateX(${-(trainOffset * 0.5) % 400}px)` }}>
            {[-200, 200, 600, 1000, 1400, 1800, 2200].map((poleX, idx) => (
              <g key={`pole-${idx}`} opacity={0.45}>
                {/* Pole post */}
                <line x1={poleX} y1={120} x2={poleX} y2={210} stroke="#8BB69A" strokeWidth="2.5" />
                {/* Cross arm */}
                <line x1={poleX - 12} y1={130} x2={poleX + 12} y2={130} stroke="#8BB69A" strokeWidth="2" />
                {/* Insulators */}
                <circle cx={poleX - 10} cy={128} r="2" fill="#39745A" />
                <circle cx={poleX + 10} cy={128} r="2" fill="#39745A" />
              </g>
            ))}
          </g>

          {/* HIDDEN REFERENCE PATH: Used for getPointAtLength() computations */}
          <path
            ref={pathRef}
            d={trackPathString}
            fill="none"
            stroke="transparent"
            strokeWidth="1"
          />

          {/* TRESTLE SUPPORT PILLARS: Solid green structural supports down to ground */}
          <g>
            {trestlePillarX.map((px) => {
              // Calculate Y position on track for each pillar
              const sample = getTrackPointAndAngle(px + 250);
              const trackY = Math.max(sample.y, 80);
              const groundY = 225;
              return (
                <g key={`trestle-${px}`} opacity={0.85}>
                  {/* Left pillar leg */}
                  <line
                    x1={px - 8}
                    y1={trackY + 4}
                    x2={px - 14}
                    y2={groundY}
                    stroke="#203B32"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Right pillar leg */}
                  <line
                    x1={px + 8}
                    y1={trackY + 4}
                    x2={px + 14}
                    y2={groundY}
                    stroke="#203B32"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Cross braces */}
                  <line
                    x1={px - 10}
                    y1={trackY + (groundY - trackY) * 0.4}
                    x2={px + 10}
                    y2={trackY + (groundY - trackY) * 0.4}
                    stroke="#39745A"
                    strokeWidth="2"
                  />
                  <line
                    x1={px - 12}
                    y1={trackY + (groundY - trackY) * 0.75}
                    x2={px + 12}
                    y2={trackY + (groundY - trackY) * 0.75}
                    stroke="#39745A"
                    strokeWidth="2"
                  />
                  {/* Diagonal X bracing */}
                  <line
                    x1={px - 9}
                    y1={trackY + (groundY - trackY) * 0.4}
                    x2={px + 12}
                    y2={trackY + (groundY - trackY) * 0.75}
                    stroke="#8BB69A"
                    strokeWidth="1.2"
                  />
                  <line
                    x1={px + 9}
                    y1={trackY + (groundY - trackY) * 0.4}
                    x2={px - 12}
                    y2={trackY + (groundY - trackY) * 0.75}
                    stroke="#8BB69A"
                    strokeWidth="1.2"
                  />
                  {/* Concrete footer */}
                  <rect
                    x={px - 18}
                    y={groundY}
                    width={36}
                    height={8}
                    rx={2}
                    fill="#39745A"
                  />
                </g>
              );
            })}
          </g>

          {/* RAILWAY TRACK: Sleepers / Ties along the path */}
          {/* Sample ties at regular 24px intervals */}
          <g>
            {Array.from({ length: 90 }).map((_, i) => {
              const tieDist = i * 26;
              const { x, y, angle } = getTrackPointAndAngle(tieDist);
              return (
                <line
                  key={`tie-${i}`}
                  x1={x}
                  y1={y - 8}
                  x2={x}
                  y2={y + 8}
                  stroke="#39745A"
                  strokeWidth="4"
                  strokeLinecap="round"
                  transform={`rotate(${angle + 90}, ${x}, ${y})`}
                />
              );
            })}
          </g>

          {/* RAILWAY TRACK: Twin Steel Rails */}
          {/* Top rail */}
          <path
            d={trackPathString}
            fill="none"
            stroke="#203B32"
            strokeWidth="5"
            strokeLinecap="round"
            className="filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
          />
          {/* Inner rail highlight */}
          <path
            d={trackPathString}
            fill="none"
            stroke="#8BB69A"
            strokeWidth="1.8"
            strokeDasharray="14 8"
            opacity="0.8"
          />

          {/* Ground Baseline Gravel Bed */}
          <rect x="-100" y="232" width="1800" height="15" fill="#DCE5DC" />

          {/* ======================================================== */}
          {/* TRAIN: CARRIAGES (Traversing behind the Engine) */}
          {/* ======================================================== */}
          {TRAIN_WORDS.map((word, index) => {
            // Carriage index 0 is closest to engine, 7 is at caboose end
            // Distance along path:
            const carriageDist = trainOffset + (7 - index) * SPACING;
            const { x, y, angle } = getTrackPointAndAngle(carriageDist);
            const scheme = carriageColors[index % carriageColors.length];
            const isSelected = activeCarriage === word;

            // Next carriage link position for chain
            const nextDist = carriageDist + SPACING * 0.5;
            const linkPos = getTrackPointAndAngle(nextDist);

            return (
              <g
                key={word}
                transform={`translate(${x}, ${y}) rotate(${angle})`}
                filter="url(#shadowCarriage)"
                className="cursor-pointer transition-transform hover:scale-105"
                onClick={() => {
                  setActiveCarriage(isSelected ? null : word);
                  if (onSelectWord) onSelectWord(word);
                }}
              >
                {/* Coupler drawbar extending forward */}
                <line
                  x1={CARRIAGE_WIDTH / 2}
                  y1={-6}
                  x2={CARRIAGE_WIDTH / 2 + CARRIAGE_GAP}
                  y2={-6}
                  stroke="#203B32"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx={CARRIAGE_WIDTH / 2 + CARRIAGE_GAP / 2} cy={-6} r="3" fill="#8BB69A" />

                {/* Carriage Undercarriage Chassis */}
                <rect
                  x={-CARRIAGE_WIDTH / 2 - 2}
                  y={-2}
                  width={CARRIAGE_WIDTH + 4}
                  height={5}
                  rx={2}
                  fill="#203B32"
                />

                {/* Wheels (2 pairs per carriage) */}
                {/* Left wheel */}
                <g transform={`translate(${-CARRIAGE_WIDTH / 2 + 16}, 3)`}>
                  <circle cx={0} cy={0} r="7" fill="#142921" stroke="#39745A" strokeWidth="2" />
                  <circle cx={0} cy={0} r="2.5" fill="#8BB69A" />
                  {/* Wheel spokes */}
                  <line x1="-5" y1="0" x2="5" y2="0" stroke="#8BB69A" strokeWidth="1" className="animate-spin-wheel" />
                </g>

                {/* Right wheel */}
                <g transform={`translate(${CARRIAGE_WIDTH / 2 - 16}, 3)`}>
                  <circle cx={0} cy={0} r="7" fill="#142921" stroke="#39745A" strokeWidth="2" />
                  <circle cx={0} cy={0} r="2.5" fill="#8BB69A" />
                  {/* Wheel spokes */}
                  <line x1="-5" y1="0" x2="5" y2="0" stroke="#8BB69A" strokeWidth="1" className="animate-spin-wheel" />
                </g>

                {/* Main Carriage Container Body */}
                <rect
                  x={-CARRIAGE_WIDTH / 2}
                  y={-34}
                  width={CARRIAGE_WIDTH}
                  height={32}
                  rx={7}
                  fill={isSelected ? "#39745A" : scheme.bg}
                  stroke={isSelected ? "#FEF08A" : scheme.border}
                  strokeWidth={isSelected ? "2.5" : "1.5"}
                />

                {/* Subtle top roof highlight */}
                <path
                  d={`M ${-CARRIAGE_WIDTH / 2 + 6} -32 L ${CARRIAGE_WIDTH / 2 - 6} -32`}
                  stroke={scheme.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity={0.65}
                />

                {/* Word Label (Oversized, crisp, bold sans) */}
                <text
                  x={0}
                  y={-14}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isSelected ? "#FFFFFF" : scheme.text}
                  fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                  fontWeight="800"
                  fontSize="10.5"
                  letterSpacing="1.2"
                  className="pointer-events-none select-none uppercase"
                >
                  {word}
                </text>

                {/* Selected marker sparkle */}
                {isSelected && (
                  <circle cx={CARRIAGE_WIDTH / 2 - 8} cy={-26} r="3" fill="#FEF08A" />
                )}
              </g>
            );
          })}

          {/* ======================================================== */}
          {/* TRAIN: LOCOMOTIVE ENGINE (Front leader of the convoy) */}
          {/* ======================================================== */}
          <g
            transform={`translate(${enginePos.x}, ${enginePos.y}) rotate(${enginePos.angle})`}
            filter="url(#shadowCarriage)"
          >
            {/* Forward Headlight Cone of Light */}
            <polygon
              points={`45,-14 200,-45 200,20`}
              fill="url(#headlightBeam)"
              className="pointer-events-none"
            />

            {/* Locomotive Chassis */}
            <rect
              x={-ENGINE_WIDTH / 2}
              y={-2}
              width={ENGINE_WIDTH}
              height={6}
              rx={3}
              fill="#142921"
            />

            {/* Front Cowcatcher / Pilot wedge */}
            <polygon
              points={`${ENGINE_WIDTH / 2},-2 ${ENGINE_WIDTH / 2 + 14},3 ${ENGINE_WIDTH / 2 - 4},3`}
              fill="#203B32"
            />

            {/* Wheels (3 heavy wheels for locomotive) */}
            {[-36, -4, 28].map((wx, i) => (
              <g key={`eng-wheel-${i}`} transform={`translate(${wx}, 4)`}>
                <circle cx={0} cy={0} r="8.5" fill="#142921" stroke="#8BB69A" strokeWidth="2.5" />
                <circle cx={0} cy={0} r="3" fill="#E3EEE5" />
                <line x1="-6" y1="0" x2="6" y2="0" stroke="#8BB69A" strokeWidth="1.2" className="animate-spin-wheel" />
                <line x1="0" y1="-6" x2="0" y2="6" stroke="#8BB69A" strokeWidth="1.2" className="animate-spin-wheel" />
              </g>
            ))}

            {/* Engine Main Body: Streamlined Forest Green Cab */}
            {/* Boiler section (Front) */}
            <rect
              x={-15}
              y={-30}
              width={ENGINE_WIDTH / 2 + 10}
              height={28}
              rx={6}
              fill="#203B32"
              stroke="#39745A"
              strokeWidth="2"
            />

            {/* Driver Cab (Rear) */}
            <rect
              x={-ENGINE_WIDTH / 2}
              y={-40}
              width={42}
              height={38}
              rx={7}
              fill="#1b332b"
              stroke="#8BB69A"
              strokeWidth="1.8"
            />

            {/* Driver Cab Window */}
            <rect
              x={-ENGINE_WIDTH / 2 + 8}
              y={-34}
              width={24}
              height={14}
              rx={3}
              fill="#FEF08A"
              opacity={0.85}
            />

            {/* Smokestack */}
            <rect
              x={22}
              y={-46}
              width={11}
              height={18}
              rx={2}
              fill="#142921"
              stroke="#8BB69A"
              strokeWidth="1.2"
            />
            {/* Smokestack rim cap */}
            <ellipse cx={27.5} cy={-46} rx={7} ry={2.5} fill="#39745A" />

            {/* Golden Headlamp */}
            <circle cx={ENGINE_WIDTH / 2 - 2} cy={-14} r="5" fill="#FEF08A" stroke="#203B32" strokeWidth="1.5" />

            {/* Steam Puffs ascending from Smokestack */}
            {isPlaying && !prefersReducedMotion && (
              <g transform="translate(27.5, -50)" className="pointer-events-none">
                <circle cx={-4} cy={-6} r="4.5" fill="#FFFFFF" opacity="0.7" className="animate-steam" />
                <circle cx={-12} cy={-16} r="6.5" fill="#FFFFFF" opacity="0.5" className="animate-steam" style={{ animationDelay: "0.4s" }} />
                <circle cx={-22} cy={-28} r="8.5" fill="#FFFFFF" opacity="0.3" className="animate-steam" style={{ animationDelay: "0.8s" }} />
              </g>
            )}

            {/* Engine Decal: MANASVI EXPRESS */}
            <text
              x={14}
              y={-14}
              textAnchor="middle"
              fill="#8BB69A"
              fontSize="7"
              fontFamily="'JetBrains Mono', monospace"
              fontWeight="bold"
              letterSpacing="0.8"
            >
              M-EXP
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive capability popover or indicator if a word is clicked */}
      {activeCarriage && (
        <div className="max-w-xl mx-auto mt-2 px-4 text-center animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#8BB69A] shadow-sm text-xs text-[#203B32]">
            <Sparkles className="w-3.5 h-3.5 text-[#39745A]" />
            <span className="font-bold">Focused Capability: {activeCarriage}</span>
            <span className="text-[#65766C]">· Powering AI algorithms & VLSI silicon implementations</span>
            <button
              onClick={() => setActiveCarriage(null)}
              className="ml-2 text-[#65766C] hover:text-[#203B32] font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
