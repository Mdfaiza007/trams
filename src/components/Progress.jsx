import React from 'react';
import styles from '../styles/Progress.module.css';

export default function Progress() {
  const steps = [
    {
      number: '01',
      title: 'Discover & Analyze',
      description: 'We audit your current digital channels, data trends, and brand performance. By identifying systemic friction points, we pinpoint exact areas of opportunity.'
    },
    {
      number: '02',
      title: 'Strategy & Co-Creation',
      description: 'We design actionable roadmaps and technical blueprints aligned with your core KPIs. Through collaborative design sprints, we build assets that resonate.'
    },
    {
      number: '03',
      title: 'Execution & Evolution',
      description: 'We launch, measure, and optimize your systems. Our continuous feedback loop ensures that your digital infrastructure adapts dynamically to change.'
    }
  ];

  return (
    <section id="progress" className={styles.progressSection}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={`${styles.headingWrapper} reveal`}>
          <h2 className={styles.heading}>
            See how we can help you{' '}
            <span className={styles.underlineWrapper}>
              progress
              {/* Organic Wavy Green Underline */}
              <svg className={styles.greenUnderline} viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0,15 C 30,5 40,25 70,15 C 85,10 90,20 100,10" />
              </svg>
            </span>
          </h2>
        </div>

        {/* Content Area */}
        <div className={styles.contentGrid}>
          {/* Left Hand-Drawn Arrow & Triangles decoration */}
          <div className={`${styles.decorationArea} reveal`}>
            <div className={styles.trianglesLeft}>
              <svg viewBox="0 0 100 100" className={styles.coralTriangle}>
                <polygon points="50,15 90,85 10,85" />
              </svg>
              <svg viewBox="0 0 100 100" className={styles.coralTriangle}>
                <polygon points="50,15 90,85 10,85" />
              </svg>
            </div>

            {/* Custom Curvy Arrow SVG */}
            <svg 
              className={styles.curvyArrow} 
              viewBox="0 0 120 80" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M10 25C30 15 50 40 70 30C85 20 95 15 105 32" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round"
              />
              <path 
                d="M96 28L106 33L102 22" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Right Cards List */}
          <div className={`${styles.cardsList} reveal`}>
            {steps.map((step, idx) => (
              <div key={idx} className={styles.card}>
                <span className={styles.stepNumber}>{step.number}</span>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{step.title}</h3>
                  <p className={styles.cardDesc}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
