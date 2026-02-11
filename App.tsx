
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import About from './components/About';
import Curriculum from './components/Curriculum';
import Offer from './components/Offer';
import Footer from './components/Footer';
import NR1Assistant from './components/NR1Assistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-light">
      <Navbar />
      <Hero />
      <PainPoints />
      <About />
      <Curriculum />
      <Offer />
      <Footer />
      <NR1Assistant />
    </div>
  );
};

export default App;
