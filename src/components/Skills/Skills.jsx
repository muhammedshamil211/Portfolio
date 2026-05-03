"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import styles from "./Skills.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

export default function Skills() {
  const containerRef = useRef(null);
  const focusZoneRef = useRef(null);
  const [activeSkill, setActiveSkill] = useState(null);

  const skillsData = [
    { name: "HTML", icon: "html", x: 15, y: 25, depth: 1.1, level: 95, desc: "Semantic structure & SEO best practices." },
    { name: "CSS", icon: "css", x: 25, y: 45, depth: 0.9, level: 95, desc: "Modern layouts with Flexbox and Grid." },
    { name: "Bootstrap", icon: "bootstrap", x: 35, y: 15, depth: 1.2, level: 100, desc: "Rapid responsive UI prototyping." },
    { name: "Tailwind", icon: "tailwind", x: 10, y: 65, depth: 0.8, level: 90, desc: "Utility-first CSS for efficient styling." },
    { name: "React", icon: "react", x: 45, y: 35, depth: 1.5, level: 80, desc: "Component-based architecture & hooks." },
    { name: "Node.js", icon: "nodejs", x: 65, y: 20, depth: 1.3, level: 80, desc: "Scalable server-side applications." },
    { name: "Express", icon: "express", x: 75, y: 45, depth: 1, level: 90, desc: "Efficient routing and middleware." },
    { name: "MongoDB", icon: "mongodb", x: 55, y: 65, depth: 1.4, level: 80, desc: "Flexible NoSQL database management." },
    { name: "Vercel", icon: "vercel", x: 85, y: 25, depth: 0.9, level: 85, desc: "High-performance deployment & hosting." },
    { name: "Git", icon: "git", x: 90, y: 60, depth: 1.1, level: 85, desc: "Version control and branching strategies." },
    { name: "GitHub", icon: "github", x: 70, y: 80, depth: 1.2, level: 90, desc: "Collaborative development workflow." },
    { name: "Canva", icon: "canva", x: 30, y: 85, depth: 0.8, level: 90, desc: "Creative visual design & asset creation." },
    { name: "Postman", icon: "postman", x: 50, y: 10, depth: 1, level: 85, desc: "API testing and documentation." },
    { name: "Antigravity", icon: "bot", x: 50, y: 50, depth: 2, level: 100, desc: "AI-powered coding & design partner." },
  ];

  const getIconUrl = (icon) => {
    if (icon === 'bot') return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg';
    if (icon === 'postman') return 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg';
    if (icon === 'canva') return 'https://www.vectorlogo.zone/logos/canva/canva-icon.svg';
    return `https://skillicons.dev/icons?i=${icon}`;
  };

  useEffect(() => {
    const nodes = containerRef.current.querySelectorAll(`.${styles.skillNode}`);
    const velocities = Array.from(nodes).map(() => ({
      x: (Math.random() - 0.5) * 0.1, // Glacial speed
      y: (Math.random() - 0.5) * 0.1  // Glacial speed
    }));

    let animationFrameId;

    const updatePhysics = () => {
      const containerRect = containerRef.current.getBoundingClientRect();
      const focusRect = focusZoneRef.current.getBoundingClientRect();

      nodes.forEach((node, i) => {
        if (Draggable.get(node)?.isDragging) return;

        let x = gsap.getProperty(node, "x") || 0;
        let y = gsap.getProperty(node, "y") || 0;
        const rect = node.getBoundingClientRect();

        // Bounce off container walls
        if (rect.left <= containerRect.left) velocities[i].x = Math.abs(velocities[i].x);
        if (rect.right >= containerRect.right) velocities[i].x = -Math.abs(velocities[i].x);
        if (rect.top <= containerRect.top) velocities[i].y = Math.abs(velocities[i].y);
        if (rect.bottom >= containerRect.bottom) velocities[i].y = -Math.abs(velocities[i].y);

        // Restricted Area: Bounce away from the Top-Center Basketball Hoop
        const nodeCenterX = rect.left + rect.width / 2;
        const nodeCenterY = rect.top + rect.height / 2;
        const focusCenterX = focusRect.left + focusRect.width / 2;
        const focusCenterY = focusRect.top + focusRect.height / 2;

        const dist = Math.sqrt(Math.pow(nodeCenterX - focusCenterX, 2) + Math.pow(nodeCenterY - focusCenterY, 2));
        const minDist = 135; // Repulsion radius

        if (dist < minDist) {
          const angle = Math.atan2(nodeCenterY - focusCenterY, nodeCenterX - focusCenterX);
          velocities[i].x = Math.cos(angle) * 0.3; // Barely perceptible push
          velocities[i].y = Math.sin(angle) * 0.3;
        }

        gsap.set(node, {
          x: x + velocities[i].x,
          y: y + velocities[i].y
        });
      });

      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    animationFrameId = requestAnimationFrame(updatePhysics);

    nodes.forEach((node, i) => {
      Draggable.create(node, {
        type: "x,y",
        bounds: containerRef.current,
        onDrag: function () {
          if (this.hitTest(focusZoneRef.current, "50%")) {
            const skillIndex = parseInt(this.target.getAttribute('data-index'));
            setActiveSkill(skillsData[skillIndex]);
          }
        },
        onRelease: function () {
          velocities[i].x = (Math.random() - 0.5) * 0.3; // Glacial release
          velocities[i].y = (Math.random() - 0.5) * 0.3;
        }
      });
    });

    // Cinematic Zoom-In Entrance (About -> Skills)
    gsap.fromTo(containerRef.current,
      { scale: 0.5, opacity: 0, filter: "blur(20px)" },
      {
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "top 40%",
          scrub: 1.2
        }
      }
    );

    // Cinematic Zoom-Out Transition (Starts later for better playability)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#projects h2",
        start: "top 20%", // Delayed start
        end: "top 0%",
        scrub: 1.5,
      }
    });

    tl.to(containerRef.current, {
      scale: 3,
      opacity: 0,
      filter: "blur(50px)",
      ease: "power2.inOut"
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      Draggable.get(`.${styles.skillNode}`)?.forEach(d => d.kill());
    };
  }, []);

  const progressBarRef = useRef(null);

  useEffect(() => {
    if (activeSkill && progressBarRef.current) {
      gsap.fromTo(progressBarRef.current,
        { width: "0%" },
        { width: `${activeSkill.level}%`, duration: 1.2, ease: "power2.out" }
      );
    }
  }, [activeSkill]);

  // Auto-close popup after 4 seconds
  useEffect(() => {
    if (activeSkill) {
      const timer = setTimeout(() => {
        setActiveSkill(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [activeSkill]);

  return (
    <section id="skills" className={styles.skillsSection}>
      <h2 className={styles.sectionTitle}>Creative Constellation</h2>

      <div ref={containerRef} className={styles.constellationContainer}>
        {/* Centered 3D Basketball Hoop */}
        <div ref={focusZoneRef} className={styles.focusZone}>
          <svg className={styles.hoopSvg} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="rimGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF8800" />
                <stop offset="50%" stopColor="#FF4400" />
                <stop offset="100%" stopColor="#FF8800" />
              </linearGradient>
            </defs>

            {/* Backboard (Transparent Glass) */}
            <rect x="40" y="20" width="120" height="90" rx="8" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            <rect x="75" y="45" width="50" height="40" rx="2" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />

            {/* Support Arches */}
            <path d="M90 110 L100 100 L110 110" stroke="#FF6600" strokeWidth="4" strokeLinecap="round" />

            {/* Net (Deep 3D Structure) */}
            <path d="M70 125 L80 170 L100 185 L120 170 L130 125" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="6 4" />
            <path d="M85 125 L92 175 L108 175 L115 125" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeDasharray="6 4" />
            <path d="M70 140 H130" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <path d="M75 160 H125" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

            {/* Back Rim (Perspective) */}
            <path d="M65 118 A35 12 0 0 1 135 118" stroke="#CC4400" strokeWidth="4" />

            {/* Front Rim (Top layer) */}
            <path d="M65 118 A35 12 0 0 0 135 118" stroke="url(#rimGradient)" strokeWidth="5" strokeLinecap="round" />

            {/* Glow for Front Rim */}
            <path d="M65 118 A35 12 0 0 0 135 118" stroke="#FF6600" strokeWidth="10" opacity="0.1" />
          </svg>
          <span className={styles.focusLabel}>Skill Hoops</span>
        </div>

        {skillsData.map((skill, index) => (
          <div
            key={index}
            className={styles.skillNode}
            data-depth={skill.depth}
            data-index={index}
            style={{
              left: `${skill.x}%`,
              top: `${skill.y}%`,
              zIndex: Math.round(skill.depth * 10)
            }}
          >
            <img
              src={getIconUrl(skill.icon)}
              alt={skill.name}
              className={styles.icon}
              loading="lazy"
            />
            <span className={styles.skillName}>{skill.name}</span>
          </div>
        ))}
      </div>

      {/* Interactive Info Popup */}
      {activeSkill && (
        <>
          <div className={styles.popupOverlay} onClick={() => setActiveSkill(null)} />
          <div className={styles.skillPopup}>
            <img
              src={getIconUrl(activeSkill.icon)}
              alt={activeSkill.name}
              className={styles.popupIcon}
            />
            <h3 className={styles.popupTitle}>{activeSkill.name}</h3>
            <p className={styles.popupDesc}>{activeSkill.desc}</p>

            <div className={styles.progressWrapper}>
              <div className={styles.progressHeader}>
                <span className={styles.progressLabel}>Proficiency</span>
                <span className={styles.percentage}>{activeSkill.level}%</span>
              </div>
              <div className={styles.progressContainer}>
                <div
                  ref={progressBarRef}
                  className={styles.progressBar}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
