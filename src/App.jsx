import { motion } from 'framer-motion';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Studio from './components/Studio';
import Gallery from './components/Gallery';
import WorkMarquee from './components/WorkMarquee';
import Projects from './components/Projects';
import ParallaxText from './components/ParallaxText';
import Expertise from './components/Expertise';
import Awards from './components/Awards';
import TrustedBrands from './components/TrustedBrands';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Studio />
      <Gallery />
      <WorkMarquee />
      <Projects />
      <ParallaxText />
      <Expertise />
      <Awards />
      <TrustedBrands />
      <Footer />
    </div>
  );
}

export default App;