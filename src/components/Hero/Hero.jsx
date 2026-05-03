"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Hero.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero({ isLoaded }) {
  const heroRef = useRef(null);
  const leftContentRef = useRef(null);
  const rightVisualRef = useRef(null);
  const headlineRef = useRef(null);

  const ctaRef = useRef(null);

  const [isCinematicActive, setIsCinematicActive] = useState(false);

  // Typewriter logic for Eyebrow
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ["Full-Stack Engineer", "MERN Specialist", "UI/UX Developer"];

  useEffect(() => {
    if (!isLoaded) return;

    let handleType = setTimeout(() => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setDisplayText(isDeleting 
        ? fullText.substring(0, displayText.length - 1) 
        : fullText.substring(0, displayText.length + 1)
      );

      setTypingSpeed(isDeleting ? 80 : 150);

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(handleType);
  }, [displayText, isDeleting, loopNum, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;

    // Headline stagger reveal
    const words = headlineRef.current.querySelectorAll('.word');
    gsap.fromTo(words,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.2 }
    );

    // Other left content fade in (excluding eyebrow which is now dynamic)
    const elements = leftContentRef.current.querySelectorAll('.fade-in');
    gsap.fromTo(elements,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.8,
        onComplete: () => setIsCinematicActive(true)
      }
    );
  }, [isLoaded]);

  useEffect(() => {
    if (!isCinematicActive) return;

    // Ensure positions are correct after reveal
    ScrollTrigger.refresh();

    // Scroll parallax effect
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ctaRef.current,
        start: "bottom bottom",
        end: "+=100%", // Synchronized for a perfect transition to About
        scrub: 1.5,
        pin: heroRef.current,
        pinSpacing: false,
      }
    });

    tl.to(leftContentRef.current, {
      opacity: 0,
      scale: 4,
      filter: "blur(30px)",
      ease: "power2.inOut"
    }, 0)
      .to(rightVisualRef.current, {
        scale: 6,
        opacity: 0,
        filter: "blur(40px)",
        ease: "power2.inOut"
      }, 0)
      .set(heroRef.current, { pointerEvents: "none" }); // Prevent blocking About section clicks

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
    };
  }, [isCinematicActive]);

  return (
    <section ref={heroRef} className={styles.heroSection}>
      <div className={styles.gridContainer}>

        {/* Left Content */}
        <div ref={leftContentRef} className={styles.leftColumn}>
          <div className={styles.eyebrow}>
            {displayText}
            <span className={styles.cursor}></span>
          </div>

          <h1 ref={headlineRef} className={styles.headline}>
            <span className="word">SCALABLE</span><br />
            <span className="word">MERN</span> <span className="word">SOLUTIONS</span><br />
            <span className="word">FOR</span> <span className="word">MODERN</span><br />
            <span className="word">BUSINESSES</span>
          </h1>

          <p className={`${styles.subtext} fade-in`}>
            Building high-performance web applications that bridge the gap between engineering excellence and cinematic design.
          </p>

          <div ref={ctaRef} className={`${styles.ctaGroup} fade-in`}>
            <a href="#projects" className={`interactive ${styles.primaryBtn}`}>
              Start Your Project
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div ref={rightVisualRef} className={styles.rightColumn}>
          <div className={styles.portraitContainer}>
            <div className={styles.portraitFrame}>
              <img src="/shamil.png" alt="Shamil Muhammed" className={styles.portraitImg} />
              <div className={styles.portraitOverlay}></div>
            </div>
            <div className={styles.hologramRing1}></div>
            <div className={styles.hologramRing2}></div>
          </div>
        </div>

      </div>
    </section>
  );
}
