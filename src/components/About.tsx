'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const tags = [
  { label: 'Web Development',        icon: 'ti-code' },
  { label: 'IoT Projects',           icon: 'ti-cpu' },
  { label: 'UI/UX Design',           icon: 'ti-palette' },
  { label: 'Creative Technology',    icon: 'ti-sparkles' },
  { label: 'Interactive Experiences',icon: 'ti-hand-finger' },
];

const socials = [
  { label: 'GitHub',    icon: 'ti-brand-github',   href: 'https://github.com/yourusername',         color: '#ffffff' },
  { label: 'LinkedIn',  icon: 'ti-brand-linkedin',  href: 'https://linkedin.com/in/yourusername',    color: '#0A66C2' },
  { label: 'Instagram', icon: 'ti-brand-instagram', href: 'https://instagram.com/yourusername',      color: '#E1306C' },
  { label: 'Twitter',   icon: 'ti-brand-x',         href: 'https://twitter.com/yourusername',        color: '#ffffff' },
  { label: 'Email',     icon: 'ti-mail',            href: 'mailto:you@email.com',                    color: '#64FFDA' },
];

export default function About() {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  return (
    <section id="about" className="py-32 relative px-4 md:px-12 max-w-7xl mx-auto">
      {/* Ambient orb */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.07) 0%, transparent 70%)' }}
      />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="mb-16 md:mb-24 relative z-10"
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
          Beyond the Code.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">

        {/* LEFT — Image card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="lg:col-span-5 relative"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(0,229,255,0.2)_0%,_transparent_70%)] rounded-3xl pointer-events-none" />

          <div className="glass-gummy p-2 aspect-[4/5] relative z-10 overflow-hidden group rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent z-10 opacity-80" />

            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
              alt="Revan"
              className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
            />

            {/* Name + title */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
              <h3 className="text-2xl font-bold text-white mb-0.5">Revan Junior W.</h3>
              <p className="text-[#66FCF1] text-sm font-mono tracking-wide mb-5">Tech Enthusiast</p>

              {/* Social icons */}
              <div className="flex gap-2">
                {socials.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.07 }}
                    onMouseEnter={() => setHoveredSocial(i)}
                    onMouseLeave={() => setHoveredSocial(null)}
                    className="flex items-center justify-center w-9 h-9 rounded-xl border border-white/10 backdrop-blur-md transition-all duration-200"
                    style={{
                      background: hoveredSocial === i ? `${s.color}22` : 'rgba(255,255,255,0.07)',
                      borderColor: hoveredSocial === i ? `${s.color}66` : 'rgba(255,255,255,0.1)',
                      transform: hoveredSocial === i ? 'translateY(-3px)' : 'translateY(0)',
                    }}
                  >
                    <i
                      className={`ti ${s.icon} text-base`}
                      style={{ color: hoveredSocial === i ? s.color : 'rgba(255,255,255,0.7)' }}
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — Bio + tags */}
        <div className="lg:col-span-7 lg:pl-8 flex flex-col justify-center gap-6">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-gummy p-8 md:p-10 rounded-3xl"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-5 bg-[#66FCF1] opacity-60" />
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#66FCF1] opacity-70">
                about me
              </span>
            </div>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              I am a developer who enjoys building digital products that combine{' '}
              <span className="text-white font-medium">technology, creativity, and functionality.</span>
              {' '}I&apos;m interested in web development, IoT, and interactive design experiences.
              <br /><br />
              I love creating modern interfaces, experimenting with technology, and turning ideas into real projects that are both{' '}
              <span className="text-[#66FCF1] font-medium">useful and visually engaging.</span>
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <motion.span
                  key={tag.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.4 + index * 0.08 }}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(102,252,241,0.1)', borderColor: 'rgba(102,252,241,0.35)' }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-sm font-medium text-gray-300 backdrop-blur-md cursor-default transition-colors duration-200"
                  data-cursor-hover
                >
                  <i className={`ti ${tag.icon} text-sm text-[#66FCF1] opacity-70`} aria-hidden="true" />
                  {tag.label}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Social links list — desktop variant */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="glass-gummy rounded-3xl p-6 md:p-8"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-5 bg-[#66FCF1] opacity-60" />
              <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#66FCF1] opacity-70">
                find me on
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/10 text-sm font-medium text-gray-300 backdrop-blur-md transition-colors duration-200 no-underline"
                  style={{ background: 'rgba(255,255,255,0.04)' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = `${s.color}55`;
                    (e.currentTarget as HTMLAnchorElement).style.background = `${s.color}14`;
                    (e.currentTarget as HTMLAnchorElement).style.color = s.color;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.1)';
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.04)';
                    (e.currentTarget as HTMLAnchorElement).style.color = 'rgb(209,213,219)';
                  }}
                >
                  <i className={`ti ${s.icon} text-base`} style={{ color: s.color }} aria-hidden="true" />
                  {s.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}