import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Kopi Sehati",
    category: "Landing Page",
    description: "A modern travel website concept featuring immersive visuals, smooth animations, and interactive user experiences.",
    image: "https://i.imgur.com/SJDeZGF.jpeg",
    tech: ["HTML", "Tailwind", "Javascript"],
    link: "https://revanalfonso.github.io/landing-page-kopi-sehati/",
    github: "https://github.com/revanalfonso/landing-page-kopi-sehati",
    span: "md:col-span-4 md:row-span-1"
  },
  {
    id: 2,
    title: "GearMotion",
    category: "UI/UX Design",
    description: "SaaS landing page for an AI writing assistant featuring scroll-triggered animations and a premium dark aesthetic.",
    image: "https://i.imgur.com/C4JoXiu.png",
    tech: ["Figma", "UI/UX"],
    link: "https://www.figma.com/proto/5e7LvzpOEhLSyTMl5Mx91j/Untitled?node-id=1-2&starting-point-node-id=1%3A2&t=NCrcqw3EPIfSp3lP-1",
    github: "#",
    span: "md:col-span-4 md:row-span-1"
  },
  {
    id: 3,
    title: "Aura Store",
    category: "E-Commerce",
    description: "Modern headless e-commerce experience with seamless page transitions and interactive product galleries.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop",
    tech: ["React", "Shopify API", "Tailwind"],
    link: "#",
    github: "#",
    span: "md:col-span-4 md:row-span-1"
  }
];

const TiltCard = ({ project }: { project: any }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  
  const rotateX = useTransform(mouseYSpring, [0, 1], [15, -15]);
  const rotateY = useTransform(mouseXSpring, [0, 1], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className={`relative group ${project.span}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="w-full h-full glass-gummy overflow-hidden relative min-h-[400px] flex flex-col"
      >
        {/* Glowing Border Hover Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border-2 border-transparent group-hover:border-[#66FCF1]/50 rounded-3xl z-20" style={{ boxShadow: 'inset 0 0 30px rgba(102,252,241,0.2)' }}></div>

        {/* Image Container */}
        <div className="relative h-[250px] overflow-hidden">
          <div className="absolute inset-0 bg-[#0B0C10]/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between relative z-20 bg-gradient-to-b from-[#03050B]/80 to-[#03050B] backdrop-blur-md">
          <div>
            <span className="text-[#00E5FF] font-mono text-sm tracking-wider mb-2 block">{project.category}</span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-glow transition-all">{project.title}</h3>
            <p className="text-gray-400 mb-6 line-clamp-2 md:line-clamp-none">{project.description}</p>
          </div>
          
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t: string) => (
                <span key={t} className="text-xs font-medium px-2 py-1 bg-white/5 rounded-md border border-white/10 text-gray-300">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <a href={project.link} data-cursor-hover className="flex items-center gap-2 text-white hover:text-[#66FCF1] transition-colors">
                <ExternalLink size={18} />
                <span className="text-sm font-medium">Live Preview</span>
              </a>
              <a href={project.github} data-cursor-hover className="flex items-center gap-2 text-white hover:text-gray-400 transition-colors">
                <Code size={18} />
                <span className="text-sm font-medium">Source</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 relative px-4 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-[#66FCF1] to-[#00E5FF] mb-6 glow-text">
          Selected Works.
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          A showcase of interactive experiences and digital products. Hover to interact.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(400px,auto)]">
        {projects.map((project) => (
          <TiltCard key={project.id} project={project} />
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-16 flex justify-center"
      >
        <button data-cursor-hover className="glass-gummy px-8 py-4 font-semibold text-white hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
          View All Projects <ExternalLink size={16} />
        </button>
      </motion.div>
    </section>
  );
}
