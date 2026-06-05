import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Progress from './components/Progress';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import useScrollReveal from './hooks/useScrollReveal';
import './App.css';

function App() {
  // Activate Scroll Reveal observer for fade-up animations on mount
  useScrollReveal();

  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <Progress />
        <Services />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
