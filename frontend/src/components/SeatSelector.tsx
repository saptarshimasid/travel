"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Info } from 'lucide-react';

interface SeatSelectorProps {
  type: 'flight' | 'bus' | 'train';
  basePrice: number;
  onSeatConfirm: (seats: string[], extraCost: number) => void;
  onCancel: () => void;
}

export default function SeatSelector({ type, basePrice, onSeatConfirm, onCancel }: SeatSelectorProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [extraFee, setExtraFee] = useState(0);

  // Mock seat occupation status (stable hashes)
  const occupiedSeats = new Set(['1A', '2D', '4C', '5F', '12A', '14E', '8B', 'B4', 'B12', 'T6', 'T14']);

  const handleSeatClick = (seatId: string, isPremium: boolean = false) => {
    if (occupiedSeats.has(seatId)) return;

    let nextSeats = [...selectedSeats];
    if (selectedSeats.includes(seatId)) {
      nextSeats = nextSeats.filter(s => s !== seatId);
      if (isPremium) setExtraFee(prev => prev - 25);
    } else {
      nextSeats.push(seatId);
      if (isPremium) setExtraFee(prev => prev + 25);
    }
    setSelectedSeats(nextSeats);
  };

  const confirmSelection = () => {
    if (selectedSeats.length === 0) return;
    onSeatConfirm(selectedSeats, extraFee);
  };

  // 1. Airplane Seat layout (6-seat row: A B C | aisle | D E F)
  const renderFlightLayout = () => {
    const rows = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 14, 15];
    const seatsLeft = ['A', 'B', 'C'];
    const seatsRight = ['D', 'E', 'F'];

    return (
      <div className="flex flex-col items-center">
        {/* Cockpit Visualizer */}
        <div className="w-48 h-12 rounded-t-full bg-slate-900 border-t border-x border-cyan-500/20 mb-6 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Cockpit / Front</span>
        </div>

        {/* Seat grid */}
        <div className="flex flex-col gap-2 bg-[#050614] border border-white/5 p-6 rounded-3xl relative">
          <div className="absolute inset-0 bg-radial-gradient(circle, transparent 30%, #03040c 90%) opacity-40 pointer-events-none" />
          
          {rows.map((row) => {
            const isFirstClass = row <= 2;
            const isBusinessClass = row > 2 && row <= 5;
            
            return (
              <div key={row} className="flex items-center gap-4 text-xs font-semibold select-none">
                {/* Left block A B C */}
                <div className="flex gap-1.5">
                  {seatsLeft.map((letter) => {
                    const id = `${row}${letter}`;
                    const isOccupied = occupiedSeats.has(id);
                    const isSelected = selectedSeats.includes(id);
                    const isPremium = isFirstClass || isBusinessClass;

                    return (
                      <button
                        key={letter}
                        disabled={isOccupied}
                        onClick={() => handleSeatClick(id, isPremium)}
                        className={`w-6 h-6 rounded-md border text-[9px] flex items-center justify-center transition-all duration-300 ${
                          isOccupied
                            ? 'bg-slate-950 border-white/5 text-slate-700 cursor-not-allowed'
                            : isSelected
                            ? 'bg-gradient-to-r from-violet-600 to-cyan-500 border-transparent text-white shadow-[0_0_10px_rgba(6,182,212,0.4)] scale-105'
                            : isPremium
                            ? 'bg-violet-950/20 border-violet-500/30 text-violet-400 hover:bg-violet-500/10'
                            : 'bg-[#0a0b22] border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>

                {/* Row Number */}
                <span className="w-4 text-center text-[10px] text-slate-500">{row}</span>

                {/* Right block D E F */}
                <div className="flex gap-1.5">
                  {seatsRight.map((letter) => {
                    const id = `${row}${letter}`;
                    const isOccupied = occupiedSeats.has(id);
                    const isSelected = selectedSeats.includes(id);
                    const isPremium = isFirstClass || isBusinessClass;

                    return (
                      <button
                        key={letter}
                        disabled={isOccupied}
                        onClick={() => handleSeatClick(id, isPremium)}
                        className={`w-6 h-6 rounded-md border text-[9px] flex items-center justify-center transition-all duration-300 ${
                          isOccupied
                            ? 'bg-slate-950 border-white/5 text-slate-700 cursor-not-allowed'
                            : isSelected
                            ? 'bg-gradient-to-r from-violet-600 to-cyan-500 border-transparent text-white shadow-[0_0_10px_rgba(6,182,212,0.4)] scale-105'
                            : isPremium
                            ? 'bg-violet-950/20 border-violet-500/30 text-violet-400 hover:bg-violet-500/10'
                            : 'bg-[#0a0b22] border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 2. Sleeper Bus layout (Double decker beds: B1 - B20)
  const renderBusLayout = () => {
    const bedsLower = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10'];
    const bedsUpper = ['B11', 'B12', 'B13', 'B14', 'B15', 'B16', 'B17', 'B18', 'B19', 'B20'];

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-lg mx-auto">
        {/* Lower Deck */}
        <div className="glass-panel border-white/5 p-5 rounded-2xl relative">
          <h4 className="text-[10px] uppercase font-bold tracking-wider text-cyan-400 mb-4 text-center">Lower Deck</h4>
          <div className="grid grid-cols-2 gap-4">
            {bedsLower.map((id) => {
              const isOccupied = occupiedSeats.has(id);
              const isSelected = selectedSeats.includes(id);
              return (
                <button
                  key={id}
                  disabled={isOccupied}
                  onClick={() => handleSeatClick(id)}
                  className={`h-10 rounded-xl border text-[10px] font-bold flex flex-col justify-center items-center gap-1 transition-all duration-300 ${
                    isOccupied
                      ? 'bg-slate-950 border-white/5 text-slate-700 cursor-not-allowed'
                      : isSelected
                      ? 'bg-gradient-to-r from-violet-600 to-cyan-500 border-transparent text-white shadow-lg'
                      : 'bg-[#090b20] border-purple-500/20 text-purple-400 hover:bg-purple-500/10'
                  }`}
                >
                  <span>🛏️ {id}</span>
                  <span className="text-[7px] opacity-75">Sleeper</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Upper Deck */}
        <div className="glass-panel border-white/5 p-5 rounded-2xl relative">
          <h4 className="text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-4 text-center">Upper Deck</h4>
          <div className="grid grid-cols-2 gap-4">
            {bedsUpper.map((id) => {
              const isOccupied = occupiedSeats.has(id);
              const isSelected = selectedSeats.includes(id);
              return (
                <button
                  key={id}
                  disabled={isOccupied}
                  onClick={() => handleSeatClick(id)}
                  className={`h-10 rounded-xl border text-[10px] font-bold flex flex-col justify-center items-center gap-1 transition-all duration-300 ${
                    isOccupied
                      ? 'bg-slate-950 border-white/5 text-slate-700 cursor-not-allowed'
                      : isSelected
                      ? 'bg-gradient-to-r from-violet-600 to-cyan-500 border-transparent text-white shadow-lg'
                      : 'bg-[#090b20] border-purple-500/20 text-purple-400 hover:bg-purple-500/10'
                  }`}
                >
                  <span>🛏️ {id}</span>
                  <span className="text-[7px] opacity-75">Sleeper</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // 3. Train layout (compartment grids: LB, MB, UB, SL, SU)
  const renderTrainLayout = () => {
    const berths = [
      { id: 'T1', type: 'Lower Berth (LB)' },
      { id: 'T2', type: 'Middle Berth (MB)' },
      { id: 'T3', type: 'Upper Berth (UB)' },
      { id: 'T4', type: 'Side Lower (SL)' },
      { id: 'T5', type: 'Side Upper (SU)' },
      { id: 'T6', type: 'Lower Berth (LB)' },
      { id: 'T7', type: 'Middle Berth (MB)' },
      { id: 'T8', type: 'Upper Berth (UB)' }
    ];

    return (
      <div className="w-full max-w-sm mx-auto glass-panel border-white/5 p-6 rounded-2xl relative">
        <h4 className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 mb-4 text-center">Berth Availability Coach</h4>
        
        <div className="flex flex-col gap-3">
          {berths.map((b) => {
            const isOccupied = occupiedSeats.has(b.id);
            const isSelected = selectedSeats.includes(b.id);
            return (
              <div 
                key={b.id}
                onClick={() => !isOccupied && handleSeatClick(b.id)}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer select-none transition-all duration-300 ${
                  isOccupied
                    ? 'bg-slate-950 border-white/5 text-slate-700 cursor-not-allowed'
                    : isSelected
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 border-transparent text-white shadow-md'
                    : 'bg-[#090b20] border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10'
                }`}
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-bold">{b.id}</span>
                  <span className="text-[9px] text-slate-400">{b.type}</span>
                </div>

                <span className="text-[10px] font-bold">
                  {isOccupied ? "Booked" : isSelected ? "Selected" : "Available"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center">
      {/* Legend display */}
      <div className="flex justify-center items-center gap-6 mb-6 text-[10px] uppercase font-bold tracking-widest text-slate-400 select-none">
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 rounded bg-slate-950 border border-white/5" />
          <span>Occupied</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 rounded bg-cyan-950/20 border border-cyan-500/30" />
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 rounded bg-gradient-to-r from-violet-600 to-cyan-500" />
          <span>Your Selection</span>
        </div>
      </div>

      {/* Main Layout rendering */}
      <div className="w-full mb-8">
        {type === 'flight' && renderFlightLayout()}
        {type === 'bus' && renderBusLayout()}
        {type === 'train' && renderTrainLayout()}
      </div>

      {/* Seating calculation panel */}
      <div className="w-full glass-panel border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Seats Chosen</span>
          <h4 className="text-sm font-bold text-slate-100 mt-0.5">
            {selectedSeats.length > 0 ? selectedSeats.join(', ') : "None selected"}
          </h4>
          
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-baseline gap-0.5">
              <span className="text-[10px] text-cyan-400 font-semibold">Total Fare: $</span>
              <span className="text-lg font-bold text-white">
                {selectedSeats.length > 0 ? (basePrice * selectedSeats.length + extraFee) : 0}
              </span>
            </div>
            {extraFee > 0 && (
              <span className="text-[9px] text-violet-400 font-bold flex items-center gap-1">
                <Info className="w-3 h-3" /> Includes +${extraFee} Premium fee
              </span>
            )}
          </div>
        </div>

        {/* Action triggers */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={onCancel}
            className="w-1/2 sm:w-auto px-5 py-2.5 bg-slate-900 border border-white/5 hover:border-white/15 text-slate-300 font-semibold text-xs rounded-xl transition-all duration-300 cursor-pointer"
          >
            Cancel
          </button>
          
          <button
            disabled={selectedSeats.length === 0}
            onClick={confirmSelection}
            className={`w-1/2 sm:w-auto px-6 py-2.5 font-bold text-xs rounded-xl shadow-md transition-all duration-300 cursor-pointer ${
              selectedSeats.length > 0
                ? 'bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white'
                : 'bg-slate-800 text-slate-600 cursor-not-allowed shadow-none'
            }`}
          >
            Confirm Seats
          </button>
        </div>
      </div>

    </div>
  );
}
