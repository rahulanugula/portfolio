import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>

        <div className="contact-content">
          <motion.div 
            className="contact-info glass-panel"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Let's Connect</h3>
            <p>I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
            
            <div className="social-links">
              <a href="mailto:rahulyadavanugula@gmail.com" className="social-link glass-panel">
                <Mail className="text-gradient" size={24} />
                <span>Email Me</span>
              </a>
              <a href="https://www.linkedin.com/in/rahulyadavanugula/" target="_blank" rel="noopener noreferrer" className="social-link glass-panel">
                <FaLinkedin className="text-gradient" size={24} />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/rahulanugula" target="_blank" rel="noopener noreferrer" className="social-link glass-panel">
                <FaGithub className="text-gradient" size={24} />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          <motion.form 
            className="contact-form glass-panel"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" className="input-cyber" placeholder="Your Name" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" className="input-cyber" placeholder="Your Email" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" className="input-cyber" placeholder="Your Message" required></textarea>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                <Send size={18} style={{ marginRight: '8px' }} />
                Send Message
              </button>
              <a href="mailto:rahulyadavanugula@gmail.com" className="btn-secondary">Hire Me</a>
            </div>
          </motion.form>
        </div>
      </div>
      
      <footer className="footer">
        <div className="container">
          <p>© 2026 Anugula Rahul Yadav. Built with passion and code.</p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
