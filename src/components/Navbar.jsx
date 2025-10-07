import { motion } from 'framer-motion';

const Navbar = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="nav-container">
        <div className="nav-logo">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Logo
          </motion.span>
        </div>
        
        <ul className="nav-links">
          <li>
            <a 
              href="#studio" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('studio');
              }}
            >
              Studio
            </a>
          </li>
          <li>
            <a 
              href="#work" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('work');
              }}
            >
              Work
            </a>
          </li>
          <li>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('studio');
              }}
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;