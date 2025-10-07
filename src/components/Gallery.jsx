import { useState } from 'react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const videos = [
    {
      id: 1,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642111/bheeicedy3ihyzyn31iuum3m4cldsk8dqlxe_wh4lip.mp4"
    },
    {
      id: 2,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759639587/ILLpcsHOAB_576p_1744824343_vu4fee.mp4"
    },
    {
      id: 3,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642078/bheeicedz8a5tcbo6sr84repcz7zjtyfocua_zaf61j.mp4"
    },
    {
      id: 4,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759639587/GWazvydWJs_576p_1744824344_wyftge.mp4"
    },
    {
      id: 5,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759639607/LCVDnqXAon_576p_1751149542_a65jqv.mp4"
    },
    {
      id: 6,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759639607/LCVDnqXAon_576p_1751149542_a65jqv.mp4"
    }
  ];

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="gallery">
      <div className="gallery-container">
        <div className="gallery-slides-container">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className={`gallery-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <div className="gallery-video">
                <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }}
                >
                  <source src={video.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          ))}
        </div>
        
        <div className="gallery-dots">
          {videos.map((_, index) => (
            <div
              key={index}
              className={`gallery-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;