"use client";

import { motion } from "framer-motion";
import { MessageSquare, Globe, Link, Mail, Phone } from "lucide-react";

export default function Footer() {
  const socials = [
    { icon: Mail, href: "mailto:connect@auratechlabs.in" },
  ];

  return (
    <footer className="relative z-10 py-6 px-6 border-t border-white/5 bg-space-black/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <img src="/logo.jpeg" alt="AURATECH LABS Logo" className="h-12 w-auto mb-2 rounded-lg object-contain shadow-sm shadow-neon-cyan/20" />
          <span className="text-white/40 text-sm font-inter mt-1 mb-2">Building the Future.</span>
          <a href="mailto:connect@auratechlabs.in" className="text-neon-cyan/80 hover:text-neon-cyan text-sm font-inter mt-1 flex items-center gap-2 transition-colors">
            <Mail className="w-3.5 h-3.5" /> connect@auratechlabs.in
          </a>
          <a href="tel:+919735117726" className="text-neon-cyan/80 hover:text-neon-cyan text-sm font-inter mt-1 flex items-center gap-2 transition-colors">
            <Phone className="w-3.5 h-3.5" /> +91 9735117726
          </a>
        </div>

        <div className="flex gap-4">
          {socials.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-neon-cyan/10 transition-colors duration-300"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            );
          })}
        </div>

        <div className="text-white/40 text-sm font-inter">
          &copy; {new Date().getFullYear()} AURATECH LABS
        </div>
      </div>
    </footer>
  );
}
