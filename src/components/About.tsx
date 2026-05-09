"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const words = "At AURATECH LABS, we specialize in high-end website development, reliable maintenance, bespoke software engineering, and immersive mobile applications. Every digital solution we build is fortified with enterprise-grade security architectures and zero-trust protocols, ensuring uncompromising data protection and impenetrable resilience against modern cyber threats.".split(" ");

  return (
    <section ref={containerRef} className="py-32 relative z-10 flex items-center justify-center px-6 min-h-[70vh]">
      <motion.div 
        style={{ y, opacity }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-2xl md:text-4xl lg:text-5xl font-space font-light leading-relaxed md:leading-relaxed text-white/80">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0.1, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: false, margin: "-10%" }}
              transition={{ delay: i * 0.05, duration: 0.8, ease: "easeOut" }}
              className={
                word.includes("AURATECH") || word.includes("LABS,") || word.includes("future.")
                  ? "text-white font-medium"
                  : ""
              }
            >
              {word}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
