"use client";

import React from 'react';
import { Plane, Clock, Info, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

interface Location {
  name: string;
  code: string;
  city: string;
  country: string;
}

interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  from: Location;
  to: Location;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  classes: {
    economy: number;
    business: number;
    firstClass: number;
  };
  amenities: string[];
}

interface FlightCardProps {
  flight: Flight;
  classSelected: string;
  onSelect: (flight: Flight, selectedClass: 'economy' | 'business' | 'firstClass') => void;
}

export default function FlightCard({ flight, classSelected, onSelect }: FlightCardProps) {
  const getPriceForClass = (cls: string) => {
    if (cls.toLowerCase() === 'business') return flight.classes.business;
    if (cls.toLowerCase() === 'first class') return flight.classes.firstClass;
    return flight.classes.economy;
  };

  const selectedClassKey = classSelected.toLowerCase() === 'business' 
    ? 'business' 
    : classSelected.toLowerCase() === 'first class' 
    ? 'firstClass' 
    : 'economy';

  const finalPrice = getPriceForClass(classSelected);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full glass-panel glass-panel-hover p-6 rounded-2xl border-white/5 relative overflow-hidden"
    >
      {/* Decorative vertical gradient accent */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-cyan-400 to-violet-600" />

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        
        {/* Left Section: Airline Logo & Flight No */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(255,255,255,0.02)]">
            {flight.airlineLogo}
          </div>
          <div>
            <h4 className="font-display font-bold text-slate-100 text-sm tracking-wide">{flight.airline}</h4>
            <p className="text-[10px] text-cyan-400 font-semibold uppercase tracking-wider">{flight.flightNumber}</p>
          </div>
        </div>

        {/* Middle Section: Elegant Flight Progress Path */}
        <div className="flex-1 flex items-center justify-center w-full lg:px-8">
          <div className="grid grid-cols-7 w-full items-center text-center">
            
            {/* Origin */}
            <div className="col-span-2 text-left">
              <span className="text-xl font-bold font-display text-slate-100 tracking-tight">{flight.departureTime}</span>
              <h5 className="text-xs font-semibold text-slate-300 mt-0.5">{flight.from.code}</h5>
              <p className="text-[9px] text-slate-500 font-medium truncate">{flight.from.city}</p>
            </div>

            {/* Flight Path Graphic */}
            <div className="col-span-3 flex flex-col items-center justify-center px-2">
              <span className="text-[9px] text-slate-500 font-semibold tracking-wider flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />
                {flight.duration}
              </span>
              
              <div className="relative w-full h-[1px] bg-white/10 my-1.5 flex items-center justify-center">
                <div className="absolute w-2 h-2 rounded-full bg-cyan-500/20 border border-cyan-400/40 left-0" />
                <motion.div 
                  animate={{ x: [ -30, 30 ] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute text-cyan-400 text-xs glow-cyan-text z-10"
                >
                  <Plane className="w-3.5 h-3.5 transform rotate-90" />
                </motion.div>
                <div className="absolute w-2 h-2 rounded-full bg-violet-500/20 border border-violet-400/40 right-0" />
              </div>

              <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-wider">
                {flight.stops === 0 ? "Non-Stop" : `${flight.stops} Stop`}
              </span>
            </div>

            {/* Destination */}
            <div className="col-span-2 text-right">
              <span className="text-xl font-bold font-display text-slate-100 tracking-tight">{flight.arrivalTime}</span>
              <h5 className="text-xs font-semibold text-slate-300 mt-0.5">{flight.to.code}</h5>
              <p className="text-[9px] text-slate-500 font-medium truncate">{flight.to.city}</p>
            </div>

          </div>
        </div>

        {/* Right Section: Pricing and Actions */}
        <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-center w-full lg:w-auto gap-4 lg:border-l lg:border-white/5 lg:pl-6">
          <div className="text-left lg:text-right">
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{classSelected} Class</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xs text-cyan-400 font-bold">$</span>
              <span className="text-2xl font-bold font-display text-white tracking-tight">{finalPrice}</span>
            </div>
            <span className="text-[9px] text-slate-500 font-semibold">Taxes included</span>
          </div>

          <button
            onClick={() => onSelect(flight, selectedClassKey)}
            className="px-5 py-2.5 bg-gradient-to-r from-violet-600/90 to-cyan-500/90 hover:from-violet-500 hover:to-cyan-400 text-white font-bold text-xs rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all duration-300 cursor-pointer"
          >
            Select Seat
          </button>
        </div>

      </div>

      {/* Expanded Amenities Panel */}
      <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center gap-3">
        {flight.amenities.map((amenity, idx) => (
          <span 
            key={idx} 
            className="px-2 py-0.5 rounded-md bg-[#090b1c] border border-white/5 text-[9px] text-slate-400 font-medium flex items-center gap-1"
          >
            <Shield className="w-2.5 h-2.5 text-cyan-400" />
            {amenity}
          </span>
        ))}
      </div>

    </motion.div>
  );
}
