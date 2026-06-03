import React from 'react';
import { motion } from 'framer-motion';
import { Code, BookOpen, GraduationCap, Users, Zap } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div 
            className="about-text glass-panel"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Hi, I'm <span className="text-gradient">Anugula Rahul Yadav</span></h3>
            <p>
              A passionate Full Stack Developer and aspiring Data Analyst focused on building modern, scalable, and user-friendly web applications, as well as extracting actionable insights from data. I enjoy turning ideas into real digital solutions through clean code and creative design. 
            </p>
            <p>
              Currently, I am continuously learning and improving my skills in both software engineering and data science technologies to become an industry-ready professional. My goal is to create impactful solutions that solve real-world problems.
            </p>
          </motion.div>

          <motion.div 
            className="about-stats"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="stat-card glass-panel">
              <Zap className="stat-icon text-gradient" size={32} />
              <div className="stat-info">
                <h4>Fresher</h4>
                <span>Eager to Learn & Grow</span>
              </div>
            </div>
            
            <div className="stat-card glass-panel">
              <BookOpen className="stat-icon text-gradient" size={32} />
              <div className="stat-info">
                <h4>B.Tech CSE</h4>
                <span>Data Science Specialization</span>
              </div>
            </div>
            
            <div className="stat-card glass-panel">
              <GraduationCap className="stat-icon text-gradient" size={32} />
              <div className="stat-info">
                <h4>Graduation</h4>
                <span>Class of 2027</span>
              </div>
            </div>
            
            <div className="stat-card glass-panel">
              <Code className="stat-icon text-gradient" size={32} />
              <div className="stat-info">
                <h4>Fast Learner</h4>
                <span>Adaptable to New Tech</span>
              </div>
            </div>

            <div className="stat-card glass-panel">
              <Users className="stat-icon text-gradient" size={32} />
              <div className="stat-info">
                <h4>Team Player</h4>
                <span>Collaborative & Communicative</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
