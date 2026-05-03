"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2, // slight lag for cinematic feel
        ease: "power2.out"
      });
    };

    const onMouseDown = () => gsap.to(cursor, { scale: 0.8, duration: 0.1 });
    const onMouseUp = () => gsap.to(cursor, { scale: isHovering ? 1 : 1, duration: 0.1 });

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    // Interactive element detection
    const handleMouseOver = (e) => {
      if (e.target.closest("a, button, input, textarea, .interactive")) {
        setIsHovering(true);
        gsap.to(cursor, {
          width: 72,
          height: 72,
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(4px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          duration: 0.4,
          ease: "power3.out"
        });
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest("a, button, input, textarea, .interactive")) {
        setIsHovering(false);
        gsap.to(cursor, {
          width: 14,
          height: 14,
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "none",
          border: "none",
          duration: 0.4,
          ease: "power3.out"
        });
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, [isHovering]);

  return (
    <div
      ref={cursorRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "14px",
        height: "14px",
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: 9999,
        transform: "translate(-50%, -50%)",
        boxShadow: "0 0 20px rgba(255, 255, 255, 0.5)",
      }}
    />
  );
}
