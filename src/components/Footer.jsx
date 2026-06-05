import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const companyLinks = [
    { label: 'About Us', targetId: 'testimonials' },
    { label: 'Our Services', targetId: 'services' },
    { label: 'Work Process', targetId: 'progress' }
  ];

  const policyLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Guidelines', href: '#' }
  ];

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
    <footer className={styles.footerSection}>
      <div className={styles.container}>
        
        {/* Main 4-column Grid */}
        <div className={`${styles.grid} reveal`}>
          
          {/* Column 1: Company Logo & Info */}
          <div className={styles.companyCol}>
            <a onClick={handleScrollToTop} className={styles.logo}>
              <span className={styles.logoDot}></span>
              Elementum
            </a>
            <p className={styles.desc}>
              Designing visual assets and strategic frameworks to accelerate business trajectories. Tomorrow should be better than today.
            </p>
          </div>

          {/* Column 2: Terms & Policies */}
          <div>
            <h4 className={styles.colTitle}>Company</h4>
            <ul className={styles.linkList}>
              {companyLinks.map((link, idx) => (
                <li key={idx} className={styles.linkItem}>
                  <a onClick={() => handleScrollTo(link.targetId)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Terms & Policies */}
          <div>
            <h4 className={styles.colTitle}>Policies</h4>
            <ul className={styles.linkList}>
              {policyLinks.map((link, idx) => (
                <li key={idx} className={styles.linkItem}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Follow Us & Socials */}
          <div>
            <h4 className={styles.colTitle}>Follow Us</h4>
            <div className={styles.socialsGrid}>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Follow on Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Follow on LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Follow on Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Follow on Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 5: Address Info */}
          <div>
            <h4 className={styles.colTitle}>HQ Office</h4>
            <div className={styles.addressList}>
              <div className={styles.addressItem}>
                <MapPin size={20} className={styles.icon} />
                <span className={styles.addressText}>102 Innovation Drive, Suite 400, San Francisco, CA 94107</span>
              </div>
              <div className={styles.addressItem}>
                <Mail size={20} className={styles.icon} />
                <a href="mailto:info@elementum.com" className={`${styles.addressText} ${styles.linkItem}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  info@elementum.com
                </a>
              </div>
              <div className={styles.addressItem}>
                <Phone size={20} className={styles.icon} />
                <span className={styles.addressText}>+1 (555) 234-5678</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Footer Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Elementum. All rights reserved.
          </p>
          <p className={styles.designerTag}>
            Designed by{' '}
            <a href="https://elementum.com" target="_blank" rel="noopener noreferrer" className={styles.designerLink}>
              Elementum Partners
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}
