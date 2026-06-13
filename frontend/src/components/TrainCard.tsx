"use client";

import React, { useState } from 'react';
import { Train, Clock, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface TrainClass {
  code: string;
  name: string;
  price: number;
  available: string;
}

interface TrainData {
  id: string;
  name: string;
  number: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  runsOn: string[];
  classes: TrainClass[];
}

interface TrainCardProps {
  train: TrainData;
  onSelect: (train: TrainData, selectedClass: TrainClass) => void;
}

export default function TrainCard({ train, onSelect }: TrainCardProps) {
  const [selectedClassCode, setSelectedClassCode] = useState<string>(train.classes[0].code);

  const activeClass = train.classes.find(c => c.code === selectedClassCode) || train.classes[0];

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full glass-panel glass-panel-hover p-6 rounded-2xl border-white/5 relative overflow-hidden"
    >
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-emerald-400 to-teal-600" />

      {/* Main Header grid */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6">
        
        {/* Train Details */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-xl text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.1)]">
            <Train className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-slate-100 text-sm tracking-wide flex items-center gap-2">
              {train.name}
              <span className="text-[10px] text-slate-500 font-semibold">#{train.number}</span>
            </h4>
            
            {/* Days Train runs */}
            <div className="flex items-center gap-1 mt-1">
              <span className="text-[9px] text-slate-500 font-semibold mr-1 flex items-center gap-0.5">
                <Calendar className="w-2.5 h-2.5" />
                Runs:
              </span>
              {daysOfWeek.map((day, idx) => {
                const isActive = train.runsOn.includes(day);
                return (
                  <span 
                    key={idx} 
                    className={`text-[8px] font-bold px-1 rounded-sm ${
                      isActive 
                        ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20' 
                        : 'text-slate-600'
                    }`}
                  >
                    {day[0]}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Path Grid */}
        <div className="flex-1 flex items-center justify-center w-full lg:px-8">
          <div className="grid grid-cols-7 w-full items-center text-center">
            
            {/* Departure */}
            <div className="col-span-2 text-left">
              <span className="text-lg font-bold font-display text-slate-100">{train.departureTime}</span>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{train.from}</p>
            </div>

            {/* Path line */}
            <div className="col-span-3 flex flex-col items-center justify-center">
              <span className="text-[9px] text-slate-500 font-semibold flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />
                {train.duration}
              </span>
              <div className="relative w-full h-[1px] bg-white/10 my-1.5 flex items-center justify-center">
                <div className="absolute w-1.5 h-1.5 rounded-full bg-emerald-500/40 left-0" />
                <div className="absolute w-1.5 h-1.5 rounded-full bg-teal-500/40 right-0" />
              </div>
              <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">Superfast</span>
            </div>

            {/* Arrival */}
            <div className="col-span-2 text-right">
              <span className="text-lg font-bold font-display text-slate-100">{train.arrivalTime}</span>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{train.to}</p>
            </div>

          </div>
        </div>

      </div>

      {/* Class compartment selector list */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {train.classes.map((cls) => {
          const isSelected = selectedClassCode === cls.code;
          const isAvailable = cls.available.startsWith("Available");
          return (
            <div
              key={cls.code}
              onClick={() => setSelectedClassCode(cls.code)}
              className={`p-3 rounded-xl border cursor-pointer select-none transition-all duration-300 ${
                isSelected
                  ? 'bg-emerald-950/20 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.08)]'
                  : 'bg-[#090b1e]/50 border-white/5 hover:border-white/15'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-200">{cls.name}</span>
                <span className="text-[10px] text-cyan-400 font-bold font-display">{cls.code}</span>
              </div>
              
              <div className="flex items-baseline gap-0.5 mt-2">
                <span className="text-[10px] text-slate-400">$</span>
                <span className="text-sm font-bold text-white">{cls.price}</span>
              </div>

              <div className={`text-[9px] font-bold mt-1.5 flex items-center gap-1 ${
                isAvailable ? 'text-emerald-400' : 'text-amber-400'
              }`}>
                {isAvailable && <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />}
                <span>{cls.available}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Booking Drawer trigger */}
      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        <div className="text-xs text-slate-500 font-medium">
          Fare summary: <span className="text-slate-300 font-semibold">{activeClass.name} ({activeClass.code})</span> selected
        </div>
        
        <button
          onClick={() => onSelect(train, activeClass)}
          className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs rounded-xl shadow-md transition-all duration-300 cursor-pointer"
        >
          Book Cabin
        </button>
      </div>

    </motion.div>
  );
}
