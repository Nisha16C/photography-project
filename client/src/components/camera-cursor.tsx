import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CameraCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Very responsive spring so it feels immediate like a native cursor without lag
  const springConfig = { damping: 28, stiffness: 600, mass: 0.15 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    // Detect hover over clickable elements
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInteractive = Boolean(
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[role='button']") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest("select") ||
        target.closest(".cursor-pointer") ||
        target.classList.contains("cursor-pointer")
      );

      setIsHovered(isInteractive);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isVisible, mouseX, mouseY]);

  if (isTouchDevice || !isVisible) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[2147483647] overflow-hidden select-none">
      {/* EXACTLY ONE Unified Camera Cursor */}
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      >
        <motion.div
          animate={{
            scale: isClicked ? 0.8 : isHovered ? 1.3 : 1,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="relative flex items-center justify-center"
        >
          {/* Viewfinder corner brackets on hover */}
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute -inset-2.5 flex items-center justify-center pointer-events-none"
            >
              <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[hsl(38,92%,58%)]" />
              <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[hsl(38,92%,58%)]" />
              <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[hsl(38,92%,58%)]" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[hsl(38,92%,58%)]" />
            </motion.div>
          )}

          {/* Golden Camera SVG Icon */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`transition-all duration-200 ${
              isHovered
                ? "drop-shadow-[0_0_12px_rgba(212,175,55,0.7)]"
                : "drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
            }`}
          >
            {/* Camera Body */}
            <path
              d="M14.5 4H9.5L7 7H4C2.89543 7 2 7.89543 2 9V18C2 19.1046 2.89543 20 4 20H20C21.1046 20 22 19.1046 22 18V9C22 7.89543 21.1046 7 20 7H17L14.5 4Z"
              fill="rgba(10, 10, 10, 0.92)"
              stroke={isHovered ? "hsl(48, 100%, 65%)" : "hsl(38, 92%, 58%)"}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Lens Outer Ring */}
            <circle
              cx="12"
              cy="13.5"
              r="3.8"
              stroke={isHovered ? "hsl(48, 100%, 75%)" : "hsl(38, 92%, 58%)"}
              strokeWidth="1.5"
              fill={isHovered ? "rgba(212, 175, 55, 0.35)" : "rgba(212, 175, 55, 0.18)"}
            />
            {/* Center Focus Dot */}
            <circle
              cx="12"
              cy="13.5"
              r="1.2"
              fill={isHovered ? "hsl(48, 100%, 75%)" : "hsl(38, 92%, 58%)"}
            />
            {/* Shutter Button */}
            <circle cx="18" cy="9.5" r="1.1" fill="hsl(38, 92%, 58%)" />
          </svg>

          {/* Shutter Click Flash effect on mouse click */}
          {isClicked && (
            <motion.div
              initial={{ scale: 0.3, opacity: 1 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute w-8 h-8 rounded-full bg-[hsl(48,100%,80%)] blur-xs pointer-events-none"
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
