import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoText}>SHAMIL</span>
          <span className={styles.dot}>.</span>
        </div>
        <div className={styles.links}>
          <a href="#home" className={styles.link}>Home</a>
          <a href="#about" className={styles.link}>About</a>
          <a href="#projects" className={styles.link}>Projects</a>
          <a href="#contact" className={styles.link}>Contact</a>
        </div>
        <div className={styles.cta}>
          <button className={styles.resumeBtn}>Resume</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
