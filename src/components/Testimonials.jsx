import React from 'react';
import { Star } from 'lucide-react';
import styles from '../styles/Testimonials.module.css';
import avatarMain from '../assets/avatar_main.png';
import avatarLeft from '../assets/avatar_left.png';
import avatarRight from '../assets/avatar_right.png';

export default function Testimonials() {
  const starsArray = Array(5).fill(null);

  return (
    <section id="testimonials" className={styles.testimonialsSection}>
      <div className={styles.container}>
        
        {/* Heading */}
        <div className={`${styles.headingWrapper} reveal`}>
          <h2 className={styles.heading}>
            What our customer says
            <span className={styles.boxedText}>About Us</span>
          </h2>
        </div>

        {/* Testimonial slider / showcase container */}
        <div className={`${styles.sliderContainer} reveal`}>
          {/* Floating Small Avatars */}
          <div className={`${styles.floatingAvatar} ${styles.avatarLeft}`}>
            <img src={avatarLeft} alt="Elementum Client Secondary Left" />
          </div>
          
          <div className={`${styles.floatingAvatar} ${styles.avatarRight}`}>
            <img src={avatarRight} alt="Elementum Client Secondary Right" />
          </div>

          {/* Testimonial Quote Card */}
          <div className={styles.quoteCard}>
            {/* Stars */}
            <div className={styles.rating}>
              {starsArray.map((_, idx) => (
                <Star key={idx} size={20} fill="currentColor" stroke="none" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className={styles.quoteText}>
              "Partnering with Elementum was a transformative milestone for our business. They helped redesign our visual brand structure, streamlined our digital asset templates, and mapped a clear corporate expansion blueprint. Within just three months of execution, we saw an incredible 42% increase in organic user conversions."
            </p>

            {/* Footer with Client Meta and Large Main Avatar */}
            <div className={styles.cardFooter}>
              <div className={styles.authorMeta}>
                <span className={styles.authorName}>Sarah Jenkins</span>
                <span className={styles.authorRole}>CEO & Founder, Bloom Agency</span>
              </div>
              
              <div className={styles.mainAvatarWrapper}>
                <img 
                  src={avatarMain} 
                  alt="Sarah Jenkins — Elementum Client" 
                  className={styles.mainAvatar} 
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
