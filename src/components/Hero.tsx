import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="blob bg-[#66FCF1] w-[300px] h-[300px] md:w-[500px] md:h-[500px] top-[10%] left-[10%]"
      />
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          x: [0, -60, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="blob bg-[#00E5FF] w-[250px] h-[250px] md:w-[400px] md:h-[400px] bottom-[20%] right-[10%]"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 30, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="blob bg-[#B200FF] w-[200px] h-[200px] md:w-[350px] md:h-[350px] top-[40%] left-[40%]"
      />

      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-[#66FCF1] font-mono tracking-widest text-sm md:text-lg mb-4 glow-text">
            HI THERE, I'M
          </h2>
        </motion.div>
        
        <motion.h1 
          className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter mb-6 font-display"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        >
          RE<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#66FCF1]">VAN</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Developer & Tech Enthusiast <br className="hidden md:block"/>
          Building <span className="text-white">Creative Digital Experiences</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 flex justify-center gap-6"
        >
          <a href="#portfolio" data-cursor-hover className="glass-gummy px-8 py-4 font-semibold text-white hover:bg-white/10 transition-all duration-300">
            View My Work
          </a>
          <a href="#contact" data-cursor-hover className="px-8 py-4 font-semibold text-[#66FCF1] border border-[#66FCF1]/30 rounded-3xl hover:bg-[#66FCF1]/10 transition-all duration-300">
            Let's Talk
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-sm tracking-widest">SCROLL</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
