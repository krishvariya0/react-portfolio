import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import './Hero.css';

const titles = ['Frontend Developer', 'UI/UX Designer', 'React Specialist'];

function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  const scrollToNextSection = () => {
    const nextSection = document.querySelector('.about');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section className="hero">
      <div className="container hero__container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="hero__title">Hi, I'm John Doe</h1>
          <motion.h2
            key={titleIndex}
            className="hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {titles[titleIndex]}
          </motion.h2>
          <p className="hero__description">
            Passionate about creating beautiful, responsive, and user-friendly web applications.
            Specialized in React and modern frontend technologies.
          </p>
          <div className="hero__buttons">
            <a 
              href="/resume.pdf" 
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </motion.div>
        
        <motion.div
          className="hero__image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img
            src="/profile.jpg"
            alt="John Doe"
            className="hero__image"
          />
        </motion.div>
      </div>
      
      <button
        className="hero__scroll-indicator"
        onClick={scrollToNextSection}
        aria-label="Scroll to next section"
      >
        <FiChevronDown size={24} />
      </button>
    </section>
  );
}

export default Hero;
