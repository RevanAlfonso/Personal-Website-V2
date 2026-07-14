'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skillsData = [
  {
    id: 'webdev',
    label: 'Web Dev',
    icon: 'ti-code',
    color: { bg: '#E1F5EE', border: '#5DCAA5', text: '#085041', icon: '#1D9E75', hover: '#5DCAA5' },
    items: [
      { name: 'React',         icon: 'ti-brand-react' },
      { name: 'JavaScript',    icon: 'ti-brand-javascript' },
      { name: 'Node.js',       icon: 'ti-brand-nodejs' },
      { name: 'Tailwind CSS',  icon: 'ti-wind' },
      { name: 'PHP & Laravel', icon: 'ti-brand-php' },
    ],
  },
  {
    id: 'iot',
    label: 'IoT & Hardware',
    icon: 'ti-cpu',
    color: { bg: '#EEEDFE', border: '#AFA9EC', text: '#26215C', icon: '#7F77DD', hover: '#AFA9EC' },
    items: [
      { name: 'Arduino',          icon: 'ti-cpu' },
      { name: 'ESP32',            icon: 'ti-broadcast' },
      { name: 'Sensors',          icon: 'ti-wave-sine' },
      { name: 'Automation',       icon: 'ti-settings-automation' },
      { name: 'Embedded Systems', icon: 'ti-circuit-board' },
    ],
  },
  {
    id: 'design',
    label: 'Design & Tools',
    icon: 'ti-palette',
    color: { bg: '#FBEAF0', border: '#ED93B1', text: '#4B1528', icon: '#D4537E', hover: '#ED93B1' },
    items: [
      { name: 'Figma',           icon: 'ti-brand-figma' },
      { name: 'Git',             icon: 'ti-brand-git' },
      { name: 'VS Code',         icon: 'ti-brand-vscode' },
      { name: 'UI/UX Design',    icon: 'ti-layout-2' },
      { name: 'Problem Solving', icon: 'ti-bulb' },
    ],
  },
];

interface SkillCardProps {
  name: string;
  icon: string;
  iconColor: string;
  hoverBorder: string;
  index: number;
}

const SkillCard = ({ name, icon, iconColor, hoverBorder, index }: SkillCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let startX = 0, startY = 0, ox = 0, oy = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      startX = e.clientX; startY = e.clientY;
      ox = posRef.current.x; oy = posRef.current.y;
      el.style.transition = '';
      el.style.cursor = 'grabbing';
      el.style.zIndex = '99';
      e.preventDefault();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
      posRef.current.x = clamp(ox + e.clientX - startX, -30, 30);
      posRef.current.y = clamp(oy + e.clientY - startY, -30, 30);
      el.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px) scale(1.08) rotate(2deg)`;
    };

    const onMouseUp = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      posRef.current = { x: 0, y: 0 };
      el.style.transition = 'transform 0.4s cubic-bezier(0.34,1.4,0.64,1)';
      el.style.transform = 'translate(0,0) scale(1) rotate(0deg)';
      el.style.cursor = 'grab';
      el.style.zIndex = '';
    };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: index * 0.05 }}
      className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border cursor-grab select-none w-[130px]"
      style={{
        borderColor: hovered ? hoverBorder : 'rgba(255,255,255,0.08)',
        background: hovered ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(8px)',
        transition: 'border-color 0.2s, background 0.2s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <i className={`ti ${icon} text-2xl`} style={{ color: iconColor }} aria-hidden="true" />
      <span className="text-xs font-medium text-center leading-tight text-white/80">
        {name}
      </span>
    </motion.div>
  );
};

export default function Skills() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = skillsData[activeIdx];

  return (
    <section id="skills" className="py-32 relative px-4 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Background orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(178,0,255,0.07) 0%, transparent 70%)' }}
      />

      <div className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-6 bg-white/20" />
            <span className="text-xs tracking-[0.2em] uppercase font-mono text-white/30">
              what I work with
            </span>
            <span className="h-px w-6 bg-white/20" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-4">
            My Arsenal.
          </h2>
          <p className="text-gray-500 text-sm font-mono">
            // pilih kategori, drag kartu-nya
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 justify-center flex-wrap mb-8">
          {skillsData.map((cat, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveIdx(idx)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all duration-200"
                style={{
                  background: isActive ? cat.color.bg : 'rgba(255,255,255,0.04)',
                  borderColor: isActive ? cat.color.border : 'rgba(255,255,255,0.1)',
                  color: isActive ? cat.color.text : 'rgba(255,255,255,0.45)',
                  cursor: 'pointer',
                }}
              >
                <i className={`ti ${cat.icon} text-sm`} aria-hidden="true" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skill grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto"
          >
            {active.items.map((item, idx) => (
              <SkillCard
                key={item.name}
                name={item.name}
                icon={item.icon}
                iconColor={active.color.icon}
                hoverBorder={active.color.hover}
                index={idx}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Hint */}
        <p className="text-center mt-6 text-xs font-mono tracking-widest text-white/20">
          drag kartu · klik tab untuk ganti kategori
        </p>
      </div>
    </section>
  );
}