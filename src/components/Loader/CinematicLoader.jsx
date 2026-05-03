"use client";

import { useEffect, useRef, useState } from "react";
import { createTimeline } from "animejs";

export default function CinematicLoader({ onComplete }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    // Particle animation (simple simulation)
    const tl = createTimeline({
      defaults: {
        easing: "easeInOutSine"
      },
      onComplete: () => {
        setIsVisible(false);
        document.body.style.overflow = "";
        if (onComplete) onComplete();
      }
    });

    // Text letter by letter
    if (textRef.current) {
      textRef.current.innerHTML = textRef.current.textContent.replace(
        /\S/g,
        "<span class='letter' style='display:inline-block; opacity:0; transform:translateY(20px)'>$&</span>"
      );

      tl.add(textRef.current.querySelectorAll('.letter'), {
        opacity: [0, 0.72],
        translateY: [20, 0],
        duration: 1200,
        delay: (el, i) => i * 50,
        easing: "easeOutExpo"
      })
      .add(containerRef.current, {
        scale: [1, 1.08],
        duration: 2000,
        easing: "linear"
      }, 0) // Zoom background subtly
      .add(containerRef.current, {
        opacity: 0,
        duration: 800,
        easing: "easeInQuad"
      }, "+=600"); // Transition to hero
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#02040A", // Pure cinematic black
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10000,
        pointerEvents: "none"
      }}
    >
      <div
        ref={textRef}
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "18px",
          letterSpacing: "0.4em",
          textTransform: "uppercase",
          color: "#fff",
          opacity: 0.72
        }}
      >
        Entering the Experience
      </div>
    </div>
  );
}
