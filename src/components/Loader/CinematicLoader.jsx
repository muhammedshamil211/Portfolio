"use client";

import { useEffect, useRef, useState } from "react";
import { createTimeline } from "animejs";
import styles from "./CinematicLoader.module.css";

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
    <div ref={containerRef} className={styles.loaderContainer}>
      <div ref={textRef} className={styles.loaderText}>
        Entering the Experience
      </div>
    </div>
  );
}
