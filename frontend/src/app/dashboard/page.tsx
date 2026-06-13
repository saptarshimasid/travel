"use client";

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { Ticket, Calendar, ShieldCheck, CreditCard, Sparkles, MapPin, Compass, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '@/components/Footer';
import LoginModal from '@/components/LoginModal';
import { api } from '../../utils/api';

export default function DashboardPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({
    totalSpent: 2040,
    flightTrips: 1,
    hotelNights: 3,
    busTrainTrips: 0,
    milesTraveled: 3420,
    monthlyExpenses: [
      { month: 'Jan', amount: 320 },
      { month: 'Feb', amount: 450 },
      { month: 'Mar', amount: 150 },
      { month: 'Apr', amount: 980 },
      { month: 'May', amount: 2040 }
    ]
  });

  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Sync auth state on mount and listen to changes
  useEffect(() => {
    const handleAuthChange = () => {
      const stored = localStorage.getItem('user_node');
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        setUser(null);
      }
    };
    
    handleAuthChange();
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, []);

  const handleLoginSuccess = (loggedInUser: any) => {
    setUser(loggedInUser);
    setIsLoginOpen(false);
    window.dispatchEvent(new Event('auth-change'));
  };

  const getUserInitials = (name?: string) => {
    if (!name) return 'UN';
    const parts = name.split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  const fetchDashboardData = async () => {
    try {
      // 1. Fetch bookings list using the unified API client (with auto-fallback)
      const bookingsData = await api.getBookingsList();
      
      // Sort upcoming first
      const sortedBookings = [...bookingsData].sort((a: any, b: any) => (a.status === 'upcoming' ? -1 : 1));
      
      // Personalize bookings passenger names to match logged-in user
      const stored = localStorage.getItem('user_node');
      const currentUser = stored ? JSON.parse(stored) : null;
      
      const personalizedBookings = sortedBookings.map((b: any) => {
        if (currentUser && b.passengerDetails && b.passengerDetails[0]) {
          const updatedPassengers = [...b.passengerDetails];
          updatedPassengers[0] = {
            ...updatedPassengers[0],
            name: currentUser.name,
            email: currentUser.email
          };
          return {
            ...b,
            passengerDetails: updatedPassengers
          };
        }
        return b;
      });

      setBookings(personalizedBookings);

      // 2. Fetch travel stats using the unified API client (with auto-fallback)
      const statsData = await api.getTravelStats();
      setStats(statsData);
    } catch (err) {
      console.error("Dashboard data fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    } else {
      setIsLoading(false);
    }
  }, [user]);

  // Gated clearance authorization overlay
  if (!isLoading && !user) {
    return (
      <div className="relative min-h-screen bg-[#020308] text-slate-100 font-sans pb-0">
        <Navbar />

        {/* Floating cosmic stardust particles */}
        <div className="absolute top-[15vh] left-[10vw] w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping opacity-40 pointer-events-none" />
        <div className="absolute top-[40vh] right-[8vw] w-2 h-2 rounded-full bg-violet-400 animate-pulse opacity-30 pointer-events-none" />
        <div className="absolute top-[65vh] left-[25vw] w-1 h-1 rounded-full bg-pink-400 animate-pulse opacity-50 pointer-events-none" />

        {/* Gated Container detailing Security Clearance Protocol */}
        <div className="max-w-md mx-auto px-6 pt-40 pb-20 flex flex-col items-center justify-center min-h-[80vh] text-center relative z-10 select-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full glass-panel neon-glow-cyan p-8 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            {/* Visual stardust glare */}
            <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600/20 to-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto mb-6 shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-pulse">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <h2 className="font-display font-black text-xl text-white tracking-wide uppercase mb-3">
              Security Clearance Required
            </h2>
            
            <p className="text-slate-400 text-xs leading-relaxed mb-6 font-semibold uppercase tracking-wider">
              Sol-Core-3 ledger telemetry is encrypted. Please establish a secure passenger handshake to authorize access to boarding itineraries and transit stats.
            </p>

            <button
              onClick={() => setIsLoginOpen(true)}
              className="w-full py-3.5 px-6 rounded-2xl font-bold text-xs uppercase tracking-widest text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-400/20 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group cursor-pointer focus:outline-none"
            >
              <span className="absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              Establish Secure Handshake
            </button>
          </motion.div>
        </div>

        <AnimatePresence>
          {isLoginOpen && (
            <LoginModal 
              onSuccess={handleLoginSuccess}
              onClose={() => setIsLoginOpen(false)}
            />
          )}
        </AnimatePresence>

        <Footer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#020308] text-slate-100 font-sans pb-0">
      {/* Floating Header */}
      <Navbar />

      {/* Floating cosmic stardust particles */}
      <div className="absolute top-[15vh] left-[10vw] w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping opacity-40 pointer-events-none" />
      <div className="absolute top-[40vh] right-[8vw] w-2 h-2 rounded-full bg-violet-400 animate-pulse opacity-30 pointer-events-none" />
      <div className="absolute top-[65vh] left-[25vw] w-1 h-1 rounded-full bg-pink-400 animate-pulse opacity-50 pointer-events-none" />
      <div className="absolute top-[50vh] right-[20vw] w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping opacity-25 pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 pt-28">
        
        {/* Profile/Dashboard Overview with animated entry */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 select-none"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center text-white font-black text-xl shadow-[0_0_25px_rgba(6,182,212,0.2)] animate-bounce-slow">
              {getUserInitials(user?.name)}
            </div>
            <div>
              <h2 className="font-display font-extrabold text-2xl tracking-wide text-white flex items-center gap-2">
                Welcome back, {user?.name}
                <span className="text-[10px] text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-2 py-0.5 rounded-full font-bold">
                  {user?.clearance || 'Alpha Class'}
                </span>
              </h2>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">Account ID: VERVE-{((user?.name || '').length * 123 + 1000)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950/40 border border-white/5 text-xs text-slate-400 neon-glow-cyan">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>COSMIC SHIELD ENABLED</span>
          </div>
        </motion.div>

        {/* Dynamic Spend Metrics & SVG Spent Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12"
        >
          
          {/* Spend stats cards (5 Cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            
            {/* Total Spent */}
            <div className="glass-panel glass-glare p-5 rounded-2xl border-white/5 hover:border-cyan-500/20 transition-all duration-300">
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Expenses Log</span>
              <div className="flex items-baseline gap-0.5 mt-2">
                <span className="text-xs text-cyan-400 font-bold">$</span>
                <span className="text-2xl font-bold font-display text-white">{stats.totalSpent}</span>
              </div>
              <p className="text-[9px] text-slate-500 font-semibold mt-1">Authorized on this node</p>
            </div>

            {/* Miles Accumulated */}
            <div className="glass-panel glass-glare p-5 rounded-2xl border-white/5 hover:border-violet-500/20 transition-all duration-300">
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Transit Miles</span>
              <div className="flex items-baseline gap-0.5 mt-2">
                <span className="text-2xl font-bold font-display text-white">{stats.milesTraveled}</span>
                <span className="text-[10px] text-cyan-400 font-bold ml-1">mi</span>
              </div>
              <p className="text-[9px] text-slate-500 font-semibold mt-1">Quantum corridors logged</p>
            </div>

            {/* Flight Count */}
            <div className="glass-panel glass-glare p-5 rounded-2xl border-white/5 hover:border-pink-500/20 transition-all duration-300">
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Flight Routes</span>
              <h3 className="text-2xl font-bold font-display text-white mt-2">
                {stats.flightTrips} <span className="text-xs text-slate-400 font-normal">Trips</span>
              </h3>
              <p className="text-[9px] text-slate-500 font-semibold mt-1">LHR, JFK corridors</p>
            </div>

            {/* Hotel Lodges */}
            <div className="glass-panel glass-glare p-5 rounded-2xl border-white/5 hover:border-emerald-500/20 transition-all duration-300">
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Luxury stays</span>
              <h3 className="text-2xl font-bold font-display text-white mt-2">
                {stats.hotelNights} <span className="text-xs text-slate-400 font-normal">Nights</span>
              </h3>
              <p className="text-[9px] text-slate-500 font-semibold mt-1">Paris skyline lodges</p>
            </div>

          </div>

          {/* SVG Spending Graph (7 Cols) */}
          <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border-white/5 select-none">
            <h3 className="text-sm font-bold font-display text-slate-200 mb-6 uppercase tracking-wider">Expense Matrix Graph</h3>
            
            {/* Draw a gorgeous SVG Line & Bar chart */}
            <div className="w-full h-44 relative flex items-end">
              <svg className="w-full h-full" viewBox="0 0 500 150">
                {/* Horizontal Gridlines */}
                <line x1="0" y1="25" x2="500" y2="25" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="125" x2="500" y2="125" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

                {/* Draw Glowing SVG Spline */}
                <path
                  d="M 50,130 C 100,120 120,110 150,105 C 180,100 200,125 250,128 C 300,131 320,60 350,55 C 380,50 400,25 450,22"
                  fill="none"
                  stroke="url(#neonGradient)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Glow Filter logic */}
                <defs>
                  <linearGradient id="neonGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>

                {/* Circle data points */}
                <circle cx="50" cy="130" r="4.5" fill="#8b5cf6" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <circle cx="150" cy="105" r="4.5" fill="#8b5cf6" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <circle cx="250" cy="128" r="4.5" fill="#8b5cf6" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <circle cx="350" cy="55" r="4.5" fill="#06b6d4" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <circle cx="450" cy="22" r="4.5" fill="#06b6d4" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              </svg>
            </div>

            {/* Labels x-axis */}
            <div className="flex justify-between px-6 mt-4 text-[10px] uppercase font-bold tracking-wider text-slate-500">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
            </div>
          </div>

        </motion.div>

        {/* Booked Boarding Passes Segment */}
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-display font-extrabold text-xl text-white mb-6 select-none"
        >Active Boarding Passes</motion.h3>
        
        {isLoading ? (
          /* Sleek Skeleton pulse */
          <div className="flex flex-col gap-4">
            <div className="w-full h-40 bg-slate-900/30 border border-white/5 rounded-2xl animate-pulse" />
          </div>
        ) : bookings.length > 0 ? (
          /* Visual Boarding Passes listing */
          <div className="flex flex-col gap-6">
            {bookings.map((b) => {
              const isUpcoming = b.status === 'upcoming';
              return (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className="w-full glass-panel neon-glow-cyan rounded-3xl border-white/10 overflow-hidden flex flex-col md:flex-row items-stretch hover:shadow-[0_8px_25px_rgba(0,0,0,0.4)] transition-shadow duration-300"
                >
                  
                  {/* Coupon section: Passenger, flight codes, destination (2/3 width) */}
                  <div className="flex-1 p-6 flex flex-col justify-between gap-6 relative">
                    
                    {/* Header: Class status and status badge */}
                    <div className="flex justify-between items-center select-none">
                      <div className="flex items-center gap-1.5">
                        <Ticket className={`w-4 h-4 ${isUpcoming ? 'text-cyan-400' : 'text-slate-500'}`} />
                        <span className="text-[10px] uppercase font-black tracking-wider text-slate-300">
                          {b.type === 'flight' && `AeroFlight boarding coupon (${b.itemDetails.flightNumber})`}
                          {b.type === 'hotel' && `Hotel check-in receipt (${b.itemDetails.roomType})`}
                          {b.type === 'bus' && `Luxury bus coach voucher`}
                          {b.type === 'train' && `Hyper bullet rail cabin ticket`}
                        </span>
                      </div>

                      <span className={`text-[9px] uppercase font-extrabold px-2.5 py-0.5 rounded-full border transition-all duration-300 ${
                        isUpcoming
                          ? 'bg-cyan-950/40 text-cyan-400 border-cyan-500/20'
                          : 'bg-slate-900/40 text-slate-500 border-slate-700/10'
                      }`}>
                        {b.status}
                      </span>
                    </div>

                    {/* Flight Code display (Mid-tier) */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="text-left">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Departure</span>
                        <h4 className="font-display font-black text-xl text-white mt-0.5 leading-none">
                          {b.type === 'hotel' ? b.itemDetails.city : b.itemDetails.from.city || "Source"}
                        </h4>
                        {b.type !== 'hotel' && (
                          <span className="text-xs font-bold text-slate-400 mt-1 block">
                            {b.itemDetails.from.code || "SRC"} ({b.itemDetails.departureTime})
                          </span>
                        )}
                      </div>

                      {/* Direction Icon */}
                      <div className="flex flex-col items-center px-4">
                        <div className={`text-base select-none ${isUpcoming ? 'animate-pulse' : ''}`}>
                          {b.type === 'flight' ? '✈️' : b.type === 'hotel' ? '🏨' : b.type === 'bus' ? '🚌' : '🚆'}
                        </div>
                        <div className="w-16 h-[1px] bg-white/10 my-1 relative">
                          {isUpcoming && <div className="absolute top-1/2 left-0 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Arrival / Property</span>
                        <h4 className="font-display font-black text-xl text-white mt-0.5 leading-none">
                          {b.type === 'hotel' ? b.itemDetails.name : b.itemDetails.to.city || "Dest"}
                        </h4>
                        {b.type !== 'hotel' && (
                          <span className="text-xs font-bold text-slate-400 mt-1 block">
                            {b.itemDetails.to.code || "DST"} ({b.itemDetails.arrivalTime})
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Passenger specs (Bottom footer) */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/5 pt-4 mt-2">
                      <div>
                        <span className="text-[9px] uppercase font-semibold text-slate-500">Passenger</span>
                        <p className="text-xs font-bold text-slate-200 truncate mt-0.5">{b.passengerDetails[0].name}</p>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-semibold text-slate-500">Travel Date</span>
                        <p className="text-xs font-bold text-slate-200 mt-0.5">{b.travelDate}</p>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-semibold text-slate-500">
                          {b.type === 'hotel' ? 'Suite / Villa' : 'Seat berth'}
                        </span>
                        <p className="text-xs font-bold text-cyan-400 mt-0.5">
                          {b.passengerDetails.map((p: any) => p.seatOrRoomNumber).join(', ')}
                        </p>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-semibold text-slate-500">Fare authorized</span>
                        <p className="text-xs font-bold text-slate-200 mt-0.5">${b.totalPrice}</p>
                      </div>
                    </div>

                  </div>

                  {/* Coupon perforated border connector */}
                  <div className="hidden md:flex flex-col justify-between items-center w-[1px] relative bg-white/5 py-4 flex-shrink-0">
                    <div className="w-4 h-4 rounded-full bg-[#020308] border-b border-r border-white/10 absolute top-[-8px] left-[-8px]" />
                    <div className="w-[1px] h-full border-l border-dashed border-white/10" />
                    <div className="w-4 h-4 rounded-full bg-[#020308] border-t border-r border-white/10 absolute bottom-[-8px] left-[-8px]" />
                  </div>

                  {/* QR scanning ticket stub section (1/3 width) */}
                  <div className="w-full md:w-56 p-6 flex flex-col items-center justify-center bg-[#07091a]/40 gap-4 flex-shrink-0">
                    {/* Glowing scanning QR code using pure CSS blocks */}
                    <div className="relative w-28 h-28 bg-white p-2 rounded-xl flex items-center justify-center shadow-lg border border-cyan-500/20">
                      {/* Interactive mock QR blocks */}
                      <div className="w-full h-full bg-slate-900 border border-slate-950 flex flex-col gap-1.5 p-1 text-[8px] font-mono font-black text-white text-center justify-center">
                        <div className="grid grid-cols-4 gap-0.5">
                          <div className="h-4 bg-white rounded-xs" />
                          <div className="h-4 bg-white rounded-xs" />
                          <div className="h-4 bg-slate-950" />
                          <div className="h-4 bg-white rounded-xs" />
                        </div>
                        <span>DYNAMIC SCAN</span>
                        <div className="grid grid-cols-4 gap-0.5">
                          <div className="h-3 bg-slate-950" />
                          <div className="h-3 bg-white rounded-xs" />
                          <div className="h-3 bg-white rounded-xs" />
                          <div className="h-3 bg-slate-950" />
                        </div>
                      </div>

                      {/* Small floating scanner overlay bar for upcoming passes */}
                      {isUpcoming && (
                        <motion.div
                          animate={{ y: [0, 80, 0] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute inset-x-2 top-2 h-[2px] bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)] pointer-events-none z-10"
                        />
                      )}
                    </div>

                    <div className="text-center select-none">
                      <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase">{b.qrCode}</span>
                      <p className="text-[9px] uppercase font-bold text-cyan-400 tracking-wider mt-1">Swipe at gate terminal</p>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Empty state */
          <div className="glass-panel border-white/5 p-12 rounded-3xl text-center select-none">
            <p className="text-slate-400 text-sm">No booked corridors present on this account.</p>
            <p className="text-slate-500 text-xs mt-1">Visit Search Routes to secure a travel path.</p>
          </div>
        )}

      </div>

      <AnimatePresence>
        {isLoginOpen && (
          <LoginModal 
            onSuccess={handleLoginSuccess}
            onClose={() => setIsLoginOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Cybernetic Reusable Footer */}
      <Footer />

    </div>
  );
}
