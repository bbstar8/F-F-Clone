import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const TrustedBrands = () => {
  const [currentBrands, setCurrentBrands] = useState([]);

  const brands = [
    { name: "Spotify", bgColor: "#1DB954", textColor: "white" },
    { name: "DoorDash", bgColor: "#FF3008", textColor: "white" },
    { name: "Oreo", bgColor: "#FF3008", textColor: "white" },
    { name: "Google", bgColor: "#4285F4", textColor: "white" },
    { name: "Ogilvy", bgColor: "#FF6B6B", textColor: "white" },
    { name: "Coca Cola", bgColor: "#FF0000", textColor: "white" },
    { name: "SAATCHI & SAATCHI", bgColor: "#000000", textColor: "white" },
    { name: "Powerade", bgColor: "#00C2FF", textColor: "white" }
  ];

  useEffect(() => {
   
    setCurrentBrands(brands.slice(0, 4));

    const interval = setInterval(() => {
      setCurrentBrands(current => {
      
        const newBrands = [...current];
        const firstBrand = newBrands.shift(); 
        const nextBrandIndex = (brands.findIndex(b => b.name === firstBrand.name) + 4) % brands.length;
        newBrands.push(brands[nextBrandIndex]); 
        return newBrands;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="trusted-brands">
      <div className="container">
        <motion.h2 
          className="trusted-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Trusted by the world's leading brands
        </motion.h2>
        
        {/* Desktop  */}
        <div className="brands-grid-desktop">
          {currentBrands.map((brand, index) => (
            <div key={`${brand.name}-${index}`} className="brand-container">
              <AnimatePresence mode="wait">
                <motion.div
                  key={brand.name}
                  className="brand-box"
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -100 }}
                  transition={{ duration: 0.6 }}
                  style={{
                    '--default-bg': '#666666',
                    '--default-text': '#000000',
                    '--hover-bg': brand.bgColor,
                    '--hover-text': brand.textColor
                  }}
                >
                  {brand.name}
                </motion.div>
              </AnimatePresence>
            </div>
          ))}
        </div>
        
        {/* Mobile*/}
        <div className="brands-carousel-mobile">
          {brands.map((brand, index) => (
            <div
              key={index}
              className={`brand-slide ${index === 0 ? 'active' : ''}`}
            >
              <div className="brand-placeholder">
                {brand.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;