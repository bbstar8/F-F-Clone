import { motion } from 'framer-motion';

const WorkMarquee = () => {
  const words = [
    "DIGITAL", "EXPERIENTIAL", "MOTION", "SPATIAL", 
    "VR", "GEN-AI", "AR", "GAMING", "VIRTUAL-FASHION", 
    "IMMERSIVE", "BRAND"
  ];

  const marqueeWords = [...words, ...words];

  return (
    <section id="work" className="work-section">
      <motion.h2 
        className="work-title"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        WORK
      </motion.h2>
      
      <div className="marquee-container">
        <motion.div 
          className="marquee-content"
          initial={{ x: 0 }}
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {marqueeWords.map((word, index) => (
            <span key={index} className="marquee-item">
              {word}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WorkMarquee;