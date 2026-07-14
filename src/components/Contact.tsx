import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Code, MessageCircle, Globe, Mail } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isFocused, setIsFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submit
    console.log(formState);
  };

  const socials = [
    { icon: Code, link: '#', color: '#fff' },
    { icon: MessageCircle, link: '#', color: '#0077b5' },
    { icon: Globe, link: '#', color: '#1DA1F2' },
    { icon: Mail, link: '#', color: '#ea4335' }
  ];

  return (
    <section id="contact" className="py-32 relative px-4 md:px-12 max-w-6xl mx-auto overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_bottom,_rgba(102,252,241,0.15)_0%,_transparent_70%)] pointer-events-none"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
        
        {/* Left: Text & Socials */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-5xl md:text-7xl font-bold font-display text-white mb-6">
            Let's Build <br/> Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#B200FF]">Awesome.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-md">
            Have an idea in mind? Or just want to say hi? I'm currently open to new opportunities and exciting projects.
          </p>

          <div className="flex gap-6">
            {socials.map((social, idx) => (
              <motion.a
                key={idx}
                href={social.link}
                data-cursor-hover
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.1, filter: `drop-shadow(0 0 10px ${social.color})` }}
                className="w-12 h-12 glass flex items-center justify-center rounded-full text-white/70 hover:text-white transition-all"
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="glass-gummy p-8 md:p-10 flex flex-col gap-8 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-3xl pointer-events-none"></div>
            
            {/* Input Wrapper */}
            {['name', 'email'].map((field) => (
              <div key={field} className="relative group">
                <input
                  type={field === 'email' ? 'email' : 'text'}
                  id={field}
                  value={formState[field as keyof typeof formState]}
                  onChange={(e) => setFormState({ ...formState, [field]: e.target.value })}
                  onFocus={() => setIsFocused(field)}
                  onBlur={() => setIsFocused(null)}
                  className="w-full bg-transparent border-b-2 border-white/20 py-3 text-white focus:outline-none focus:border-[#66FCF1] transition-colors peer"
                  required
                />
                <label 
                  htmlFor={field}
                  className={`absolute left-0 top-3 text-gray-400 pointer-events-none transition-all duration-300 ${
                    formState[field as keyof typeof formState] || isFocused === field 
                      ? '-translate-y-6 text-sm text-[#66FCF1]' 
                      : 'peer-focus:-translate-y-6 peer-focus:text-sm peer-focus:text-[#66FCF1]'
                  }`}
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
              </div>
            ))}

            <div className="relative group mt-4">
              <textarea
                id="message"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                onFocus={() => setIsFocused('message')}
                onBlur={() => setIsFocused(null)}
                className="w-full bg-transparent border-b-2 border-white/20 py-3 text-white focus:outline-none focus:border-[#66FCF1] transition-colors peer min-h-[120px] resize-none"
                required
              />
              <label 
                htmlFor="message"
                className={`absolute left-0 top-3 text-gray-400 pointer-events-none transition-all duration-300 ${
                  formState.message || isFocused === 'message' 
                    ? '-translate-y-6 text-sm text-[#66FCF1]' 
                    : 'peer-focus:-translate-y-6 peer-focus:text-sm peer-focus:text-[#66FCF1]'
                }`}
              >
                Your Message
              </label>
            </div>

            <motion.button
              type="submit"
              data-cursor-hover
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 glass-gummy bg-[#00E5FF]/10 py-4 font-bold text-[#66FCF1] hover:bg-[#00E5FF]/20 hover:shadow-[0_0_20px_rgba(102,252,241,0.4)] transition-all flex items-center justify-center gap-3 overflow-hidden group"
            >
              <span className="relative z-10">Send Transmission</span>
              <Send size={18} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
