import React, { useEffect, useState } from "react";

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailerPos, setTrailerPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isProject, setIsProject] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    // Check touch device or reduced motion
    const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hasTouch || prefersReducedMotion || window.innerWidth < 768) {
      setIsTouchDevice(true);
      return;
    }
    setIsTouchDevice(false);

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check if hovering over clickable or button
      const interactive = target.closest("button, a, input, textarea, select, [role='button']");
      setIsPointer(Boolean(interactive));

      // Check if hovering over project card
      const projectCard = target.closest("[data-project-card='true']");
      setIsProject(Boolean(projectCard));
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [isVisible]);

  // Smooth lerp for trailing circle
  useEffect(() => {
    if (isTouchDevice) return;

    let animId: number;
    const lerp = () => {
      setTrailerPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      animId = requestAnimationFrame(lerp);
    };
    animId = requestAnimationFrame(lerp);
    return () => cancelAnimationFrame(animId);
  }, [pos, isTouchDevice]);

  if (isTouchDevice || !isVisible) {
    return null;
  }

  return (
    <>
      {/* Central small dot */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#203B32] transition-[width,height,opacity] duration-150"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          width: isProject ? "0px" : isPointer ? "4px" : "6px",
          height: isProject ? "0px" : isPointer ? "4px" : "6px",
        }}
      />

      {/* Trailing follower circle */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out flex items-center justify-center font-bold font-mono ${
          isProject
            ? "w-14 h-14 bg-[#203B32] text-[#F7F8F3] border-[#39745A] text-[10px] tracking-wider shadow-md"
            : isPointer
            ? "w-10 h-10 bg-[#39745A]/15 border-[#39745A] scale-110"
            : "w-8 h-8 bg-transparent border-[#8BB69A]/70"
        }`}
        style={{
          transform: `translate3d(${trailerPos.x}px, ${trailerPos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {isProject && <span>VIEW</span>}
      </div>
    </>
  );
};
