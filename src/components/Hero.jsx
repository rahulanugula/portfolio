import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import ParticleBackground from './ParticleBackground';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <ParticleBackground />

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="tagline">Building Future with Code</h2>
          <h1 className="hero-title glow-text">Anugula Rahul Yadav</h1>

          <div className="typing-container">
            <TypeAnimation
              sequence={[
                'Full Stack Developer',
                2000,
                'Java Developer',
                2000,
                'Data Analyst',
                2000,
                'Problem Solver',
                2000,
                'AI Enthusiast',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="typing-text text-gradient"
              repeat={Infinity}
            />
          </div>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="/Rahul_Resume.pdf" className="btn-secondary" download>Download Resume</a>
            <a href="#contact" className="btn-primary">Contact Me</a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
