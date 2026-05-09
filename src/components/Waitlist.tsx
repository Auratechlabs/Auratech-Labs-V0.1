"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
      setEmail("");
    }, 1500);
  };

  return (
    <section className="py-24 relative z-10 flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-card max-w-2xl w-full p-8 md:p-12 rounded-3xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-aurora-purple/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="text-3xl md:text-4xl font-space font-bold mb-4 text-white">
            Join the Waitlist
          </h2>
          <p className="text-white/60 font-inter mb-8 max-w-md">
            Be the first to experience the future. Request early access to our next-generation platform.
          </p>

          <form onSubmit={handleSubmit} className="w-full relative">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center justify-center gap-3 text-neon-cyan bg-neon-cyan/10 py-4 px-6 rounded-full border border-neon-cyan/30"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-inter font-medium tracking-wide">Access requested successfully.</span>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative group flex flex-col sm:flex-row gap-4 sm:gap-0"
                >
                  <div className="relative w-full">
                    <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-white/30 group-focus-within:text-neon-cyan transition-colors duration-300">
                      <Send className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full bg-white/5 border border-white/10 rounded-full sm:rounded-r-none py-4 pl-14 pr-6 text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50 focus:bg-white/10 transition-all duration-300 font-inter"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative sm:-ml-8 px-8 py-4 rounded-full bg-white text-space-black font-space font-bold tracking-wide hover:bg-neon-cyan transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group/btn"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isSubmitting ? "Requesting..." : "Notify Me"}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-aurora-purple opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300"></div>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
