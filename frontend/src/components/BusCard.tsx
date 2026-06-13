"use client";

import React from 'react';
import { Bus, Clock, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface BusData {
  id: string;
  operator: string;
  busType: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  rating: number;
  seatsAvailable: number;
  amenities: string[];
}

interface BusCardProps {
  bus: BusData;
  onSelect: (bus: BusData) => void;
}

export default function BusCard({ bus, onSelect }: BusCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full glass-panel glass-panel-hover p-6 rounded-2xl border-white/5 relative overflow-hidden"
    >
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-purple-400 to-indigo-600" />

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        
        {/* Left Section: Brand & Bus Type */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-xl text-purple-400 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
            <Bus className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-display font-bold text-slate-100 text-sm tracking-wide">{bus.operator}</h4>
              <span className="flex items-center gap-0.5 text-[9px] text-amber-400 bg-amber-500/10 px-1 rounded border border-amber-500/20 font-bold">
                <Star className="w-2.5 h-2.5 fill-current" />
                {bus.rating}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">{bus.busType}</p>
          </div>
        </div>

        {/* Middle Section: Transit Timeline */}
        <div className="flex-1 flex items-center justify-center w-full lg:px-8">
          <div className="grid grid-cols-7 w-full items-center text-center">
            
            {/* Departure */}
            <div className="col-span-2 text-left">
              <span className="text-lg font-bold font-display text-slate-100">{bus.departureTime}</span>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{bus.from}</p>
            </div>

            {/* Path */}
            <div className="col-span-3 flex flex-col items-center justify-center">
              <span className="text-[9px] text-slate-500 font-semibold flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />
                {bus.duration}
              </span>
              <div className="relative w-full h-[1px] bg-white/10 my-1.5 flex items-center justify-center">
                <div className="absolute w-1.5 h-1.5 rounded-full bg-purple-500/40 left-0" />
                <div className="absolute w-1.5 h-1.5 rounded-full bg-indigo-500/40 right-0" />
              </div>
              <span className="text-[9px] text-purple-400 font-bold uppercase tracking-wider">Direct</span>
            </div>

            {/* Arrival */}
            <div className="col-span-2 text-right">
              <span className="text-lg font-bold font-display text-slate-100">{bus.arrivalTime}</span>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{bus.to}</p>
            </div>

          </div>
        </div>

        {/* Right Section: Price & Booking */}
        <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-center w-full lg:w-auto gap-4 lg:border-l lg:border-white/5 lg:pl-6">
          <div className="text-left lg:text-right">
            <span className="text-[9px] bg-purple-950/40 border border-purple-500/20 text-purple-400 font-bold px-2 py-0.5 rounded uppercase tracking-wide">
              {bus.seatsAvailable} seats left
            </span>
            <div className="flex items-baseline gap-1 mt-1.5">
              <span className="text-xs text-cyan-400 font-bold">$</span>
              <span className="text-xl font-bold font-display text-white tracking-tight">{bus.price}</span>
            </div>
          </div>

          <button
            onClick={() => onSelect(bus)}
            className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-400 text-white font-bold text-xs rounded-xl shadow-md transition-all duration-300 cursor-pointer"
          >
            Select Berth
          </button>
        </div>

      </div>

      {/* Expandable Features list */}
      <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center gap-2">
        {bus.amenities.map((amenity, idx) => (
          <span 
            key={idx} 
            className="px-2 py-0.5 rounded-md bg-[#090b1c] border border-white/5 text-[9px] text-slate-500 font-medium flex items-center gap-1"
          >
            <Sparkles className="w-2.5 h-2.5 text-purple-400" />
            {amenity}
          </span>
        ))}
      </div>

    </motion.div>
  );
}
