"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_MESSAGES = [
  "Connecting to global transit networks...",
  "Calibrating flight navigation vectors...",
  "Retrieving luxury hotel inventories...",
  "Mapping coach and train terminal grids...",
  "Syncing real-time transactional pathways...",
  "Calibrating quantum booking matrix...",
  "AeroGlide engine initialized successfully."
];

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [percent, setPercent] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // 1. Percentage counter animation
    const duration = 2400; // 2.4s total loading time
    const intervalTime = 24;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setPercent(progress);

      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(onComplete, 600); // Allow fade-out animation to complete
        }, 300);
      }
    }, intervalTime);

    // 2. Cycling messages
    const messageTimer = setInterval(() => {
      setMessageIndex(prev => (prev < LOADING_MESSAGES.length - 1 ? prev + 1 : prev));
    }, 380);

    return () => {
      clearInterval(timer);
      clearInterval(messageTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020308] select-none"
        >
          {/* Subtle cosmic background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-cyan-500/10 blur-[80px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full bg-violet-600/10 blur-[60px]" />

          {/* Central Animated Compass and Rings */}
          <div className="relative w-48 h-48 flex items-center justify-center mb-8">
            {/* Outer Orbit Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute w-full h-full border border-dashed border-cyan-500/20 rounded-full"
            />
            
            {/* Middle Orbit Ring */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute w-[80%] h-[80%] border border-cyan-400/30 rounded-full"
            />

            {/* Glowing Orb Node */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-[60%] h-[60%] bg-[#080b18] rounded-full border border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.15)]"
            />

            {/* Flying airplane silhouette SVG revolving around */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute w-[90%] h-[90%] flex items-start justify-center"
            >
              <div className="text-cyan-400 text-lg glow-cyan-text transform -rotate-45">✈️</div>
            </motion.div>

            {/* Percentage Display */}
            <div className="relative text-3xl font-bold tracking-tighter text-white font-display">
              {percent}<span className="text-cyan-400 text-lg">%</span>
            </div>
          </div>

          {/* Loading Progress Bar */}
          <div className="w-64 h-[2px] bg-slate-950 rounded-full overflow-hidden border border-white/5 mb-4">
            <motion.div 
              className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-cyan-300"
              style={{ width: `${percent}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          {/* Active Setup Text */}
          <div className="h-6 overflow-hidden relative flex justify-center w-80 text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={messageIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 0.75 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="text-xs tracking-wider uppercase font-medium text-slate-300"
              >
                {LOADING_MESSAGES[messageIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
