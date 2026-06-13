"use client";

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Calendar, ShieldCheck, User, Wifi, WifiOff, LogOut, UserCheck } from 'lucide-react';
import LoginModal from './LoginModal';
import { api } from '../utils/api';

interface UserNode {
  name: string;
  email: string;
  clearance?: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const [apiLive, setApiLive] = useState<boolean | null>(null);
  
  // Auth and Dropdown States
  const [user, setUser] = useState<UserNode | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Auth sync listener across components
  useEffect(() => {
    const handleAuthChange = () => {
      const stored = localStorage.getItem('user_node');
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        setUser(null);
      }
    };
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, []);

  useEffect(() => {
    // Check connection with Express backend
    const checkApi = async () => {
      const isLive = await api.checkHealth();
      setApiLive(isLive);
    };
    checkApi();
    const interval = setInterval(checkApi, 10000);
    return () => clearInterval(interval);
  }, []);

  // Retrieve user session on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('user_node');
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  // Click outside to close user dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLoginSuccess = (loggedInUser: UserNode) => {
    setUser(loggedInUser);
    setIsLoginOpen(false);
    window.dispatchEvent(new Event('auth-change'));
  };

  const handleLogout = () => {
    localStorage.removeItem('user_node');
    setUser(null);
    setIsDropdownOpen(false);
    window.dispatchEvent(new Event('auth-change'));
  };

  const getUserInitials = (name: string) => {
    if (!name) return 'UN';
    const parts = name.split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  const navItems = [
    { name: "Search Routes", path: "/search", icon: Compass },
    { name: "My Bookings", path: "/dashboard", icon: Calendar }
  ];

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center bg-[#03040c]/20 backdrop-blur-md border-b border-white/5"
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group py-1">
          <span className="font-display font-black text-2xl tracking-wide bg-gradient-to-r from-white via-slate-100 to-slate-200 bg-clip-text text-transparent group-hover:from-violet-400 group-hover:to-cyan-400 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-all duration-500 select-none">
            Aero<span className="text-cyan-400 font-light group-hover:text-white transition-colors duration-500">Glide</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 glass-panel px-1.5 py-1 rounded-full border-white/5">
          <Link 
            href="/" 
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
              pathname === '/' 
                ? 'bg-white/10 text-white shadow-sm' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Explore
          </Link>
          {navItems.map(item => {
            const isActive = pathname === item.path;
            
            const handleItemClick = (e: React.MouseEvent) => {
              if (item.path === '/dashboard' && !user) {
                e.preventDefault();
                setIsLoginOpen(true);
              }
            };

            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={handleItemClick}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600/80 to-cyan-500/80 text-white shadow-md shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Live Badge & User Settings */}
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] uppercase font-bold tracking-wider transition-all duration-500 ${
            apiLive === true
              ? 'bg-cyan-950/40 text-cyan-400 border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.05)]'
              : apiLive === false
              ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.05)]'
              : 'bg-slate-900/40 text-slate-400 border-slate-700/25'
          }`}>
            {apiLive === true ? (
              <>
                <Wifi className="w-3 h-3 text-cyan-400 animate-pulse" />
                <span>API: Local Live</span>
              </>
            ) : apiLive === false ? (
              <>
                <Wifi className="w-3 h-3 text-emerald-400 animate-pulse" />
                <span>API: Demo Engine</span>
              </>
            ) : (
              <>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-pulse" />
                <span>Pinging Node...</span>
              </>
            )}
          </div>

          {/* User Account Bubble / Avatar with Dropdown */}
          <div className="relative" ref={dropdownRef}>
            {user ? (
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-9 h-9 rounded-full border border-cyan-500/30 flex items-center justify-center bg-gradient-to-tr from-violet-600/20 to-cyan-500/20 hover:from-violet-600/30 hover:to-cyan-500/30 transition-all duration-300 relative group cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.1)] focus:outline-none"
              >
                {/* Online pulse status dot */}
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#03040c] animate-pulse" />
                <span className="text-[11px] font-black text-cyan-400 tracking-wider uppercase font-mono group-hover:text-white transition-colors">
                  {getUserInitials(user.name)}
                </span>
              </button>
            ) : (
              <button
                onClick={() => setIsLoginOpen(true)}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center bg-slate-900/50 hover:bg-white/5 hover:border-cyan-400/40 transition-all duration-300 cursor-pointer focus:outline-none"
              >
                <User className="w-4 h-4 text-slate-300" />
              </button>
            )}

            {/* Logged-in Dropdown Menu */}
            <AnimatePresence>
              {isDropdownOpen && user && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2.5 w-64 glass-panel border-white/10 rounded-2xl shadow-2xl p-4 bg-[#050716] select-none z-50"
                >
                  {/* User info details */}
                  <div className="flex flex-col gap-0.5 pb-3 border-b border-white/5">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-cyan-400 font-extrabold flex items-center gap-1">
                      <UserCheck className="w-3 h-3 text-cyan-400" />
                      <span>Authorized Node</span>
                    </span>
                    <h4 className="font-display font-bold text-white text-sm truncate mt-1">{user.name}</h4>
                    <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                  </div>

                  {/* Core Status Stats */}
                  <div className="grid grid-cols-2 gap-2 my-3 text-[9px] uppercase font-mono tracking-wider font-extrabold text-slate-400">
                    <div className="bg-[#020309] border border-white/5 rounded-lg p-2 text-center">
                      <span className="text-slate-500 block text-[7px] mb-0.5">CLEARANCE</span>
                      <span className="text-cyan-400 font-bold">{user.clearance || 'Alpha'}</span>
                    </div>
                    <div className="bg-[#020309] border border-white/5 rounded-lg p-2 text-center">
                      <span className="text-slate-500 block text-[7px] mb-0.5">TELEMETRY</span>
                      <span className="text-emerald-400 font-bold animate-pulse">ONLINE</span>
                    </div>
                  </div>

                  {/* Dropdown Navigation Actions */}
                  <div className="flex flex-col gap-1.5 pt-1.5 border-t border-white/5">
                    <Link
                      href="/dashboard"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/5 transition-all font-semibold"
                    >
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>My Bookings</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 border border-transparent hover:border-rose-500/20 transition-all font-semibold cursor-pointer text-left focus:outline-none"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Disconnect Node</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.header>

      {/* Floating Bottom Navigation Dock for Mobile Devices */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm z-40 md:hidden flex justify-around items-center glass-panel px-4 py-2.5 rounded-full border-white/10 shadow-2xl">
        <Link 
          href="/" 
          className={`flex flex-col items-center gap-1 py-1.5 px-3.5 rounded-full transition-all duration-300 ${
            pathname === '/' 
              ? 'text-cyan-400 font-bold bg-cyan-950/20' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass className="w-4.5 h-4.5" />
          <span className="text-[8px] uppercase tracking-wider font-semibold">Explore</span>
        </Link>

        <Link 
          href="/search" 
          className={`flex flex-col items-center gap-1 py-1.5 px-3.5 rounded-full transition-all duration-300 ${
            pathname === '/search' 
              ? 'text-cyan-400 font-bold bg-cyan-950/20' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass className="w-4.5 h-4.5 rotate-45" />
          <span className="text-[8px] uppercase tracking-wider font-semibold">Search</span>
        </Link>

        <Link 
          href="/dashboard" 
          onClick={(e) => {
            if (!user) {
              e.preventDefault();
              setIsLoginOpen(true);
            }
          }}
          className={`flex flex-col items-center gap-1 py-1.5 px-3.5 rounded-full transition-all duration-300 ${
            pathname === '/dashboard' 
              ? 'text-cyan-400 font-bold bg-cyan-950/20' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Calendar className="w-4.5 h-4.5" />
          <span className="text-[8px] uppercase tracking-wider font-semibold">Bookings</span>
        </Link>
      </div>

      {/* Security Credentials Login Popup */}
      <AnimatePresence>
        {isLoginOpen && (
          <LoginModal 
            onSuccess={handleLoginSuccess}
            onClose={() => setIsLoginOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
