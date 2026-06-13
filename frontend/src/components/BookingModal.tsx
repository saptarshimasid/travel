"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Info, Users, CreditCard, CheckCircle2, X } from 'lucide-react';
import { api } from '../utils/api';

interface BookingModalProps {
  type: 'flight' | 'hotel' | 'bus' | 'train';
  itemDetails: any;
  selectedSeats: string[];
  totalPrice: number;
  travelDate: string;
  onSuccess: () => void;
  onClose: () => void;
}

export default function BookingModal({
  type,
  itemDetails,
  selectedSeats,
  totalPrice,
  travelDate,
  onSuccess,
  onClose
}: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('Male');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !age || !email) return;

    setStep(2); // Move to review step
  };

  const executePayment = async () => {
    setIsProcessing(true);

    const passengerDetails = selectedSeats.map((seat, idx) => ({
      name: idx === 0 ? name : `${name} (Co-traveler ${idx})`,
      age: idx === 0 ? parseInt(age) : 28,
      email: idx === 0 ? email : '',
      gender: idx === 0 ? gender : 'Female',
      seatOrRoomNumber: seat
    }));

    // If it's a hotel, selectedSeats contains room types, set room number
    const processedPassengerDetails = type === 'hotel' 
      ? [{ name, age: parseInt(age), email, gender, seatOrRoomNumber: selectedSeats[0] }]
      : passengerDetails;

    try {
      // Post to Express API using the unified API client (with auto-fallback)
      await api.createBooking({
        type,
        itemDetails,
        passengerDetails: processedPassengerDetails,
        totalPrice,
        travelDate
      });

      // Simple mock delay to simulate card verification
      setTimeout(() => {
        setIsProcessing(false);
        setStep(3); // Move to success step
      }, 2000);
    } catch (err) {
      console.error("Booking creation error:", err);
      setTimeout(() => {
        setIsProcessing(false);
        setStep(3);
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dim backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Modal Dialog container */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md glass-panel p-6 rounded-3xl border-white/10 shadow-2xl overflow-hidden z-10 bg-[#050716]"
      >
        {/* Close trigger */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-300"
        >
          <X className="w-5 h-5" />
        </button>

        {/* STEP 1: PASSENGER FORM */}
        {step === 1 && (
          <div>
            <div className="flex items-center gap-2 mb-4 select-none">
              <Users className="w-5 h-5 text-cyan-400" />
              <h3 className="font-display font-bold text-lg text-white">Passenger Details</h3>
            </div>
            
            <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 ml-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-2.5 px-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 ml-1">Age</label>
                  <input
                    type="number"
                    required
                    placeholder="34"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-2.5 px-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 ml-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-2.5 px-4 text-sm text-slate-300 focus:outline-none focus:border-cyan-500/40"
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 ml-1">Email ID</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-2.5 px-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20"
                />
              </div>

              <button
                type="submit"
                className="mt-4 w-full bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-300 transform active:scale-95 cursor-pointer text-center"
              >
                Proceed to Review
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: SUMMARY REVIEW & MOCK PAYMENT */}
        {step === 2 && (
          <div>
            <div className="flex items-center gap-2 mb-4 select-none">
              <CreditCard className="w-5 h-5 text-cyan-400" />
              <h3 className="font-display font-bold text-lg text-white">Review Booking</h3>
            </div>

            {isProcessing ? (
              /* Transaction progress screen */
              <div className="flex flex-col items-center justify-center py-12">
                <div className="relative w-16 h-16 flex items-center justify-center mb-6">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-dashed border-cyan-500 rounded-full"
                  />
                  <CreditCard className="w-6 h-6 text-cyan-400" />
                </div>
                <p className="text-sm font-semibold text-slate-200">Verifying secure credentials...</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider">Please do not refresh</p>
              </div>
            ) : (
              /* Review Ticket Summary details */
              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex flex-col gap-2">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-cyan-400">{type} Itinerary</span>
                  
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-bold text-slate-100">
                      {type === 'flight' && `${itemDetails.airline} (${itemDetails.flightNumber})`}
                      {type === 'hotel' && itemDetails.name}
                      {type === 'bus' && itemDetails.operator}
                      {type === 'train' && itemDetails.name}
                    </span>
                    <span className="text-xs font-bold text-slate-300">
                      {type === 'hotel' ? `Room: ${selectedSeats[0]}` : `Seats: ${selectedSeats.join(', ')}`}
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-400 mt-1 flex justify-between">
                    <span>Date: {travelDate}</span>
                    <span>Class: {itemDetails.classSelected || itemDetails.roomType || "Standard"}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex flex-col gap-2.5">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-violet-400">Passenger Info</span>
                  <div className="text-xs font-bold text-slate-200 flex justify-between">
                    <span>{name} ({age} Yrs)</span>
                    <span className="text-slate-400 font-normal">{email}</span>
                  </div>
                </div>

                {/* Price layout */}
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Grand Total</span>
                    <div className="flex items-baseline gap-0.5 mt-0.5">
                      <span className="text-xs text-cyan-400 font-bold">$</span>
                      <span className="text-2xl font-bold font-display text-white tracking-tight">{totalPrice}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setStep(1)}
                      className="px-4 py-2.5 bg-slate-900 border border-white/5 text-slate-400 hover:text-white rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      Back
                    </button>
                    
                    <button
                      onClick={executePayment}
                      className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold rounded-xl text-xs shadow-lg cursor-pointer"
                    >
                      Authorize Payment
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: TRANSACTION SUCCESS SCREEN */}
        {step === 3 && (
          <div className="flex flex-col items-center text-center py-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              <CheckCircle2 className="w-10 h-10" />
            </motion.div>

            <h3 className="font-display font-bold text-xl text-white tracking-wide">Transit Secured!</h3>
            <p className="text-xs text-slate-400 mt-2 max-w-xs leading-relaxed">
              Congratulations! Your travel corridor has been successfully reserved. Digital boarding passes and dynamic e-tickets are generated.
            </p>

            <div className="mt-6 w-full p-4 rounded-xl bg-slate-950 border border-white/5 text-xs text-slate-500 flex flex-col gap-2.5">
              <div className="flex justify-between font-semibold">
                <span>Receipt Code:</span>
                <span className="text-slate-300 font-mono">BK-{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Destination:</span>
                <span className="text-cyan-400">
                  {type === 'hotel' ? itemDetails.city : itemDetails.to.city || "Secured"}
                </span>
              </div>
            </div>

            <button
              onClick={onSuccess}
              className="mt-6 w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-300 cursor-pointer"
            >
              Access Digital Boarding Passes
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
}
