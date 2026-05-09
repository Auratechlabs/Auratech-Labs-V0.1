"use client";

import { motion } from "framer-motion";

export default function Hero() {
  const heading = "A New Era of Innovation is Loading".split(" ");
  
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      
      {/* Small top text */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="glass px-4 py-1.5 rounded-full mb-8 text-xs md:text-sm text-neon-cyan tracking-widest uppercase font-inter inline-flex items-center gap-2 mt-20 md:mt-28"
      >
        <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
        Website currently under production
      </motion.div>

      {/* Main Heading */}
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-space font-bold text-center leading-tight tracking-tight max-w-6xl mx-auto flex flex-wrap justify-center gap-x-4 gap-y-2 z-10">
        {heading.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.8 + i * 0.1, duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }}
            className={word === "Innovation" ? "text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-aurora-purple text-glow" : "text-white"}
          >
            {word}
          </motion.span>
        ))}
      </h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="mt-8 text-lg md:text-xl text-white/60 text-center max-w-2xl font-inter font-light leading-relaxed z-10"
      >
        AURATECH LABS provides premium website development, comprehensive maintenance, custom software engineering, and cutting-edge mobile applications—all fortified by enterprise-grade security architectures for uncompromising protection.
      </motion.p>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-white/50 to-white/0 animate-pulse"></div>
      </motion.div>
    </section>
  );
}
