"use client";

import { useState } from "react";
import SmoothScroller from "@/components/SmoothScroller";
import BackgroundEffects from "@/components/BackgroundEffects";
import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Footer from "@/components/Footer";

import { motion } from "framer-motion";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative min-h-screen">
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      
      {!isLoading && (
        <>
          <BackgroundEffects />
          
          {/* Professional Top Left Header */}
          <motion.header 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute top-0 left-0 w-full p-6 md:p-10 z-50 pointer-events-none"
          >
            <div className="flex items-center pointer-events-auto w-fit">
              <img src="/logo.jpeg" alt="AURATECH LABS Logo" className="h-16 md:h-20 w-auto rounded-lg object-contain shadow-lg shadow-neon-cyan/10" />
            </div>
          </motion.header>

          <SmoothScroller>
            <div className="relative z-10 flex flex-col min-h-screen">
              <Hero />
              <Countdown />
              <Footer />
            </div>
          </SmoothScroller>
        </>
      )}
    </main>
  );
}
