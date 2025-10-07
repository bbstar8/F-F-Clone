import { useState } from 'react';

const Expertise = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const expertiseData = [
    {
      category: "Technology",
      color: "technology",
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642101/bhefcffg2eta2ry3k0f67vgol44t62chntda_hksyby.mp4", 
      items: [
        "Spatial Computing (AR, VR, XR)",
        "AI Tools & Experiences",
        "Web Development",
        "WebGL Experiences",
        "Web3/Blockchain",
        "Game Development",
        "Rapid Prototyping"
      ]
    },
    {
      category: "Design",
      color: "design",
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642090/bheeicecyrhzyi3dd26lfivkab97k907q706_qzzyps.mp4", 
      items: [
        "Creative Direction",
        "Art Direction",
        "User Experience Design",
        "Brand Identity",
        "Design Systems",
        "Concept Design"
      ]
    },
    {
      category: "Motion & CGI",
      color: "motion",
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642090/bheeiceccip4dtalzn188e4w87papbecrhou_an9son.mp4",
      items: [
        "2D & 3D Animation",
        "2D & 3D Illustration",
        "Concept Art",
        "FOOH",
        "Character Design",
        "Motion Identity",
        
      ]
    }
  ];

  const scrollToSlide = (index) => {
    setCurrentSlide(index);
    const container = document.querySelector('.expertise-slides-container');
    const slide = document.querySelectorAll('.expertise-slide')[index];
    if (container && slide) {
      container.scrollTo({
        left: slide.offsetLeft - container.offsetLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="expertise">
      <h2 className="expertise-title">
        Expertise & Capabilities
      </h2>
      
      <div className="expertise-carousel">
        <div className="expertise-slides-container">
          {expertiseData.map((expertise) => (
            <div
              key={expertise.category}
              className={`expertise-slide ${expertise.color}`}
            >
              <div className="expertise-video">
                <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    borderRadius: '12px'
                  }}
                >
                  <source src={expertise.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              <h3 className="expertise-category">
                {expertise.category}
              </h3>
              
              <ul className="expertise-list">
                {expertise.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="expertise-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="expertise-dots">
          {expertiseData.map((_, index) => (
            <div
              key={index}
              className={`expertise-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => scrollToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;