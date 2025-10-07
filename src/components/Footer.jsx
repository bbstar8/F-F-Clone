import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Footer = () => {
  const animationRef = useRef(null);
  const isInView = useInView(animationRef, {
    threshold: 0.5,
    triggerOnce: true
  });

  const text = "Form&Fun";
  const letters = text.split('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, 
        delayChildren: 0.5
      }
    }
  };

  const letterVariants = {
    hidden: { 
      opacity: 0,
      y: 100,
      color: "#666666"
    },
    visible: { 
      opacity: 1,
      y: 0,
      color: "#000000",
      transition: {
        duration: 1.2, 
        ease: "easeOut"
      }
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-logo">
            <span>Logo</span>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <span className="footer-label">Menu</span>
              <a href="#studio" className="footer-link">Studio</a>
              <a href="#contact" className="footer-link">Contact</a>
              <a href="#work" className="footer-link">Work</a>
            </div>
            
            <div className="footer-column">
              <span className="footer-label">Social Media</span>
              <a href="#" className="footer-link">Instagram</a>
              <a href="#" className="footer-link">LinkedIn</a>
              <a href="#" className="footer-link">Behance</a>
            </div>
          </div>
          
          {/* Desktop */}
          <div className="footer-contact-desktop">
            <div className="contact-group">
              <span className="contact-label">Business Enquiries</span>
              <span className="contact-value">hello@formandfun.com</span>
            </div>
            
            <div className="contact-group">
              <span className="contact-label">Join our Team</span>
              <span className="contact-value">careers@formandfun.com</span>
            </div>
          </div>
        </div>
        
        {/* Mobile */}
        <div className="footer-contact-mobile">
          <div className="contact-group">
            <span className="contact-label">Business Enquiries</span>
            <span className="contact-value">hello@formandfun.com</span>
          </div>
          
          <div className="contact-group">
            <span className="contact-label">Join our Team</span>
            <span className="contact-value">careers@formandfun.com</span>
          </div>
        </div>
      </div>
      
      <div className="footer-animation" ref={animationRef} style={{ height: '60vh', display: 'flex', alignItems: 'flex-end', paddingBottom: '2rem' }}>
        <motion.div
          className="final-animation-text"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              style={{ display: 'inline-block', fontWeight: '700' }}
            >
              {letter}
            </motion.span>
          ))}
          <span className="tm-symbol" style={{ fontSize: '0.2em', verticalAlign: 'super', marginLeft: '10px' }}>™</span>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;