import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Trophy, Code, Laptop, Globe, Users } from 'lucide-react';

const experiences = [
{
  id: 1,
  role: "Web & SEO Intern",
  company: "iAccess.id",
  period: "July 2025 - Oct 2025",
  description:
    "Developed and maintained website features, improved UI design, and worked on SEO optimization to increase website visibility and engagement.",
  icon: Laptop,
  color: "#00E5FF"
},
{
  id: 2,
  role: "Web Developer Intern",
  company: "Mitra Logistics",
  period: "Jan 2025 - Apr 2025",
  description:
    "Developed and maintained logistics websites using Laravel and WordPress, including transportation cost calculation features, CMS customization, and digital marketing integrations.",
  icon: Code,
  color: "#66FCF1"
},
{
  id: 3,
  role: "3rd Place - Gelar Karya Porsenik MK 2025",
  company: "SMKS Multi Karya",
  period: "2026",
  description:
    "Led a team of 6 under the name Oceancode to develop an Arduino Uno-based earthquake detection system integrated with a smart parking system, focusing on automation, safety, and real-time monitoring.",
  icon: Users,
  color: "#B200FF"
},
{
  id: 4,
  role: "1st Place - Web Development Competition Porsenik MK 2025",
  company: "SMKS Multi Karya",
  period: "2025",
  description:
    "Developed and presented an interactive web project individually, focusing on modern UI design, functionality, and user experience.",
  icon: Trophy,
  color: "#B200FF"
},
{
  id: 5,
  role: "Semifinalist - Web AI Regional Medan City",
  company: "Timedoor Academy",
  period: "2025",
  description:
    "Developed a travel-themed web project with interactive features, modern interface design, and AI-based concepts for the competition showcase.",
  icon: Globe,
  color: "#B200FF"
},

];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <section id="experience" className="py-16 md:py-24 relative px-4 md:px-12 max-w-5xl mx-auto" ref={containerRef}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-12 md:mb-16 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
          My Journey.
        </h2>
      </motion.div>

      <div className="relative">
        {/* Glowing Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 rounded-full -translate-x-1/2 overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-[#00E5FF] via-[#66FCF1] to-[#B200FF] shadow-[0_0_15px_#00E5FF] rounded-full w-full origin-top"
            style={{ scaleY: lineHeight, willChange: 'transform' }}
          />
        </div>

        <div className="flex flex-col gap-8 md:gap-12">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={exp.id} className={`relative flex items-center md:justify-between w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Node Icon */}
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="absolute left-4 md:left-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full -translate-x-1/2 flex items-center justify-center z-20"
                  style={{ backgroundColor: '#0B0C10', border: `2px solid ${exp.color}`, boxShadow: `0 0 20px ${exp.color}40` }}
                >
                  <exp.icon size={24} color={exp.color} />
                </motion.div>

                {/* Content Card */}
                <div className="w-full pl-16 md:pl-0 md:w-[45%]">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass-gummy p-6 md:p-8 relative group"
                    style={{ '--hover-color': exp.color } as any}
                  >
                    {/* Glowing border effect on hover */}
                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: `inset 0 0 20px ${exp.color}30` }}></div>
                    
                    <span className="text-sm font-mono tracking-wider mb-2 block" style={{ color: exp.color }}>{exp.period}</span>
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-glow transition-all duration-300">{exp.role}</h3>
                    <h4 className="text-lg text-gray-400 mb-4">{exp.company}</h4>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                      {exp.description}
                    </p>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
