"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 1000); // Wait for fade out
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-space-black"
        >
          {/* Logo / Glitch Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mb-8 flex flex-col items-center"
          >
            <img src="/logo.jpeg" alt="AURATECH LABS Logo" className="h-16 md:h-24 w-auto mb-4 rounded-xl object-contain shadow-lg shadow-aurora-purple/20" />
            <h1 className="text-4xl md:text-6xl font-space font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-white via-neon-cyan to-white text-glow text-center">
              AURATECH
            </h1>
            <p className="text-center text-aurora-purple tracking-[0.4em] text-sm md:text-base mt-2 font-inter uppercase">
              Labs
            </p>
          </motion.div>

          {/* Progress Bar Container */}
          <div className="w-64 h-[2px] bg-white/10 overflow-hidden relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-neon-cyan glow-border"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "circOut" }}
            />
          </div>
          
          {/* Progress Number */}
          <div className="mt-4 font-mono text-neon-cyan/80 text-sm tracking-widest">
            {Math.min(progress, 100)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
