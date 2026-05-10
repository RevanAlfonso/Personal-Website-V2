import React from 'react';
import { motion } from 'framer-motion';
import { Home, User, Code2, Mail, Sparkles } from 'lucide-react';

const navItems = [
  { id: 'hero', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'skills', icon: Code2, label: 'Skills' },
  { id: 'portfolio', icon: Sparkles, label: 'Work' },
  { id: 'contact', icon: Mail, label: 'Contact' },
];

export default function FloatingNav() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 1 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]"
    >
      <div className="glass-gummy px-6 py-3 flex items-center gap-6 md:gap-8 rounded-full border border-white/20 shadow-[0_0_30px_rgba(102,252,241,0.15)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            data-cursor-hover
            className="group relative flex flex-col items-center gap-1 text-white/50 hover:text-[#66FCF1] transition-colors duration-300"
            aria-label={item.label}
          >
            <item.icon size={20} className="group-hover:scale-110 transition-transform duration-300" />
            <span className="absolute -top-8 bg-[#0B0C10] text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity border border-[#66FCF1]/30 text-[#66FCF1]">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
