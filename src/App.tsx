import React, { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import CustomCursor from './components/ui/CustomCursor';
import FloatingNav from './components/ui/FloatingNav';

function App() {

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <CustomCursor />
      <FloatingNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
}

export default App;
