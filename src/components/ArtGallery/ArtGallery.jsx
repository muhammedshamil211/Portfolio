"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './ArtGallery.module.css';

const artworks = [
  { id: 1, title: "Celestial Voyage", image: "/art1.png" },
  { id: 2, title: "Neon Geometry", image: "/art2.png" },
  { id: 3, title: "Techno City", image: "/art3.png" },
  { id: 4, title: "Misty Serenity", image: "/art4.png" },
  { id: 5, title: "Cyber Gaze", image: "/art5.png" },
  { id: 6, title: "Brutalist Form", image: "/art6.png" },
];

export default function ArtGallery() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const proxy = useRef({ x: 0, targetX: 0, velocity: 0 });
  const isDragging = useRef(false);
  const lastX = useRef(0);
  const [selectedImage, setSelectedImage] = React.useState(null);
  const modalRef = useRef(null);

  useEffect(() => {
    const cards = gsap.utils.toArray(`.${styles.card}`);
    const numCards = cards.length;

    const updatePosition = () => {
      // Interaction Physics
      if (!isDragging.current) {
        proxy.current.velocity *= 0.95;
        proxy.current.targetX += proxy.current.velocity;
      }
      proxy.current.x += (proxy.current.targetX - proxy.current.x) * 0.15;

      const viewportWidth = window.innerWidth;

      // Integral Displacement Logic for Perfect Steps
      cards.forEach((card, i) => {
        const baseProgress = i / numCards;
        const scrollProgress = proxy.current.x / 2000;

        let p = (baseProgress + scrollProgress) % 1;
        if (p < 0) p += 1;

        const weight = 1.0 + Math.sin(p * Math.PI * 2 - Math.PI / 2) * 0.65;
        const displacement = -(0.65 / (Math.PI * 2)) * Math.cos(p * Math.PI * 2 - Math.PI / 2);
        const finalX = (p + displacement) * viewportWidth;

        gsap.set(card, {
          x: finalX,
          scale: weight,
          opacity: gsap.utils.clamp(0.2, 1, weight - 0.1),
          zIndex: Math.round(weight * 100),
        });
      });
    };

    // Interaction handling
    const onWheel = (e) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      proxy.current.targetX -= delta * 1.5;
      proxy.current.velocity = -delta * 0.5;
    };

    const onMouseDown = (e) => {
      isDragging.current = true;
      lastX.current = e.clientX;
    };

    const onMouseMove = (e) => {
      if (!isDragging.current) return;
      const delta = e.clientX - lastX.current;
      proxy.current.targetX += delta;
      proxy.current.x += delta;
      proxy.current.velocity = delta * 2;
      lastX.current = e.clientX;
    };

    const onMouseUp = () => {
      isDragging.current = false;
    };

    const onTouchStart = (e) => {
      isDragging.current = true;
      lastX.current = e.touches[0].clientX;
    };

    const onTouchMove = (e) => {
      if (!isDragging.current) return;
      const delta = e.touches[0].clientX - lastX.current;
      proxy.current.targetX += delta;
      proxy.current.x += delta;
      proxy.current.velocity = delta * 2;
      lastX.current = e.touches[0].clientX;
    };

    gsap.ticker.add(updatePosition);

    const container = containerRef.current;
    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onMouseUp);

    return () => {
      gsap.ticker.remove(updatePosition);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
    };
  }, []);

  const openPopup = (img) => {
    setSelectedImage(img);
    gsap.to(modalRef.current, {
      opacity: 1,
      pointerEvents: 'auto',
      duration: 0.4,
      ease: 'power2.out'
    });
  };

  const closePopup = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      pointerEvents: 'none',
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => setSelectedImage(null)
    });
  };

  return (
    <section id="art-gallery" className={styles.gallerySection} ref={containerRef}>
      <div className={styles.fadeLeft}></div>
      <div className={styles.fadeRight}></div>

      <div className={styles.carouselContainer}>
        <div className={styles.track} ref={trackRef}>
          {artworks.map((art, index) => (
            <div 
              key={`${art.id}-${index}`} 
              className={styles.card}
              onClick={() => openPopup(art.image)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.imageWrapper}>
                <img src={art.image} alt={art.title} />
              </div>
              <div className={styles.cardTitle}>{art.title}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.header}>
        <h2>Art Gallery</h2>
        <p>Created by Shamil Muhammed — MERN Stack Developer</p>
      </div>

      {/* Modal Popup */}
      <div 
        ref={modalRef} 
        className={styles.modalOverlay} 
        onClick={closePopup}
        style={{ opacity: 0, pointerEvents: 'none' }}
      >
        <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
          <button className={styles.closeBtn} onClick={closePopup}>&times;</button>
          {selectedImage && (
            <img src={selectedImage} alt="Enlarged Artwork" className={styles.modalImage} />
          )}
        </div>
      </div>
    </section>
  );
}
