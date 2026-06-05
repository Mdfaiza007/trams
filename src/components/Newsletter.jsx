import React, { useState } from 'react';
import { Mail, Check, Loader2 } from 'lucide-react';
import styles from '../styles/Newsletter.module.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail('');
    }, 1200);
  };

  return (
    <section id="newsletter" className={styles.newsletterSection}>
      <div className={`${styles.container} reveal`}>
        {!submitted ? (
          <>
            {/* Subscription Form State */}
            <h2 className={styles.heading}>Subscribe to our newsletter</h2>
            <p className={styles.subtitle}>
              Get the latest strategy templates, brand design insights, and corporate growth guidelines delivered straight to your inbox.
            </p>
            
            <form onSubmit={handleSubmit} className={styles.form}>
              <input
                type="email"
                required
                placeholder="Enter your professional email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                disabled={loading}
              />
              <button 
                type="submit" 
                className={styles.subscribeBtn}
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} style={{ animation: 'spin 1s linear infinite' }} />
                ) : (
                  'Subscribe Now'
                )}
              </button>
            </form>
          </>
        ) : (
          /* Success Screen State */
          <div className={styles.successWrapper}>
            <div className={styles.successIconCircle}>
              <Check size={36} strokeWidth={3} />
            </div>
            <h3 className={styles.successHeading}>Subscription Confirmed!</h3>
            <p className={styles.successText}>
              Thank you for subscribing. You will receive our next strategic insight update shortly.
            </p>
            <button 
              className="btn btn-outline" 
              style={{ marginTop: '20px', padding: '8px 24px', fontSize: '0.9rem' }}
              onClick={() => setSubmitted(false)}
            >
              Subscribe another email
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
