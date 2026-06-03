import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target } from 'lucide-react';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="container">
        <motion.h2
          className="section-title text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Education & Goals
        </motion.h2>

        <div className="education-content">
          <motion.div
            className="timeline-container glass-panel"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="timeline-item">
              <div className="timeline-icon">
                <GraduationCap size={24} className="text-gradient" />
              </div>
              <div className="timeline-content">
                <h3 className="timeline-title">B.Tech Computer Science Engineering (Data Science)</h3>
                <h4 className="timeline-subtitle">Anurag University</h4>
                <span className="timeline-date">Graduation Year: 2027</span>
                <p className="timeline-desc">
                  Currently pursuing my Bachelor's degree with a focus on Data Science and Software Engineering principles.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="goals-container glass-panel"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="goals-header">
              <Target size={32} className="text-gradient" />
              <h3>Career Objective</h3>
            </div>
            <p className="goals-text">
              Seeking opportunities as a Full Stack Developer, Data Analyst, or Data Scientist where I can contribute, learn, and grow by building impactful software and data-driven solutions. I am eager to apply my academic knowledge in Data Science and project experience in a professional environment, collaborating with experienced teams to create modern digital experiences.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
