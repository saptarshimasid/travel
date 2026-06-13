"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Info, User, Mail, Lock, X, Cpu, Server, Activity, Terminal } from 'lucide-react';

interface LoginModalProps {
  onSuccess: (user: { name: string; email: string }) => void;
  onClose: () => void;
}

export default function LoginModal({ onSuccess, onClose }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [clearanceLevel, setClearanceLevel] = useState('Alpha');

  // Loading/Ledger Sync simulation
  const [isProcessing, setIsProcessing] = useState(false);
  const [syncStep, setSyncStep] = useState(0);
  const [syncLogs, setSyncLogs] = useState<string[]>([]);

  const syncMessages = [
    "Establishing handshake with orbital relay...",
    "Exchanging security keyhashes...",
    "Querying Sol-Core-3 ledger registry...",
    "Decrypting biometric quantum hash...",
    "Syncing passenger profile node...",
    "Authorization cleared. Access granted!"
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) return;
    
    // Parse user initials and name from email prefix
    const usernamePart = loginEmail.split('@')[0];
    let nameWithSpaces = usernamePart.replace(/[._-]/g, ' ');
    
    // Support custom name parsing for Saptarshi Masid
    if (nameWithSpaces.toLowerCase() === 'saptarshimasid') {
      nameWithSpaces = 'Saptarshi Masid';
    }
    
    const formattedName = nameWithSpaces
      .split(/\s+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
      
    startSyncProcess(formattedName, loginEmail);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) return;
    startSyncProcess(regName, regEmail);
  };

  const handleSocialLogin = (platform: 'Google' | 'Facebook') => {
    // Dynamically sign in using the user's specific passenger profile name
    const name = 'Saptarshi Masid';
    const email = platform === 'Google' ? 'saptarshi.masid@gmail.com' : 'saptarshi.masid@facebook.com';
    startSyncProcess(name, email);
  };

  const startSyncProcess = (name: string, email: string) => {
    setIsProcessing(true);
    setSyncStep(0);
    setSyncLogs([syncMessages[0]]);

    // Sequence logs simulation
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < syncMessages.length) {
        setSyncStep(currentStep);
        setSyncLogs(prev => [...prev, syncMessages[currentStep]]);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          // Save credentials to localStorage
          const loggedInUser = { name, email, clearance: clearanceLevel };
          localStorage.setItem('user_node', JSON.stringify(loggedInUser));
          onSuccess(loggedInUser);
          setIsProcessing(false);
        }, 600);
      }
    }, 600);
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
        className="relative w-full max-w-md glass-panel p-6 sm:p-8 rounded-3xl border-white/10 shadow-2xl overflow-hidden z-10 bg-[#050716]"
      >
        {/* Glow corners */}
        <div className="absolute -top-12 -left-12 w-28 h-28 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-28 h-28 bg-cyan-400/10 blur-3xl rounded-full pointer-events-none" />

        {/* Close trigger */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors duration-300 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {isProcessing ? (
          /* Quantum Ledger Sync Simulation */
          <div className="flex flex-col py-8 select-none">
            <div className="flex items-center gap-2 mb-6">
              <Cpu className="w-5 h-5 text-cyan-400 animate-spin" />
              <h3 className="font-display font-black text-sm text-white uppercase tracking-widest">Quantum Ledger Sync</h3>
            </div>

            <div className="w-full flex items-center justify-center py-6 mb-4">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-2 border-dashed border-cyan-400/40 rounded-full"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 border border-violet-500/20 rounded-full border-t-violet-400"
                />
                <Server className="w-6 h-6 text-cyan-400" />
              </div>
            </div>

            {/* Simulated High-tech CRT logs Console */}
            <div className="bg-[#020309] border border-cyan-500/20 rounded-xl p-4 font-mono text-[10px] text-cyan-400 leading-relaxed shadow-inner relative h-36 overflow-hidden">
              {/* Scanline & flicker overlays */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20" />
              
              <div className="flex flex-col gap-1.5">
                {syncLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-1.5 items-start">
                    <span className="text-slate-500 font-bold select-none">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
                {syncStep < syncMessages.length - 1 && (
                  <div className="flex items-center gap-1">
                    <span className="text-slate-500 font-bold select-none">&gt;</span>
                    <span className="w-1.5 h-3 bg-cyan-400 animate-pulse" />
                  </div>
                )}
              </div>
            </div>
            
            <div className="mt-4 text-center">
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500">
                SYNC PROGRESS: {Math.round((syncStep / (syncMessages.length - 1)) * 100)}%
              </span>
            </div>
          </div>
        ) : (
          /* Login & Registration Tabs */
          <div>
            <div className="flex items-center gap-2 mb-6 select-none">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <h3 className="font-display font-black text-sm text-white uppercase tracking-widest">AeroGate Authorization</h3>
            </div>

            {/* Toggle Tabs */}
            <div className="flex bg-[#040514] border border-white/5 p-1 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className={`flex-1 py-2 text-[10px] uppercase tracking-wider font-black rounded-lg transition-all ${
                  activeTab === 'login'
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Secure Login
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('register')}
                className={`flex-1 py-2 text-[10px] uppercase tracking-wider font-black rounded-lg transition-all ${
                  activeTab === 'register'
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Register Node
              </button>
            </div>

            {/* LOGIN FORM */}
            <AnimatePresence mode="wait">
              {activeTab === 'login' ? (
                <motion.form 
                  key="login"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleLoginSubmit} 
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Email ID</label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-3.5 w-4 h-4 text-cyan-400" />
                      <input
                        type="email"
                        required
                        placeholder="operator@aeroglide.io"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Security Key (Password)</label>
                    <div className="relative flex items-center">
                      <Lock className="absolute left-3.5 w-4 h-4 text-cyan-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all transform active:scale-95 cursor-pointer text-center text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Authorize & Sync</span>
                  </button>

                  <div className="mt-2 flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <div className="h-px bg-white/5 flex-1" />
                      <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono">Or Quantum Direct Sync</span>
                      <div className="h-px bg-white/5 flex-1" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleSocialLogin('Google')}
                        className="flex items-center justify-center gap-2 bg-[#080b18]/40 border border-white/5 rounded-xl py-2.5 hover:border-cyan-500/30 transition-all font-semibold text-xs text-slate-300 hover:text-white cursor-pointer hover:shadow-[0_0_12px_rgba(6,182,212,0.1)] focus:outline-none"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                          <path
                            fill="#EA4335"
                            d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.328 0-6.027-2.7-6.027-6.028s2.7-6.028 6.027-6.028c1.554 0 2.946.592 4.004 1.555l3.148-3.148C19.196 2.85 15.938 1.8 12.24 1.8c-5.63 0-10.2 4.57-10.2 10.2s4.57 10.2 10.2 10.2c5.88 0 9.8-4.132 9.8-9.972 0-.616-.056-1.21-.157-1.743H12.24z"
                          />
                        </svg>
                        <span>Google Sync</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSocialLogin('Facebook')}
                        className="flex items-center justify-center gap-2 bg-[#080b18]/40 border border-white/5 rounded-xl py-2.5 hover:border-cyan-500/30 transition-all font-semibold text-xs text-slate-300 hover:text-white cursor-pointer hover:shadow-[0_0_12px_rgba(13,148,136,0.1)] focus:outline-none"
                      >
                        <svg className="w-3.5 h-3.5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        <span>Facebook Sync</span>
                      </button>
                    </div>
                  </div>
                </motion.form>
              ) : (
                /* REGISTRATION FORM */
                <motion.form 
                  key="register"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleRegisterSubmit} 
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Full Name</label>
                    <div className="relative flex items-center">
                      <User className="absolute left-3.5 w-4 h-4 text-cyan-400" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Email ID</label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-3.5 w-4 h-4 text-cyan-400" />
                      <input
                        type="email"
                        required
                        placeholder="john@aeroglide.io"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Password</label>
                      <div className="relative flex items-center">
                        <Lock className="absolute left-3.5 w-4 h-4 text-cyan-400" />
                        <input
                          type="password"
                          required
                          placeholder="••••••••"
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Security Clearance</label>
                      <select
                        value={clearanceLevel}
                        onChange={(e) => setClearanceLevel(e.target.value)}
                        className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 px-4 text-sm text-slate-300 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 cursor-pointer h-[46px]"
                      >
                        <option value="Alpha">Alpha Tier</option>
                        <option value="Beta">Beta Tier</option>
                        <option value="Gamma">Gamma Tier</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all transform active:scale-95 cursor-pointer text-center text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <Cpu className="w-4 h-4" />
                    <span>Create Node Pass</span>
                  </button>

                  <div className="mt-2 flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <div className="h-px bg-white/5 flex-1" />
                      <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono">Or Quantum Direct Sync</span>
                      <div className="h-px bg-white/5 flex-1" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleSocialLogin('Google')}
                        className="flex items-center justify-center gap-2 bg-[#080b18]/40 border border-white/5 rounded-xl py-2.5 hover:border-cyan-500/30 transition-all font-semibold text-xs text-slate-300 hover:text-white cursor-pointer hover:shadow-[0_0_12px_rgba(6,182,212,0.1)] focus:outline-none"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                          <path
                            fill="#EA4335"
                            d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.328 0-6.027-2.7-6.027-6.028s2.7-6.028 6.027-6.028c1.554 0 2.946.592 4.004 1.555l3.148-3.148C19.196 2.85 15.938 1.8 12.24 1.8c-5.63 0-10.2 4.57-10.2 10.2s4.57 10.2 10.2 10.2c5.88 0 9.8-4.132 9.8-9.972 0-.616-.056-1.21-.157-1.743H12.24z"
                          />
                        </svg>
                        <span>Google Sync</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSocialLogin('Facebook')}
                        className="flex items-center justify-center gap-2 bg-[#080b18]/40 border border-white/5 rounded-xl py-2.5 hover:border-cyan-500/30 transition-all font-semibold text-xs text-slate-300 hover:text-white cursor-pointer hover:shadow-[0_0_12px_rgba(13,148,136,0.1)] focus:outline-none"
                      >
                        <svg className="w-3.5 h-3.5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        <span>Facebook Sync</span>
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
}
