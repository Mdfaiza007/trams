import React from 'react';
import styles from '../styles/Hero.module.css';
import heroImg from '../assets/hero_image.png';

export default function Hero() {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className={styles.heroSection}>
      <div className={styles.container}>
        {/* Left text column */}
        <div className={`${styles.leftCol} reveal`}>
          <h1 className={styles.headline}>
            Tomorrow should be <br />
            better than <span className={styles.highlight}>today</span>
          </h1>
          <p className={styles.subtext}>
            Elementum offers specialized consulting, creative strategies, and digital expansion to accelerate your business growth. We align visual assets, strategic timelines, and user journeys so your brand can progress.
          </p>
          <div className={styles.ctaGroup}>
            <button onClick={() => handleScrollTo('newsletter')} className="btn btn-primary">
              Get Started
            </button>
            <button onClick={() => handleScrollTo('services')} className="btn btn-outline">
              Our Services
            </button>
          </div>
        </div>

        {/* Right image + decorations column */}
        <div className={`${styles.rightCol} reveal`}>
          {/* Pink Organic SVG Blob background */}
          <svg 
            viewBox="0 0 200 200" 
            xmlns="http://www.w3.org/2000/svg" 
            className={styles.blobBg}
          >
            <path 
              fill="#FFF0F0" 
              d="M45.7,-64.3C58.3,-55.9,67,-41.2,71.2,-25.2C75.4,-9.1,75.1,8.3,70.5,25.2C65.9,42.1,57,58.4,43.3,66.8C29.6,75.2,11.2,75.7,-5.7,73.5C-22.7,71.3,-38.2,66.4,-51,56.7C-63.7,47,-73.6,32.5,-77,16.4C-80.4,0.3,-77.3,-17.4,-69.3,-30.9C-61.3,-44.4,-48.5,-53.8,-35.1,-61.8C-21.7,-69.8,-7.8,-76.3,3.9,-75.4C15.6,-74.6,31.1,-72.7,45.7,-64.3Z" 
              transform="translate(100 100)" 
            />
          </svg>

          {/* Triangles */}
          <svg viewBox="0 0 100 100" className={`${styles.triangle} ${styles.tri1}`}>
            <polygon points="50,15 90,85 10,85" />
          </svg>
          <svg viewBox="0 0 100 100" className={`${styles.triangle} ${styles.tri2}`}>
            <polygon points="50,15 90,85 10,85" />
          </svg>
          <svg viewBox="0 0 100 100" className={`${styles.triangle} ${styles.tri3}`}>
            <polygon points="50,15 90,85 10,85" />
          </svg>

          {/* Masked hero image */}
          <div className={styles.imageWrapper}>
            <div className={styles.circleMask}>
              <img 
                src={heroImg} 
                alt="Elementum creative team working" 
                className={styles.heroImage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
