"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  // Helper to split text into character spans
  const SplitText = ({ text }) => {
    return text.split("").map((char, index) => (
      <span key={index} className="char" style={{ display: 'inline-block', whiteSpace: char === " " ? 'pre' : 'normal' }}>
        {char}
      </span>
    ));
  };

  useEffect(() => {
    const textBlocks = textRef.current.querySelectorAll('.reveal-line');
    
    // 1. "Scroll-Driven Life" Reveal Animation (Letters wake up as you scroll)
    textBlocks.forEach((line) => {
      const chars = line.querySelectorAll('.char');
      
      gsap.fromTo(chars, 
        { 
          opacity: 0.1,
          filter: "blur(8px)",
          y: 20,
          scale: 0.9,
          color: "rgba(255, 255, 255, 0.1)"
        },
        { 
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          scale: 1,
          color: "rgba(255, 255, 255, 1)",
          stagger: 0.1,
          scrollTrigger: {
            trigger: line,
            start: "top 85%",
            end: "top 45%",
            scrub: 1, // Smoothly tied to scroll
          }
        }
      );
    });

    // 2. Perpetual Floating Animation (The "Life" effect)
    gsap.to(textRef.current, {
      y: "+=15",
      x: "+=10",
      rotation: "+=0.5",
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // 3. Mouse Parallax Reactivity
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;

      gsap.to(textRef.current, {
        x: xPos,
        y: yPos,
        duration: 2,
        ease: "power2.out"
      });

      gsap.to(imageRef.current, {
        x: -xPos * 0.5,
        y: -yPos * 0.5,
        duration: 2,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Section Entry Parallax
    gsap.fromTo(sectionRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top 20%",
          scrub: true,
        }
      }
    );

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.aboutSection}>
      <div className={styles.container}>
        
        {/* Left Visual */}
        <div className={styles.leftVisual}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageContainer}>
              <img 
                ref={imageRef}
                src="/about_workspace_cinematic.png" 
                alt="Cinematic Workspace" 
                className={styles.aboutImg} 
              />
              <div className={styles.imageOverlay}></div>
            </div>
          </div>
        </div>

        {/* Right Story Content */}
        <div ref={textRef} className={styles.rightContent}>
          <h2 className={`${styles.heading} reveal-line`}>
            <SplitText text="Engineering high-conversion digital journeys." />
          </h2>
          
          <div className={styles.bodyText}>
            <p className="reveal-line">
              <SplitText text="I am a MERN Stack Specialist dedicated to transforming complex business requirements into seamless, cinematic web experiences." />
            </p>
            <p className="reveal-line" style={{ marginTop: '1.5rem' }}>
              <SplitText text="My approach combines robust full-stack engineering with high-end artistic direction. I don't just build websites; I build scalable digital assets that help businesses grow and stand out in a crowded market." />
            </p>
          </div>

          <div className={styles.experienceGrid}>
            <div className={`${styles.expBlock} reveal-line`}>
              <h3 style={{ color: 'rgba(255,255,255,0.9)' }}>Background</h3>
              <p><SplitText text="Full-Stack Specialization" /></p>
              <span style={{ fontSize: '12px', opacity: 0.6 }}>Expertise in React, Node, and MongoDB</span>
            </div>
            <div className={`${styles.expBlock} reveal-line`}>
              <h3 style={{ color: 'rgba(255,255,255,0.9)' }}>Professional Track</h3>
              <p><SplitText text="MERN Engineer @ XpertX" /></p>
              <span style={{ fontSize: '12px', opacity: 0.6 }}>High-performance application development</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
