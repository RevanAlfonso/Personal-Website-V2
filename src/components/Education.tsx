import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Zap } from 'lucide-react';

const educationData = [
{
  id: 1,
  school: "SMKS Multi Karya Medan",
  degree: "Software Engineering (Rekayasa Perangkat Lunak)",
  year: "2023 - 2026",
  details:
    "Focused on software development, web technologies, UI/UX design, and basic IoT projects through academic and competition experiences.",
  icon: GraduationCap
},
{
  id: 2,
  school: "Universitas Negeri Padang",
  degree: "Industrial Electrical Engineering (Teknik Elektro Industri)",
  year: "2026 - Now",
  details:
    "Focusing on electrical engineering fundamentals and industrial automation systems.",
  icon: BookOpen
},
];

export default function Education() {
  return (
    <section id="education" className="py-32 relative px-4 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(0,229,255,0.05)_0%,_transparent_70%)] rounded-full pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-4">
          Education.
        </h2>
        <p className="text-gray-400 text-lg">My academic roadmap.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative z-10">
        {educationData.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ y: -10 }}
            className="glass-gummy p-8 relative overflow-hidden group"
          >
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-[radial-gradient(circle,_rgba(102,252,241,0.2)_0%,_transparent_70%)] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-[#00E5FF] group-hover:scale-110 group-hover:bg-[#00E5FF]/10 transition-all duration-300">
              <edu.icon size={28} />
            </div>

            <span className="text-[#66FCF1] font-mono text-sm tracking-wider mb-2 block">{edu.year}</span>
            <h3 className="text-2xl font-bold text-white mb-2">{edu.school}</h3>
            <h4 className="text-lg text-gray-300 mb-4">{edu.degree}</h4>
            <p className="text-gray-400 leading-relaxed">
              {edu.details}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
