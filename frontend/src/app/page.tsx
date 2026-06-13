"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Globe3D from '@/components/Globe3D';
import Footer from '@/components/Footer';
import { Plane, Hotel, Bus, Train, ArrowRight, Compass, Shield, Sparkles, Activity, Layers, Star, Navigation, Zap, ShieldCheck } from 'lucide-react';

const mockLocations = [
  { name: "London Heathrow", code: "LHR", city: "London", country: "United Kingdom", lat: 51.5074, lng: -0.1278 },
  { name: "John F. Kennedy Intl", code: "JFK", city: "New York", country: "United States", lat: 40.7128, lng: -74.0060 },
  { name: "Haneda Airport", code: "HND", city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503 },
  { name: "Dubai International", code: "DXB", city: "Dubai", country: "United Arab Emirates", lat: 25.2048, lng: 55.2708 },
  { name: "Schiphol Airport", code: "AMS", city: "Amsterdam", country: "Netherlands", lat: 52.3676, lng: 4.9041 },
  { name: "Sydney Airport", code: "SYD", city: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093 }
];

const fleetSpecifications = {
  flight: [
    { name: "AeroGlide Star-Clipper", speed: "Mach 4.5", capacity: "180 Passengers", propulsion: "Fusion Air-Breathing Scramjet", comfort: "First-Class Private Pods with Zero-G Recliners", detail: "Designed for hypersonic trans-oceanic pathways. Includes dedicated neural interfaces and stardust observation decks.", speedVal: 95, capVal: 70, comfortVal: 98 },
    { name: "Aurora Stratus Jet", speed: "Mach 2.2", capacity: "92 Passengers", propulsion: "Hybrid Electric Plasma Jet", comfort: "Bio-Luminescent Lighting & Atmospheric Cabins", detail: "Optimal speed and eco-friendly corridors. Tailored for absolute quietness and aura-based stress relief systems.", speedVal: 72, capVal: 40, comfortVal: 90 }
  ],
  hotel: [
    { name: "Obsidian Heights Sky-Resort", speed: "Orbit-Stationed", capacity: "350 Suites", propulsion: "Geostationary Stabilizer", comfort: "360° Glass Nebula Views & Gravity Pools", detail: "Luxury apartments perched on top of high-latitude skylines. Features dedicated private drone pads and holographic butler pods.", speedVal: 10, capVal: 95, comfortVal: 99 },
    { name: "Crystal Canopy Biodomes", speed: "Terrestrial Dome", capacity: "80 Luxury Domes", propulsion: "Geothermal Heat Matrices", comfort: "Self-Sustaining Rainforest Glass Pods", detail: "Luxury biodomes situated inside alpine valleys. Fully soundproofed rooms offering natural star-sight arrays.", speedVal: 5, capVal: 35, comfortVal: 88 }
  ],
  bus: [
    { name: "Scania Zephyr Double-Decker", speed: "160 km/h", capacity: "42 Sleepers", propulsion: "Hydrogen Pulse-Cell Engine", comfort: "Individual Smart Capsules with Temp-Controls", detail: "Double-decker Scania cruisers equipped with fast USB charging ports, smart privacy blinds, and anti-nausea magnetic levelers.", speedVal: 25, capVal: 25, comfortVal: 82 },
    { name: "Zephyr Nomad Coach", speed: "140 km/h", capacity: "28 Premium Sleepers", propulsion: "Solid-State Electric Batteries", comfort: "Pneumatic Mattress & Sound Dampening Shield", detail: "Inter-regional long-haul coaches with onboard micro-kitchens and individual entertainment consoles.", speedVal: 20, capVal: 15, comfortVal: 80 }
  ],
  train: [
    { name: "Supra-Bullet MagLev 9000", speed: "620 km/h", capacity: "480 Cabins", propulsion: "Superconducting Magnetic Levitation", comfort: "Pressurized Quantum Cabins & Dining Carrooms", detail: "Inter-continental hyper bullet train connecting key regional capital nodes. Magnetic suspension guarantees zero friction transit.", speedVal: 85, capVal: 90, comfortVal: 92 },
    { name: "Orient Chronos Express", speed: "350 km/h", capacity: "120 Royal Berths", propulsion: "Induction Linear Rail Thrusters", comfort: "Classic Mahogany Styling & Private Shower Suites", detail: "A premium luxury railway combining heritage design with futuristic induction motors. Features custom lounge viewing cars.", speedVal: 55, capVal: 50, comfortVal: 96 }
  ]
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'flight' | 'hotel' | 'bus' | 'train'>('flight');
  
  // Interactive Globe States
  const [globeSource, setGlobeSource] = useState(mockLocations[0]); // London
  const [globeDest, setGlobeDest] = useState(mockLocations[2]);   // Tokyo
  const [globeOverlay, setGlobeOverlay] = useState<'routes' | 'density' | 'radar'>('routes');
  const [activeSimulationCard, setActiveSimulationCard] = useState(0);

  // Parallax Scroll bindings
  const { scrollY } = useScroll();
  const yStars = useTransform(scrollY, [0, 1200], [0, 400]);
  const yMountains = useTransform(scrollY, [0, 1200], [0, 200]);
  const yText = useTransform(scrollY, [0, 600], [0, -80]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);

  const categories = [
    { name: "Quantum Flights", desc: "Superposition corridors connecting 100+ terminal networks.", icon: Plane, glow: "group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]", border: "hover:border-cyan-500/30", color: "text-cyan-400" },
    { name: "Nebula Lodges", desc: "Skyline suites and luxury properties tailored to your aura.", icon: Hotel, glow: "group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]", border: "hover:border-violet-500/30", color: "text-violet-400" },
    { name: "Zephyr Coaches", desc: "Berth configurations with real-time GPS tracking grids.", icon: Bus, glow: "group-hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]", border: "hover:border-pink-500/30", color: "text-pink-400" },
    { name: "Hyper bullet Rails", desc: "AC cabins linking inter-continental rail systems.", icon: Train, glow: "group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]", border: "hover:border-emerald-500/30", color: "text-emerald-400" }
  ];

  const activePaths = [
    { from: mockLocations[0], to: mockLocations[2], flight: "AE-241", status: "In Flight", time: "05h 12m left" },
    { from: mockLocations[1], to: mockLocations[3], flight: "AE-802", status: "Boarding", time: "Departs 10m" },
    { from: mockLocations[4], to: mockLocations[1], flight: "AE-094", status: "Ascending", time: "06h 40m left" },
    { from: mockLocations[3], to: mockLocations[5], flight: "AE-740", status: "In Flight", time: "11h 05m left" }
  ];

  const handleSimulatedPathSelect = (idx: number, path: any) => {
    setActiveSimulationCard(idx);
    setGlobeSource(path.from);
    setGlobeDest(path.to);
  };

  return (
    <>
      {/* 1. Cosmic Pre-loader */}
      <Loader onComplete={() => setLoading(false)} />

      {/* Main Page Layout */}
      {!loading && (
        <div className="relative min-h-screen overflow-hidden bg-[#020308] text-slate-100 font-sans">
          
          {/* Floating Transparent Glass Navbar */}
          <Navbar />

          {/* Glowing stardust floaters for cosmic feel */}
          <div className="absolute top-[20vh] left-[15vw] w-2 h-2 rounded-full bg-cyan-400 animate-ping opacity-60 pointer-events-none" />
          <div className="absolute top-[60vh] right-[10vw] w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse opacity-40 pointer-events-none" />
          <div className="absolute top-[120vh] left-[8vw] w-2 h-2 rounded-full bg-pink-400 animate-pulse opacity-50 pointer-events-none" />
          <div className="absolute top-[210vh] right-[15vw] w-1 h-1 rounded-full bg-emerald-400 animate-ping opacity-40 pointer-events-none" />

          {/* 2. Parallax Hero Section */}
          <section className="relative h-[90vh] md:h-[100vh] w-full flex items-center justify-center overflow-hidden border-b border-white/5 select-none">
            {/* Background Layer 1: Cosmic Stars */}
            <motion.div 
              style={{ y: yStars }}
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/40 via-[#03040c] to-[#020308] pointer-events-none"
            >
              {/* Glowing decorative stardust dots */}
              <div className="absolute top-24 left-1/4 w-1 h-1 rounded-full bg-cyan-400 opacity-60 blur-xs" />
              <div className="absolute top-48 right-1/3 w-1.5 h-1.5 rounded-full bg-violet-400 opacity-40 blur-xs" />
              <div className="absolute top-96 left-1/3 w-0.5 h-0.5 rounded-full bg-white opacity-80" />
              <div className="absolute top-36 right-1/4 w-1 h-1 rounded-full bg-pink-400 opacity-50" />
            </motion.div>

            {/* Background Layer 2: Neon Mountain Silhouette */}
            <motion.div 
              style={{ y: yMountains }}
              className="absolute bottom-0 inset-x-0 h-96 bg-gradient-to-t from-[#020308] via-[#050716]/60 to-transparent pointer-events-none"
            >
              <svg className="absolute bottom-0 w-full h-48 text-[#03040e]/90 fill-current animate-pulse duration-[8000ms]" viewBox="0 0 1440 200" preserveAspectRatio="none">
                <path d="M0,128L120,117.3C240,107,480,85,720,90.7C960,96,120,128,1320,138.7L1440,149.3L1440,200L1320,200C1200,200,960,200,720,200C480,200,240,200,120,200L0,200Z" />
              </svg>
            </motion.div>

            {/* Foreground Layer 3: Text & Primary CTA */}
            <motion.div 
              style={{ y: yText, opacity: opacityText }}
              className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center"
            >
              {/* Text Reveal 1: Staggered Tag */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/25 text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next-Gen Booking Matrix</span>
              </motion.div>

              {/* Text Reveal 2: Massive title header */}
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-white max-w-3xl">
                Experience the Future of{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent glow-cyan-text">
                  Transit
                </span>
              </h1>

              {/* Description */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="text-slate-400 text-sm sm:text-base mt-6 max-w-lg leading-relaxed font-medium"
              >
                AeroGlide unifies global airline networks, luxury suites, sleeper lines, and high-speed rail systems under one immersive, glass-molded dashboard.
              </motion.p>

              {/* Hero CTA button */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                className="mt-10 animate-bounce-slow"
              >
                <Link 
                  href="/search?activate=true"
                  className="group relative flex items-center gap-2.5 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold px-8 py-3.5 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.25)] hover:shadow-[0_0_35px_rgba(6,182,212,0.55)] transition-all duration-300 transform active:scale-95 cursor-pointer"
                >
                  <span>Explore Corridors</span>
                  <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Subtle atmospheric haze overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#020308] to-transparent pointer-events-none" />
          </section>

          {/* 3. Feature Showcases Grid */}
          <section className="relative py-24 px-6 max-w-7xl mx-auto z-10 bg-[#020308]">
            <div className="text-center mb-16 select-none">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                One Console. Four Transit Nodes.
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-3 uppercase tracking-wider font-bold">
                Seamless booking, seat configurations, and live receipts
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`group glass-panel neon-glow-cyan glass-glare p-6 rounded-2xl border-white/5 flex flex-col justify-between h-56 transition-all duration-300 ${cat.border} cursor-default`}
                  >
                    <div>
                      <div className={`w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-cyan-400 group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-violet-600 group-hover:to-cyan-400 transition-all duration-500 ${cat.glow}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      
                      <h3 className={`font-display font-bold text-slate-100 text-base tracking-wide mt-5 group-hover:${cat.color} transition-colors duration-300`}>
                        {cat.name}
                      </h3>
                      
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-4">
                      <span>Grid Live</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Promotional Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-16 glass-panel p-8 md:p-12 rounded-3xl border-white/5 overflow-hidden relative flex flex-col md:flex-row items-center justify-between gap-8"
            >
              {/* Ambient circular glow */}
              <div className="absolute -left-16 -top-16 w-32 h-32 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />
              <div className="absolute -right-16 -bottom-16 w-32 h-32 bg-cyan-400/10 blur-3xl rounded-full pointer-events-none" />

              <div className="max-w-xl text-left">
                <div className="flex items-center gap-1.5 text-[9px] uppercase font-extrabold tracking-widest text-cyan-400 mb-3 bg-cyan-950/20 border border-cyan-500/25 px-2.5 py-0.5 rounded-full w-max shadow-sm">
                  <Shield className="w-3 h-3 text-cyan-400" />
                  <span>Military Grade Cybersecurity</span>
                </div>
                
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-wide leading-tight">
                  Calibrated for real-time transactions & secure check-ins.
                </h3>
                
                <p className="text-xs text-slate-400 mt-4 leading-relaxed max-w-md">
                  Every boarding ticket generates a dynamic verification hash synced with active regional scanners, keeping your identity locked.
                </p>
              </div>

              <Link
                href="/search?activate=true"
                className="flex items-center gap-2 px-8 py-3.5 bg-white text-slate-950 hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] font-bold text-xs rounded-xl transition-all duration-300 uppercase tracking-widest group cursor-pointer"
              >
                <span>Explore Corridors</span>
                <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </Link>
            </motion.div>
          </section>

          {/* ====== NEW SECTION 1: GLOBAL ORBITAL TELEMETRY OPERATIONS DASHBOARD ====== */}
          <section className="relative py-24 px-6 max-w-7xl mx-auto z-10 border-t border-white/5 bg-[#020308]">
            <div className="text-center mb-16 select-none">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Global Operations Telemetry
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-3 uppercase tracking-wider font-bold">
                Monitor active paths on the 3D grid and toggle atmospheric layers
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Side: 3D interactive Globe canvas (7 Columns) */}
              <div className="lg:col-span-7 relative">
                <Globe3D 
                  locations={mockLocations}
                  selectedFrom={globeSource}
                  selectedTo={globeDest}
                />
                
                {/* Globe Active Indicator overlays */}
                <div className="absolute top-4 right-4 z-10 glass-panel p-2 px-3 rounded-lg border-white/5 text-[9px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span>Stardust Telemetry Live</span>
                </div>
              </div>

              {/* Right Side: Operations Control Deck (5 Columns) */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                
                {/* Visual Telemetry Controls */}
                <div className="glass-panel p-6 rounded-2xl border-white/5 flex flex-col gap-4">
                  <h3 className="font-display font-black text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    <span>Control Console</span>
                  </h3>
                  
                  {/* Layer switching tabs */}
                  <div className="flex bg-[#040514] border border-white/5 p-1 rounded-xl">
                    {[
                      { key: 'routes', label: 'Active Paths', color: 'hover:text-cyan-400' },
                      { key: 'density', label: 'Solar Wave', color: 'hover:text-violet-400' },
                      { key: 'radar', label: 'Grid Shield', color: 'hover:text-pink-400' }
                    ].map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setGlobeOverlay(tab.key as any)}
                        className={`flex-1 py-2 text-[9px] uppercase tracking-wider font-black rounded-lg transition-all ${
                          globeOverlay === tab.key
                            ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md'
                            : `text-slate-500 ${tab.color}`
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Core feedback stats */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-[#050614] border border-white/5 rounded-xl p-3 flex flex-col gap-0.5">
                      <span className="text-[8px] uppercase tracking-widest text-slate-500">Overlay State</span>
                      <span className="text-[10px] text-cyan-400 font-extrabold uppercase font-mono">
                        {globeOverlay === 'routes' && 'FLIGHTS SECURED'}
                        {globeOverlay === 'density' && 'SOLAR RADIATION SYNC'}
                        {globeOverlay === 'radar' && 'MAGNETIC GRID ON'}
                      </span>
                    </div>
                    <div className="bg-[#050614] border border-white/5 rounded-xl p-3 flex flex-col gap-0.5">
                      <span className="text-[8px] uppercase tracking-widest text-slate-500">Operations Node</span>
                      <span className="text-[10px] text-violet-400 font-extrabold uppercase font-mono">SOL-CORE-3</span>
                    </div>
                  </div>
                </div>

                {/* Simulated active routes logs */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-[10px] uppercase font-black text-slate-500 tracking-wider px-1">Interactive Pathways Queue</h4>
                  <div className="flex flex-col gap-2.5">
                    {activePaths.map((path, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleSimulatedPathSelect(idx, path)}
                        className={`glass-panel p-3.5 rounded-xl border-white/5 hover:border-cyan-500/25 flex items-center justify-between transition-all duration-300 cursor-pointer ${
                          activeSimulationCard === idx 
                            ? 'bg-[#0a0d24] border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.15)] translate-x-1.5' 
                            : 'hover:bg-slate-900/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg bg-slate-950 border flex items-center justify-center font-mono text-[9px] font-bold ${
                            activeSimulationCard === idx ? 'border-cyan-400 text-cyan-400' : 'border-white/5 text-slate-400'
                          }`}>
                            {path.flight}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white leading-tight">
                              {path.from.city} → {path.to.city}
                            </div>
                            <span className="text-[8px] font-mono text-slate-500 uppercase mt-0.5 block">
                              {path.from.code} to {path.to.code}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="flex items-center gap-1 justify-end">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                            <span className="text-[8px] uppercase font-extrabold tracking-widest text-cyan-400 font-mono">{path.status}</span>
                          </div>
                          <span className="text-[9px] font-bold text-slate-500 font-mono mt-0.5 block">{path.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* 4. Live System Stats Banner */}
          <section className="border-y border-white/5 bg-[#030510]/30 py-16 px-6 relative z-10 select-none">
            <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { label: "Active Transits", val: "4,821 / Hr", glow: "text-cyan-400" },
                { label: "Synced Terminals", val: "142 Nodes", glow: "text-violet-400" },
                { label: "Carbon Neutrality", val: "88.4% Net", glow: "text-emerald-400" },
                { label: "Gate Clearance", val: "100% Secure", glow: "text-pink-400" }
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-1.5 select-none animate-pulse">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500">{stat.label}</span>
                  <span className={`text-2xl sm:text-3xl font-black font-display ${stat.glow}`}>{stat.val}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ====== NEW SECTION 2: FLEET SPECIFICATION MATRIX (TABS) ====== */}
          <section className="py-24 px-6 max-w-7xl mx-auto z-10 bg-[#020308]">
            <div className="text-center mb-16 select-none">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Vessel & Core Accommodation Matrix
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-3 uppercase tracking-wider font-bold">
                Inspect high-fidelity technical specs of active transit fleets
              </p>
            </div>

            {/* Spec matrix tabs */}
            <div className="flex justify-center gap-2.5 sm:gap-4 mb-12 select-none">
              {[
                { key: 'flight', label: 'Scramjets', icon: Plane, glow: 'hover:border-cyan-500/20 active:text-cyan-400' },
                { key: 'hotel', label: 'Sky-Suites', icon: Hotel, glow: 'hover:border-violet-500/20 active:text-violet-400' },
                { key: 'bus', label: 'Hydrogen Sleepers', icon: Bus, glow: 'hover:border-pink-500/20 active:text-pink-400' },
                { key: 'train', label: 'MagLev Rails', icon: Train, glow: 'hover:border-emerald-500/20 active:text-emerald-400' }
              ].map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      isSelected
                        ? 'bg-white text-slate-950 border-white shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                        : `bg-[#040512]/60 border-white/5 text-slate-400 hover:text-white ${tab.glow}`
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Spec layout panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              <AnimatePresence mode="popLayout">
                {fleetSpecifications[activeTab].map((vessel, i) => (
                  <motion.div
                    key={vessel.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="glass-panel p-6 sm:p-8 rounded-3xl border-white/5 flex flex-col justify-between relative overflow-hidden group"
                  >
                    {/* Glowing highlight corner */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-400/5 to-transparent rounded-full blur-xl pointer-events-none" />

                    <div>
                      {/* Title Segment */}
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <span className="text-[9px] uppercase font-mono tracking-widest text-cyan-400 font-extrabold flex items-center gap-1">
                            <Star className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                            <span>Vessel Specification</span>
                          </span>
                          <h3 className="font-display font-black text-xl text-white mt-1.5 tracking-wide group-hover:text-cyan-400 transition-colors">
                            {vessel.name}
                          </h3>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/5 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 transition-colors">
                          <Navigation className="w-4.5 h-4.5" />
                        </div>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed mt-4">
                        {vessel.detail}
                      </p>

                      {/* Technical Specs Checklist */}
                      <div className="flex flex-col gap-3 mt-6 border-y border-white/5 py-5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Propulsion</span>
                          <span className="font-bold text-slate-200">{vessel.propulsion}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Max Velocity</span>
                          <span className="font-bold text-cyan-400 font-mono">{vessel.speed}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Cabin Layout</span>
                          <span className="font-bold text-slate-200">{vessel.comfort}</span>
                        </div>
                      </div>
                    </div>

                    {/* Spec stat bars */}
                    <div className="flex flex-col gap-3 mt-6">
                      {/* Metric 1 */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wide">
                          <span className="text-slate-400">Velocity Efficiency</span>
                          <span className="text-cyan-400">{vessel.speedVal}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#050614] rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${vessel.speedVal}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full"
                          />
                        </div>
                      </div>
                      
                      {/* Metric 2 */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wide">
                          <span className="text-slate-400">Atmospheric Comfort Rating</span>
                          <span className="text-violet-400">{vessel.comfortVal}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#050614] rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${vessel.comfortVal}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full"
                          />
                        </div>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>

          {/* 5. Limited Transit Offers */}
          <section className="py-24 px-6 max-w-7xl mx-auto z-10 bg-[#020308]">
            <div className="text-center mb-16 select-none">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Active Corridor Incentives
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-3 uppercase tracking-wider font-bold">
                Limited-time travel pricing secured on core pathways
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Aether Rail: Tokyo to Sydney", code: "BULLET-35", discount: "35% OFF", desc: "Superfast MagLev rail cabins. Secure orientation berths dynamically.", border: "hover:border-emerald-500/25", textGlow: "text-emerald-400", badgeBg: "bg-emerald-950/40 border-emerald-500/20 text-emerald-400", href: "/search?activate=true&type=train&from=HND&to=SYD" },
                { title: "Quantum Air: JFK to Heathrow", code: "FLY-LHR", discount: "Save $150", desc: "First-class luxury lounges with fully integrated In-flight neural Wi-Fi.", border: "hover:border-cyan-500/25", textGlow: "text-cyan-400", badgeBg: "bg-cyan-950/40 border-cyan-500/20 text-cyan-400", href: "/search?activate=true&type=flight&from=JFK&to=LHR" },
                { title: "Zephyr Sleeper: Amsterdam to London", code: "BUS-ZEPHYR", discount: "Save $30", desc: "Premium Scania sleeper coaches with full individual USB charging blinds.", border: "hover:border-purple-500/25", textGlow: "text-purple-400", badgeBg: "bg-purple-950/40 border-purple-500/20 text-purple-400", href: "/search?activate=true&type=bus&from=AMS&to=LHR" }
              ].map((deal, idx) => (
                <div 
                  key={idx} 
                  className={`glass-panel neon-glow-cyan glass-glare p-6 rounded-2xl border-white/5 flex flex-col justify-between h-52 transition-all duration-300 ${deal.border} hover:translate-y-[-4px] hover:shadow-[0_10px_20px_rgba(0,0,0,0.4)] group`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className={`text-[9px] uppercase font-extrabold px-2.5 py-0.5 rounded-full border ${deal.badgeBg}`}>
                        {deal.discount}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500 group-hover:text-slate-300 transition-colors">{deal.code}</span>
                    </div>
                    <h3 className="font-display font-bold text-slate-100 text-sm tracking-wide mt-2 group-hover:text-cyan-400 transition-colors">{deal.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{deal.desc}</p>
                  </div>

                  <Link 
                    href={deal.href}
                    className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 mt-4 w-max ${deal.textGlow} hover:underline`}
                  >
                    <span>Secure Route</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* ====== NEW SECTION 3: UNIVERSAL BOOKING PROTOCOL (STEPS) ====== */}
          <section className="py-24 px-6 max-w-7xl mx-auto z-10 border-t border-white/5 bg-[#020308] select-none">
            <div className="text-center mb-16">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Universal Booking Protocol
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-3 uppercase tracking-wider font-bold">
                Four automated nodes preparing your deep space clearance credentials
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              
              {/* Connecting line overlay between steps (Desktop) */}
              <div className="hidden lg:block absolute top-[52px] left-10 right-10 h-[1px] bg-gradient-to-r from-violet-600/30 via-cyan-500/40 to-pink-500/30 pointer-events-none z-0" />

              {[
                { step: "01", name: "Biometric Crypto Sync", icon: ShieldCheck, desc: "Verify authentication token using high-fidelity secure credentials.", border: "hover:border-cyan-500/30", glow: "group-hover:shadow-[0_0_15px_rgba(6,182,212,0.25)]", color: "text-cyan-400" },
                { step: "02", name: "Corridor Path Plotted", icon: Navigation, desc: "Calculate quantum orbits and timelines connecting global depots.", border: "hover:border-violet-500/30", glow: "group-hover:shadow-[0_0_15px_rgba(139,92,246,0.25)]", color: "text-violet-400" },
                { step: "03", name: "Visual Cabin Matrix", icon: Layers, desc: "Select specific seats, beds, or luxury room layouts via dynamic vector maps.", border: "hover:border-pink-500/30", glow: "group-hover:shadow-[0_0_15px_rgba(236,72,153,0.25)]", color: "text-pink-400" },
                { step: "04", name: "Stellar Pass Issued", icon: Zap, desc: "Receive automated secure QR pass and live receipts instantly on checkout.", border: "hover:border-emerald-500/30", glow: "group-hover:shadow-[0_0_15px_rgba(16,185,129,0.25)]", color: "text-emerald-400" }
              ].map((stepItem, idx) => {
                const StepIcon = stepItem.icon;
                return (
                  <div
                    key={idx}
                    className="group glass-panel p-6 rounded-2xl border-white/5 flex flex-col items-start gap-4 transition-all duration-300 relative z-10 cursor-default hover:translate-y-[-2px]"
                  >
                    {/* Circle Header Icon */}
                    <div className={`w-14 h-14 rounded-full bg-slate-950 border border-white/10 flex items-center justify-center ${stepItem.color} group-hover:bg-gradient-to-tr group-hover:from-violet-600 group-hover:to-cyan-400 group-hover:text-white transition-all duration-500 ${stepItem.glow}`}>
                      <StepIcon className="w-5.5 h-5.5" />
                    </div>

                    {/* Step Label */}
                    <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 group-hover:text-cyan-400 transition-colors uppercase">
                      NODE PROTOCOL {stepItem.step}
                    </span>

                    {/* Details */}
                    <div>
                      <h4 className="font-display font-black text-slate-200 text-sm tracking-wide">
                        {stepItem.name}
                      </h4>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {stepItem.desc}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>
          </section>

          {/* 6. Immersive Testimonials */}
          <section className="py-24 px-6 max-w-7xl mx-auto z-10 border-t border-white/5 bg-[#020308]">
            <div className="text-center mb-16 select-none">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Verified Customer Logs
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-3 uppercase tracking-wider font-bold">
                AeroGlide traveler feedback verified via consensus ledger
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Sarah Jenkins", role: "Frequent Flyer", avatar: "👩‍🚀", log: "The R3F 3D Globe spins dynamically to map my flight corridors, and the seat selectors look incredibly professional. Best design ever!" },
                { name: "Elena Rostova", role: "Sleeper Cruiser", avatar: "👩‍💻", log: "Securing train berths on orient expresses with direct cabin matrices saved me hours of research. Extremely detailed!" },
                { name: "Kenji Sato", role: "Elite stay reviewer", avatar: "👨‍💻", log: "Expanding hotel room lists to choose luxury villas with dedicated butler features was completely seamless. Highly recommended." }
              ].map((rev, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border-white/5 flex flex-col justify-between h-48 hover:shadow-[0_5px_15px_rgba(0,0,0,0.3)] transition-all">
                  <p className="text-xs text-slate-400 leading-relaxed italic">
                    "{rev.log}"
                  </p>
                  <div className="flex items-center gap-3 mt-4 border-t border-white/5 pt-4">
                    <div className="w-9 h-9 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-lg select-none">
                      {rev.avatar}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{rev.name}</h4>
                      <p className="text-[9px] uppercase font-bold tracking-wider text-cyan-400 mt-0.5">{rev.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Majestic & Creative Cybernetic Reusable Footer */}
          <Footer />

        </div>
      )}
    </>
  );
}
