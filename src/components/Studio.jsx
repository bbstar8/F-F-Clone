import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Studio = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const textColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["#666666", "#000000", "#000000"]
  );

  const text = "We are global creative tech studio forging delightful experiences by blending technology, design, and storytelling. Driven to create value for people and brands through interactions.";

  return (
    <section id="studio" className="studio" ref={sectionRef}>
      <div className="studio-content">
        <motion.div 
          className="studio-label"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span>The studio</span>
        </motion.div>
        
        <motion.div 
          className="studio-description"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          ref={textRef}
        >
          <motion.p style={{ color: textColor }}>
            {text}
          </motion.p>
          <button className="learn-more-btn">
            Learn more
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Studio;