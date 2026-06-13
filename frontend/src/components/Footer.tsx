"use client";

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal as TerminalIcon, 
  Shield, 
  Send, 
  Sparkles, 
  Network, 
  Globe, 
  Activity, 
  Zap, 
  Disc, 
  Layers 
} from 'lucide-react';

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  alphaSpeed: number;
  color: string;
}

export default function Footer() {
  const [activeNetwork, setActiveNetwork] = useState<'sol-3' | 'centauri-a' | 'kepler-186'>('sol-3');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "Calibrating AeroGlide quantum matrix...",
    "Stellar terminal link: established.",
    "System security clearance: QUANTUM_OK."
  ]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0, ra: "00h 00m", dec: "+00° 00'" });

  const footerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000, active: false });

  // 1. Particle Starfield Canvas Engine with Cursor Gravity & Line Vectors
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#ffffff'];

    const initCanvas = () => {
      if (!canvas || !footerRef.current) return;
      const rect = footerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      // Density-based star counts
      const starCount = Math.floor((canvas.width * canvas.height) / 14000);
      stars = Array.from({ length: Math.min(starCount, 90) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.8 + 0.5,
        alpha: Math.random(),
        alphaSpeed: 0.005 + Math.random() * 0.01,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
    };

    initCanvas();

    // Resize listener
    const handleResize = () => {
      initCanvas();
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mX = mousePos.current.x;
      const mY = mousePos.current.y;
      const mActive = mousePos.current.active;

      // Draw all stars & connect lines
      stars.forEach((star, index) => {
        // Move
        star.x += star.vx;
        star.y += star.vy;

        // Pulse transparency
        star.alpha += star.alphaSpeed;
        if (star.alpha > 1 || star.alpha < 0.1) {
          star.alphaSpeed = -star.alphaSpeed;
        }

        // Star screen wraps
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;

        // Cursor Gravity/Pull
        if (mActive) {
          const dx = mX - star.x;
          const dy = mY - star.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            // Apply slight gravitational force
            const force = (180 - dist) / 180;
            star.x += (dx / dist) * force * 0.45;
            star.y += (dy / dist) * force * 0.45;
          }
        }

        // Draw individual star nodes
        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.shadowBlur = star.size > 1.2 ? 6 : 0;
        ctx.shadowColor = star.color;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Connect closely adjacent stars with fine, low-opacity lines
        for (let j = index + 1; j < stars.length; j++) {
          const target = stars[j];
          const dist = Math.hypot(target.x - star.x, target.y - star.y);
          if (dist < 90) {
            const alpha = (90 - dist) / 90 * 0.06;
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(star.x, star.y);
            ctx.lineTo(target.x, target.y);
            ctx.stroke();
          }
        }

        // Connect star to mouse pointer (if active)
        if (mActive) {
          const dx = mX - star.x;
          const dy = mY - star.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const alpha = (130 - dist) / 130 * 0.16;
            // Shimmering color based on star's signature color
            ctx.strokeStyle = star.color === '#ffffff' ? `rgba(6, 182, 212, ${alpha})` : star.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba');
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(star.x, star.y);
            ctx.lineTo(mX, mY);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 2. Simulated CRT Log Telemetry Updates
  useEffect(() => {
    const logPool = [
      "Synched hyper-rail superposition JFK-CDG.",
      "Quantum ledger validation node #809: OK.",
      "Carbon offset certified: 94.2% Net Zero.",
      "Stellar cruise vector locked: MARS_EXPRESS.",
      "Laser clearance keys refreshed successfully.",
      "Superfast Bullet boarding gate token compiled.",
      "Deepspace communication relay online (Ping: 42ms)."
    ];

    const interval = setInterval(() => {
      const randomLog = logPool[Math.floor(Math.random() * logPool.length)];
      const timestamp = new Date().toLocaleTimeString();
      setTerminalLogs(prev => {
        const next = [...prev, `[${timestamp}] ${randomLog}`];
        return next.slice(-4); // Keep last 4 logs
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // 3. Telemetry Tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);

    // Dynamic RA & DEC coordinates based on relative position
    const raHours = Math.floor((x / rect.width) * 24);
    const raMinutes = Math.floor(((x / rect.width) * 24 % 1) * 60);
    const decDeg = Math.round(((y / rect.height) * 180) - 90);
    const decMin = Math.abs(Math.round((((y / rect.height) * 180 % 1) * 60)));

    setCoords({
      x,
      y,
      ra: `${raHours.toString().padStart(2, '0')}h ${raMinutes.toString().padStart(2, '0')}m`,
      dec: `${decDeg >= 0 ? '+' : ''}${decDeg}° ${decMin.toString().padStart(2, '0')}'`
    });

    mousePos.current = { x, y, active: true };
  };

  const handleMouseEnter = () => {
    mousePos.current.active = true;
  };

  const handleMouseLeave = () => {
    mousePos.current = { x: -1000, y: -1000, active: false };
  };

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
      alert(`Stellar Terminal synched with Node: ${email}`);
    }, 1200);
  };

  return (
    <footer 
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="border-t border-white/10 bg-[#020309] relative pt-24 pb-24 md:pb-12 px-6 overflow-hidden select-none"
    >
      {/* 1. Fully-interactive Starfield Canvas Backdrop */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none opacity-85 z-0"
      />

      {/* Floating Ambient Nebular Glow Backgrounds */}
      <motion.div 
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -30, 40, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none z-0" 
      />
      <motion.div 
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-cyan-400/5 blur-[120px] pointer-events-none z-0" 
      />
      <div className="absolute top-0 right-1/3 w-[250px] h-[250px] rounded-full bg-pink-500/5 blur-[100px] pointer-events-none z-0" />

      {/* Cosmetic Gridline Screen Panel Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.006)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.006)_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none z-0 opacity-80" />

      {/* 2. Interactive SVG Multi-Phase Liquid Waves at Top Border */}
      <div className="absolute left-0 right-0 top-0 h-16 overflow-hidden pointer-events-none opacity-40 z-10">
        <svg className="w-full h-full" viewBox="0 0 1000 100" preserveAspectRatio="none">
          {/* Phase 1: Violet Deep Wave */}
          <motion.path 
            fill="none" 
            stroke="url(#waveViolet)" 
            strokeWidth="1.5"
            animate={{
              d: [
                "M 0 45 Q 250 15 500 45 T 1000 45 L 1000 100 L 0 100 Z",
                "M 0 45 Q 250 65 500 35 T 1000 45 L 1000 100 L 0 100 Z",
                "M 0 45 Q 250 15 500 45 L 1000 100 L 0 100 Z"
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Phase 2: Cyan Middle Wave */}
          <motion.path 
            fill="none" 
            stroke="url(#waveCyan)" 
            strokeWidth="1.2"
            animate={{
              d: [
                "M 0 35 Q 250 55 500 25 T 1000 35 L 1000 100 L 0 100 Z",
                "M 0 35 Q 250 5 500 50 T 1000 35 L 1000 100 L 0 100 Z",
                "M 0 35 Q 250 55 500 25 L 1000 100 L 0 100 Z"
              ]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Phase 3: Pink Foreground Wave */}
          <motion.path 
            fill="none" 
            stroke="url(#wavePink)" 
            strokeWidth="1.8"
            animate={{
              d: [
                "M 0 55 Q 250 25 500 60 T 1000 55 L 1000 100 L 0 100 Z",
                "M 0 55 Q 250 75 500 35 T 1000 55 L 1000 100 L 0 100 Z",
                "M 0 55 Q 250 25 500 60 L 1000 100 L 0 100 Z"
              ]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="waveViolet" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="waveCyan" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0891b2" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="wavePink" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#db2777" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#f472b6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-16 relative z-10">
        
        {/* Col 1: Brand & Cyber Newsletter */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Link href="/" className="flex items-center group w-max py-1">
            <span className="font-display font-black text-2xl tracking-wide bg-gradient-to-r from-white via-slate-100 to-slate-200 bg-clip-text text-transparent group-hover:from-violet-400 group-hover:to-cyan-400 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-all duration-500 select-none">
              Aero<span className="text-cyan-400 font-light group-hover:text-white transition-colors duration-500">Glide</span>
            </span>
          </Link>
          
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Decoupled transit networks syncing global nodes through cryptographically secured transaction channels and real-time visual telemetries.
          </p>

          {/* Sync Console Form */}
          <div className="flex flex-col gap-3 mt-1">
            <div className="flex items-center gap-1.5 text-[9px] uppercase font-extrabold tracking-widest text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Link Stellar Node</span>
            </div>
            <form onSubmit={handleSubscribeSubmit} className="flex items-center w-full max-w-xs relative group">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="node@aeroglide.net" 
                className="w-full bg-[#050614]/80 backdrop-blur-sm border border-white/10 rounded-xl py-2.5 px-3.5 pr-24 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all"
              />
              <button 
                type="submit"
                disabled={subscribed}
                className="absolute right-1 top-1 bottom-1 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 disabled:from-slate-800 disabled:to-slate-900 text-white font-bold text-[9px] px-4 rounded-lg uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_12px_rgba(6,182,212,0.3)] active:scale-95 cursor-pointer flex items-center gap-1"
              >
                {subscribed ? (
                  <span className="animate-pulse">Syncing...</span>
                ) : (
                  <>
                    <span>Verify</span>
                    <Send className="w-2.5 h-2.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Col 2: Navigation Links Grid */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-[10px] uppercase font-extrabold tracking-widest text-cyan-400 flex items-center gap-1.5 border-b border-cyan-500/20 pb-1 w-max pr-6">
            <Globe className="w-3.5 h-3.5" />
            <span>Transit Grids</span>
          </h4>
          <div className="flex flex-col gap-3 text-xs text-slate-400 font-medium">
            {[
              { label: "Quantum Flights", href: "/search" },
              { label: "Luxury Hotels", href: "/search" },
              { label: "Coach Sleeper", href: "/search" },
              { label: "Superfast Bullet", href: "/search" }
            ].map((link, idx) => (
              <Link 
                key={idx}
                href={link.href} 
                className="relative group hover:text-cyan-400 transition-all duration-300 w-max flex items-center gap-1.5"
              >
                {/* Neon hover dot indicator */}
                <span className="w-1 h-1 rounded-full bg-cyan-400 scale-0 group-hover:scale-100 transition-transform duration-300 absolute -left-2.5" />
                <span className="group-hover:translate-x-1.5 transition-transform duration-300">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Col 3: Technical Node & Animated 3D Holographic Orbit Radar */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <h4 className="text-[10px] uppercase font-extrabold tracking-widest text-violet-400 flex items-center gap-1.5 border-b border-violet-500/20 pb-1 w-max pr-6">
            <Network className="w-3.5 h-3.5" />
            <span>Core Network</span>
          </h4>
          
          {/* Environment Selector Tabs */}
          <div className="flex bg-[#060718]/90 border border-white/5 p-0.5 rounded-lg">
            {(['sol-3', 'centauri-a', 'kepler-186'] as const).map((net) => (
              <button
                key={net}
                onClick={() => setActiveNetwork(net)}
                className={`flex-1 text-[8px] uppercase tracking-wider py-1.5 rounded-md font-extrabold transition-all duration-300 cursor-pointer ${
                  activeNetwork === net
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-cyan-500/20'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {net.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Interactive holographic space visualizer radar */}
          <div className="h-28 rounded-2xl bg-[#03040c]/70 border border-white/5 relative overflow-hidden flex items-center justify-center p-2">
            <div className="absolute inset-0 bg-[radial-gradient(rgba(139,92,246,0.06)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
            
            {/* Holographic sweeps */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: activeNetwork === 'sol-3' ? 8 : activeNetwork === 'centauri-a' ? 5 : 3, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 rounded-full border border-dashed border-cyan-500/10 flex items-center justify-center"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 -mt-10 animate-pulse shadow-[0_0_10px_#06b6d4]" />
              </motion.div>
            </div>

            {/* Orbiting structure in 3D perspective */}
            <div className="w-full h-full flex items-center justify-center relative" style={{ perspective: '800px' }}>
              <motion.div 
                key={activeNetwork}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ transformStyle: 'preserve-3d', rotateX: 62 }}
                className="w-24 h-24 relative flex items-center justify-center"
              >
                {/* Dynamic solar system ring representations */}
                {activeNetwork === 'sol-3' && (
                  <>
                    <div className="w-20 h-20 rounded-full border border-cyan-500/20 absolute" />
                    <div className="w-14 h-14 rounded-full border border-violet-500/20 absolute" />
                    {/* Orbiting planets */}
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                      className="absolute w-20 h-20 flex items-center justify-center"
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 absolute left-0 shadow-[0_0_8px_#06b6d4]" />
                    </motion.div>
                    <motion.div 
                      animate={{ rotate: -360 }}
                      transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
                      className="absolute w-14 h-14 flex items-center justify-center"
                    >
                      <div className="w-2 h-2 rounded-full bg-violet-400 absolute right-0 shadow-[0_0_8px_#8b5cf6]" />
                    </motion.div>
                    {/* Center star */}
                    <div className="w-4 h-4 rounded-full bg-emerald-400/80 animate-ping absolute" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400 absolute shadow-[0_0_12px_#34d399]" />
                  </>
                )}

                {activeNetwork === 'centauri-a' && (
                  <>
                    {/* Dual Binary systems */}
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                      className="w-18 h-18 absolute rounded-full border border-amber-500/25 flex items-center justify-center"
                    >
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-400 absolute top-0 shadow-[0_0_12px_#fbbf24]" />
                      <div className="w-2 h-2 rounded-full bg-amber-500 absolute bottom-0 shadow-[0_0_8px_#f59e0b]" />
                    </motion.div>
                    <div className="w-6 h-6 rounded-full border border-pink-500/30 absolute animate-pulse" />
                  </>
                )}

                {activeNetwork === 'kepler-186' && (
                  <>
                    <div className="w-24 h-24 rounded-full border border-dashed border-pink-500/30 absolute" />
                    <div className="w-18 h-18 rounded-full border border-dashed border-cyan-500/20 absolute" />
                    <div className="w-10 h-10 rounded-full border border-violet-500/20 absolute" />
                    {/* 3 Intersecting orbital bodies */}
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute w-24 h-24 flex items-center justify-center"
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-pink-500 absolute top-0 shadow-[0_0_10px_#ec4899]" />
                    </motion.div>
                    <motion.div 
                      animate={{ rotate: -240 }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                      className="absolute w-18 h-18 flex items-center justify-center"
                    >
                      <div className="w-2 h-2 rounded-full bg-cyan-400 absolute left-0 shadow-[0_0_8px_#06b6d4]" />
                    </motion.div>
                    <motion.div 
                      animate={{ rotate: 180 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute w-10 h-10 flex items-center justify-center"
                    >
                      <div className="w-2 h-2 rounded-full bg-violet-400 absolute bottom-0 shadow-[0_0_8px_#8b5cf6]" />
                    </motion.div>
                  </>
                )}
              </motion.div>
            </div>
            
            {/* HUD Calibration tags */}
            <div className="absolute bottom-1 right-2 flex items-center gap-1 font-mono text-[7px] text-slate-500 uppercase tracking-widest">
              <span className="w-1 h-1 rounded-full bg-cyan-400 animate-ping" />
              <span>{activeNetwork} HUD</span>
            </div>
          </div>
        </div>

        {/* Col 4: High-Tech Retro CRT Terminal Console */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-[10px] uppercase font-extrabold tracking-widest text-emerald-400 flex items-center gap-1.5 border-b border-emerald-500/20 pb-1 w-max pr-6">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Terminal Log</span>
          </h4>
          
          <div className="relative h-28 bg-[#030604] border border-emerald-500/20 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(16,185,129,0.08)] flex flex-col p-2.5">
            {/* CRT Screen Scanline Mask */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] pointer-events-none z-20" />
            {/* Screen Glass reflection flare */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-emerald-500/[0.02] to-emerald-500/[0.04] pointer-events-none z-20" />
            
            {/* Laser scanning vertical sweep */}
            <motion.div 
              animate={{ y: [-110, 110] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-0.5 bg-emerald-500/10 shadow-[0_0_6px_rgba(16,185,129,0.3)] pointer-events-none z-20" 
            />

            {/* Glowing Phosphor Log Content */}
            <div className="flex-1 font-mono text-[7.5px] text-emerald-400/90 leading-tight space-y-1 z-10 select-text overflow-hidden">
              <AnimatePresence initial={false}>
                {terminalLogs.map((log, i) => (
                  <motion.div 
                    key={log + i}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35 }}
                    className="truncate drop-shadow-[0_0_2px_rgba(16,185,129,0.4)]"
                  >
                    <span className="text-emerald-600/80 select-none mr-1">&gt;</span>
                    {log}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {/* Flickering input indicator */}
            <div className="mt-1 flex items-center font-mono text-[7.5px] text-emerald-500/60 z-10 select-none">
              <span>aeroglide-core$</span>
              <motion.span 
                animate={{ opacity: [1, 0, 1] }} 
                transition={{ duration: 1, repeat: Infinity }} 
                className="w-1.5 h-2.5 bg-emerald-400 ml-1 inline-block" 
              />
            </div>
          </div>
        </div>

      </div>

      {/* Cybernetic Telemetry / Coordinate HUD Panel */}
      <div className="max-w-7xl mx-auto mb-8 bg-[#040515]/40 border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 select-none relative z-10 backdrop-blur-sm">
        <div className="absolute inset-0 rounded-2xl bg-cyan-500/[0.01] pointer-events-none" />
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900/80 border border-white/10 flex items-center justify-center text-cyan-400 shadow-md">
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <div className="text-[8px] uppercase font-extrabold tracking-wider text-slate-500">Telemetry Target Tracker</div>
            <div className="text-[10px] text-slate-300 font-bold font-mono uppercase mt-0.5">Mouse Grid relative coordinate matrices</div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 font-mono text-[9px] uppercase tracking-wider font-extrabold">
          <div className="flex flex-col gap-0.5">
            <span className="text-slate-500 text-[8px]">Delta X</span>
            <span className="text-slate-200">{coords.x}px</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-slate-500 text-[8px]">Delta Y</span>
            <span className="text-slate-200">{coords.y}px</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-slate-500 text-[8px]">Declination</span>
            <span className="text-cyan-400">{coords.dec}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-slate-500 text-[8px]">Right Ascension</span>
            <span className="text-violet-400">{coords.ra}</span>
          </div>
        </div>
      </div>

      {/* Bottom Credit Area */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center select-none relative z-10">
        <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase flex items-center gap-1.5">
          <span>© 2026 AeroGlide Systems Inc.</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[9px] text-slate-600 font-sans font-bold">ALL MATRIX SECURED.</span>
        </p>
        <div className="flex gap-5 text-[9px] uppercase font-black tracking-widest text-slate-400">
          <span className="hover:text-cyan-400 transition-all duration-300 cursor-pointer">Security Ledger</span>
          <span className="hover:text-cyan-400 transition-all duration-300 cursor-pointer">Compliance Core</span>
          <span className="hover:text-cyan-400 transition-all duration-300 cursor-pointer">Node Terms</span>
        </div>
      </div>

    </footer>
  );
}
