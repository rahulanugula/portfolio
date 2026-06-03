import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    title: "Ambulance Tracker System",
    tech: ["Java", "Full Stack", "GPS"],
    desc: "Real-time ambulance tracking and emergency response optimization with location-based services and hospital coordination.",
  },
  {
    title: "Telemedicine Web Application",
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
    desc: "Online doctor consultation platform with appointment booking, patient management, and video healthcare support.",
  },
  {
    title: "Crop Disease Detector",
    tech: ["Python", "Machine Learning", "Java Full Stack"],
    desc: "AI-based crop disease prediction using image processing for leaf analysis to help farmers detect diseases early.",
  },
  {
    title: "MEDILOCATOR",
    tech: ["TypeScript", "JavaScript", "PLpgSQL", "HTML", "CSS"],
    desc: "Medical service locator platform and hospital/clinic search system with database-integrated location-based assistance.",
  },
  {
    title: "E-Commerce Website",
    tech: ["HTML", "CSS", "JavaScript"],
    desc: "Responsive shopping interface with product listing, cart system, user authentication basics, and online payment flow concepts.",
  },
  {
    title: "Hotel Booking System",
    tech: ["TypeScript", "JavaScript", "HTML", "CSS"],
    desc: "Room reservation system with booking management, user-friendly UI for hotels, and dynamic booking features.",
  },
  {
    title: "Student Attendance Management",
    tech: ["R", "Database"],
    desc: "Attendance tracking automation, student record management, report generation, and data analysis features.",
  },
  {
    title: "Credit Card Fraud Detector",
    tech: ["Python", "Machine Learning"],
    desc: "Security-focused ML project for fraud transaction detection using classification algorithms and data preprocessing.",
  },
  {
    title: "Portfolio Website",
    tech: ["HTML", "CSS", "JavaScript"],
    desc: "Personal portfolio design with responsive UI/UX to showcase skills and projects, including contact integration.",
  },
  {
    title: "wtlab09 Web App",
    tech: ["HTML", "JavaScript", "CSS"],
    desc: "Web application development lab project focusing on core frontend technologies.",
  },
  {
    title: "Dashboard Analytics",
    tech: ["Python", "Machine Learning", "LightGBM", "SHAP"],
    desc: "Advanced analytics dashboard utilizing LightGBM and SHAP for machine learning interpretability.",
  },
  {
    title: "Task Management System (Upcoming)",
    tech: ["React", "Node.js", "MongoDB"],
    desc: "A full-stack productivity app to manage tasks, set deadlines, and track progress effectively.",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              className="project-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
            >
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a href="#" className="project-link" aria-label="Github Repo">
                  <FaGithub size={20} />
                </a>
                <a href="#" className="project-link" aria-label="Live Demo">
                  <ExternalLink size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
