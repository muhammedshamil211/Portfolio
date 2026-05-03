"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    text: "Shamil has a rare ability to blend high-end design aesthetics with robust MERN stack engineering. The results are simply cinematic.",
    author: "Creative Director"
  },
  {
    text: "The web applications he builds don't just work flawlessly—they feel alive. A true digital craftsman.",
    author: "Senior Engineer"
  }
];

export default function Testimonials() {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll(`.${styles.card}`);
    
    // Entrance Animation
    cards.forEach((card, index) => {
      const text = card.querySelector(`.${styles.text}`);
      const author = card.querySelector(`.${styles.author}`);
      
      gsap.fromTo(card,
        { opacity: 0, scale: 0.8, y: 100 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.5,
          ease: "expo.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          }
        }
      );

      // Subtle Float
      gsap.to(card, {
        y: -10,
        duration: 2 + index,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
  }, []);

  return (
    <section className={styles.testimonialsSection}>
      <div ref={containerRef} className="container">
        <h2 className={styles.sectionTitle}>What People Say</h2>
        <div className={styles.cardsGrid}>
          {testimonials.map((test, index) => (
            <div key={index} className={`test-card interactive ${styles.card}`}>
              <p className={styles.text}>"{test.text}"</p>
              <div className={styles.divider}></div>
              <p className={styles.author}>{test.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
