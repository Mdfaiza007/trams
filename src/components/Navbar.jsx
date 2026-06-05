import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { label: 'Home', targetId: 'hero' },
    { label: 'Progress', targetId: 'progress' },
    { label: 'Services', targetId: 'services' },
    { label: 'Testimonials', targetId: 'testimonials' },
  ];

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          {/* Logo */}
          <a onClick={() => handleScrollTo('hero')} className={styles.logo}>
            <span className={styles.logoDot}></span>
            Elementum
          </a>

          {/* Desktop Nav Links */}
          <ul className={styles.navLinks}>
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <a 
                  onClick={() => handleScrollTo(item.targetId)} 
                  className={styles.navLink}
                  style={{ cursor: 'pointer' }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Contact Button Desktop */}
          <div className={styles.actions}>
            <a onClick={() => handleScrollTo('newsletter')} className={styles.contactBtn} style={{ cursor: 'pointer' }}>
              Contact Us
            </a>
          </div>

          {/* Hamburger Menu Icon */}
          <button 
            className={styles.menuBtn} 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Drawer Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileNavLinks}>
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <a 
                onClick={() => handleScrollTo(item.targetId)} 
                className={styles.mobileNavLink}
                style={{ cursor: 'pointer' }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a 
          onClick={() => handleScrollTo('newsletter')} 
          className={`${styles.contactBtn} ${styles.mobileContactBtn}`}
          style={{ cursor: 'pointer' }}
        >
          Contact Us
        </a>
      </div>
    </>
  );
}
