import React, { useState } from 'react';
import { ArrowRight, Check, TrendingUp, Palette, Megaphone } from 'lucide-react';
import styles from '../styles/Services.module.css';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  const services = [
    {
      label: '01 / PLAN',
      name: 'Corporate Strategy',
      icon: <TrendingUp size={36} />,
      description: 'Align business targets with digital execution pathways. We model potential outcomes, conduct rigorous audit frameworks, and formulate high-impact corporate expansion roadmaps.',
      features: [
        'Strategic market positioning analysis',
        'Business operational workflow auditing',
        'Actionable KPI dashboard mapping'
      ]
    },
    {
      label: '02 / BUILD',
      name: 'Brand & Asset Design',
      icon: <Palette size={36} />,
      description: 'Craft beautiful, pixel-perfect user interfaces, unified design systems, and brand assets that build trust. We combine aesthetics with behavioral science to optimize visual communication.',
      features: [
        'Modern, responsive web UI/UX design',
        'Cohesive digital design system building',
        'Creative brand illustrations and marketing assets'
      ]
    },
    {
      label: '03 / GROW',
      name: 'Marketing & Scaling',
      icon: <Megaphone size={36} />,
      description: 'Expand your market reach through organic visibility optimization, search intelligence, and conversion-optimized lead capture architectures. We turn raw traffic into loyal customers.',
      features: [
        'Advanced Search Engine Optimization (SEO)',
        'Conversion Rate Optimization (CRO)',
        'Comprehensive analytical tracking & funnel setups'
      ]
    }
  ];

  return (
    <section id="services" className={`${styles.servicesSection} section-container`}>
      <div className={`${styles.grid} reveal`}>
        
        {/* Left Column: List of Services */}
        <div className={styles.leftCol}>
          <h2 className={styles.heading}>What we can offer you!</h2>
          <div className={styles.servicesList}>
            {services.map((service, idx) => (
              <div 
                key={idx} 
                className={`${styles.row} ${activeIndex === idx ? styles.rowActive : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
              >
                <div className={styles.rowContent}>
                  <span className={styles.label}>{service.label}</span>
                  <h3 className={styles.name}>{service.name}</h3>
                </div>
                <div className={styles.arrowWrapper}>
                  <ArrowRight size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vertical Divider Line */}
        <div className={styles.divider}></div>

        {/* Right Column: Dynamic Preview Panel */}
        <div className={styles.rightCol}>
          <div className={`${styles.detailCard} ${activeIndex === 0 ? '' : activeIndex === 1 ? styles.detailCardActive : styles.detailCardActive}`}>
            <div className={styles.cardIcon}>
              {services[activeIndex].icon}
            </div>
            <h3 className={styles.cardTitle}>{services[activeIndex].name}</h3>
            <p className={styles.cardDesc}>{services[activeIndex].description}</p>
            
            <ul className={styles.featureList}>
              {services[activeIndex].features.map((feature, idx) => (
                <li key={idx} className={styles.featureItem}>
                  <Check size={18} className={styles.checkIcon} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
