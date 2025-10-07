import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Oreo x Pacmac",
      subtitle: "AR Experience",
      hasComingSoon: false,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642096/bheeicdi21w0hkxyqiby6vxovghp64qh2wan_qwmt7l.mp4" 
    },
    {
      id: 2,
      title: "Doordash",
      subtitle: "Campaign",
      hasComingSoon: false,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642676/YThAIwoXKB_576p_1744824072_ccmg6f.mp4" 
    },
    {
      id: 3,
      title: "Widllet",
      subtitle: "Brand Identity, App",
      hasComingSoon: true,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642080/bheeicea8cwvkf21vcnbg8jhx3wo0wyb42im_q9yvuz.mp4" 
    },
    {
      id: 4,
      title: "Powerade Mindzone",
      subtitle: "VR Experience",
      hasComingSoon: false,
      videoUrl: "https://res.cloudinary.com/dm7vlpslq/video/upload/v1759642089/bheeicea3wowr2ifyqckn5737cnu42mewpr1_a8wqzo.mp4" 
    }
  ];

  return (
    <section className="projects">
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectItem key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

const ProjectItem = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    threshold: 0.3,
    triggerOnce: true
  });

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: index * 0.1
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      className="project-item"
      variants={itemVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="project-video">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        >
          <source src={project.videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      
      <div className="project-content">
        <h2 className="project-title">
          {project.title}
        </h2>
        <p className="project-subtitle">
          {project.subtitle}
        </p>
        {project.hasComingSoon && (
          <span className="coming-soon">
            COMING SOON
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default Projects;