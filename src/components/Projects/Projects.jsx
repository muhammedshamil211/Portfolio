"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Projects.module.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "HappyMiles Tours",
    category: "Full-Stack Enterprise",
    image: "/happymiles.png",
    link: "https://my-happymiles-project.vercel.app/",
    description: "A robust enterprise-level tour management system designed to scale travel businesses. Features secure role-based access control, advanced booking logistics, and a high-performance administrative engine for seamless operations.",
    tags: ["MERN Stack", "Enterprise Auth", "Scalable Architecture", "Admin Suite"]
  },
  {
    id: 2,
    title: "Wedding Memory",
    category: "Luxury Event Platform",
    image: "/wedding.png",
    link: "https://wedding-site-three-gamma.vercel.app/",
    description: "A premium event-sharing ecosystem focused on high-end guest engagement. Built with real-time media processing and a moderated social discovery engine, providing clients with a luxury digital companion for their most important moments.",
    tags: ["Real-time Media", "Cloudinary", "UX Design", "Engagement Engine"]
  },
  {
    id: 3,
    title: "Shoppy Online",
    category: "High-Performance E-Com",
    image: "/shoppy.png",
    link: "https://shoppy-online-store-phi.vercel.app/",
    description: "Optimized e-commerce infrastructure engineered for speed and conversion. Implements an optimistic UI for instant feedback, personalized product discovery, and a secure, low-friction checkout experience that maximizes sales.",
    tags: ["Conversion Focused", "Redux", "Optimistic UI", "Secure Checkout"]
  }
];

export default function Projects() {
  const containerRef = useRef(null);
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (id) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll('.project-card');
    const totalCards = cards.length;

    // Initial State: Stacked and hidden except the first one
    gsap.set(cards, {
      xPercent: -50,
      yPercent: -50,
      y: "100vh",
      opacity: 0,
      scale: 0.9,
      rotateX: -20
    });

    // Master Timeline: Pin the entire section while cards stack
    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: `+=${totalCards * 150}%`, // Longer scroll for smoother feel
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      }
    });

    cards.forEach((card, index) => {
      // Entrance Animation
      masterTl.to(card, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        duration: 1.2,
        ease: "power3.out"
      }, index * 1.5); // Staggered start

      // Depth Effect for cards being covered
      if (index > 0) {
        for (let i = 0; i < index; i++) {
          masterTl.to(cards[i], {
            scale: 1 - (index - i) * 0.05, // Slight scale down
            y: -(index - i) * 40, // More pronounced lift
            opacity: 1 - (index - i) * 0.15, // Subtle fade
            filter: `blur(${(index - i) * 1}px)`, // Subtle blur
            duration: 1,
            ease: "power2.inOut"
          }, index * 1.5);
        }
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section id="projects" ref={containerRef} className={styles.projectsSection}>
      <div className={styles.header}>
        <h2>Strategic Solutions</h2>
        <p>Delivering Business Value Through Engineering</p>
      </div>

      <div className={styles.cardsContainer}>
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={`project-card interactive ${styles.projectCard} ${flippedCards[project.id] ? styles.isFlipped : ''}`}
            style={{ zIndex: index + 1 }}
          >
            <div className={styles.cardInner}>
              {/* Front Side */}
              <div className={styles.cardFront}>
                <div className={styles.cardFrame}>
                  <div className={styles.imageWrapper}>
                    <div
                      className={`project-img ${styles.projectImage}`}
                      style={{ backgroundImage: `url(${project.image})` }}
                    ></div>
                    <div className={styles.overlay}></div>
                  </div>

                  <div className={`project-content ${styles.projectContent}`}>
                    <span className={styles.category}>{project.category}</span>
                    <h3 className={styles.title}>{project.title}</h3>
                    <button
                      className={styles.detailsBtn}
                      onClick={() => toggleFlip(project.id)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>

              {/* Back Side */}
              <div className={styles.cardBack}>
                <div className={styles.cardFrame}>
                  <div className={styles.backContent}>
                    <h3 className={styles.backTitle}>{project.title}</h3>
                    <p className={styles.description}>{project.description}</p>

                    <div className={styles.techStack}>
                      {project.tags.map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                      ))}
                    </div>

                    <div className={styles.backActions}>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.liveLink}
                      >
                        Live Demo
                      </a>
                      <button
                        className={styles.closeBtn}
                        onClick={() => toggleFlip(project.id)}
                      >
                        Back
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
