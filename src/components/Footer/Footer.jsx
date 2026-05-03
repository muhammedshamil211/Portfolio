import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Footer.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const fadeOverlay = footerRef.current.querySelector('.deep-black-fade');
    
    gsap.fromTo(fadeOverlay,
      { opacity: 0 },
      {
        opacity: 1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <footer id="contact" ref={footerRef} className={styles.footerSection}>
      <div className={`deep-black-fade ${styles.deepFade}`}></div>
      
      <div className={styles.container}>
        <div className={styles.contactWrapper}>
          <h2 className={styles.title}>
            LET’S CREATE<br/>SOMETHING<br/>UNFORGETTABLE
          </h2>
          
          <form className={styles.form}>
            <input 
              type="text" 
              name="name"
              placeholder="Your Name" 
              required
              className={`interactive ${styles.input}`}
            />
            <input 
              type="email" 
              name="email"
              placeholder="Your Email" 
              required
              className={`interactive ${styles.input}`}
            />
            <textarea 
              name="message"
              placeholder="Your Message" 
              required
              className={`interactive ${styles.input} ${styles.textarea}`}
              rows={4}
            />
            <button 
              type="submit" 
              className={`interactive ${styles.submitBtn}`}
            >
              Send Message
            </button>
          </form>
        </div>

        <div className={styles.footerBottom}>
          <p>Designed with emotion, motion, and code.</p>
          <div className={styles.socialLinks}>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="interactive">LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="interactive">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
