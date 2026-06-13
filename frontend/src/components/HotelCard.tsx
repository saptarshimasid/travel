"use client";

import React, { useState } from 'react';
import { Star, ShieldAlert, Award, ArrowRight, Bed, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Room {
  type: string;
  price: number;
  features: string[];
  available: number;
}

interface Hotel {
  id: string;
  name: string;
  city: string;
  country: string;
  rating: number;
  reviewsCount: number;
  pricePerNight: number;
  images: string[];
  amenities: string[];
  description: string;
  rooms: Room[];
}

interface HotelCardProps {
  hotel: Hotel;
  onBook: (hotel: Hotel, room: Room) => void;
}

export default function HotelCard({ hotel, onBook }: HotelCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full glass-panel glass-panel-hover rounded-2xl border-white/5 overflow-hidden flex flex-col"
    >
      {/* Upper Section: Basic details */}
      <div className="p-6 flex flex-col md:flex-row gap-6">
        {/* Mock Image container using pure beautiful dark-indigo visual blocks with travel gradients */}
        <div className="w-full md:w-48 h-36 rounded-xl bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950 border border-white/5 relative overflow-hidden flex items-center justify-center flex-shrink-0">
          <div className="absolute inset-0 bg-radial-gradient(circle, transparent 20%, #03040c 90%) opacity-60" />
          <div className="text-4xl">🏨</div>
          
          <div className="absolute top-2 left-2 bg-[#03040c]/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/5 text-[9px] text-cyan-400 font-bold uppercase tracking-wider">
            Premium Stay
          </div>
        </div>

        {/* Text Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="flex items-center gap-0.5 text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                <Star className="w-3.5 h-3.5 fill-current" />
                {hotel.rating}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">({hotel.reviewsCount} reviews)</span>
            </div>

            <h4 className="font-display font-bold text-lg text-slate-100 tracking-wide">{hotel.name}</h4>
            <p className="text-xs text-slate-400 mt-1 font-medium">{hotel.city}, {hotel.country}</p>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">{hotel.description}</p>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 3).map((amenity, idx) => (
              <span 
                key={idx} 
                className="px-2 py-0.5 rounded bg-[#080a1c] border border-white/5 text-[9px] text-slate-400 font-semibold"
              >
                {amenity}
              </span>
            ))}
            {hotel.amenities.length > 3 && (
              <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] text-slate-500 font-semibold">
                +{hotel.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
          <div className="text-left md:text-right">
            <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Starts from</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xs text-cyan-400 font-bold">$</span>
              <span className="text-2xl font-bold font-display text-white tracking-tight">{hotel.pricePerNight}</span>
            </div>
            <span className="text-[9px] text-slate-500 font-semibold">per night</span>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-violet-600/90 to-cyan-500/90 hover:from-violet-500 hover:to-cyan-400 text-white font-bold text-xs rounded-xl shadow-md transition-all duration-300 cursor-pointer"
          >
            <span>{expanded ? "Hide Rooms" : "Select Room"}</span>
            <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`} />
          </button>
        </div>
      </div>

      {/* Expanded Room Selection Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="border-t border-white/5 bg-[#050715]/40"
          >
            <div className="p-6 flex flex-col gap-4">
              <h5 className="text-[10px] uppercase font-bold tracking-wider text-cyan-400 mb-2">Available Suites & Villas</h5>
              
              {hotel.rooms.map((room, idx) => (
                <div 
                  key={idx}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl bg-slate-950/60 border border-white/5 gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                      <Bed className="w-3.5 h-3.5 text-cyan-400" />
                      {room.type}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {room.features.map((feat, fIdx) => (
                        <span key={fIdx} className="text-[9px] text-slate-500 bg-white/5 px-1.5 py-0.5 rounded">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                    <div className="text-left sm:text-right">
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-[10px] text-cyan-400 font-semibold">$</span>
                        <span className="text-base font-bold text-slate-100">{room.price}</span>
                      </div>
                      <span className="text-[9px] text-slate-500 font-medium">{room.available} left</span>
                    </div>

                    <button
                      onClick={() => onBook(hotel, room)}
                      className="px-4 py-2 border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10 text-cyan-400 hover:text-cyan-300 font-semibold text-[10px] rounded-lg transition-all duration-300 cursor-pointer uppercase tracking-wider"
                    >
                      Book Suite
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
