"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Hotel, Bus, Train, Calendar, User, Search, MapPin, ArrowLeftRight } from 'lucide-react';

interface Location {
  name: string;
  code: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

interface SearchTabsProps {
  locations: Location[];
  onSearch: (type: 'flight' | 'hotel' | 'bus' | 'train', criteria: any) => void;
  onFromSelect?: (loc: Location) => void;
  onToSelect?: (loc: Location) => void;
}

type TabType = 'flight' | 'hotel' | 'bus' | 'train';

export default function SearchTabs({ locations = [], onSearch, onFromSelect, onToSelect }: SearchTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('flight');

  // Input States
  const [fromQuery, setFromQuery] = useState('');
  const [toQuery, setToQuery] = useState('');
  const [selectedFrom, setSelectedFrom] = useState<Location | null>(null);
  const [selectedTo, setSelectedTo] = useState<Location | null>(null);
  const [date, setDate] = useState('2026-06-15');
  const [passengers, setPassengers] = useState('1 Passenger');
  const [travelClass, setTravelClass] = useState('Economy');
  
  // Hotel state
  const [hotelCity, setHotelCity] = useState('');
  const [hotelNights, setHotelNights] = useState('3 Nights');
  const [hotelGuests, setHotelGuests] = useState('2 Guests');

  // Auto-populate inputs from URL parameters
  useEffect(() => {
    if (locations.length === 0) return;
    if (typeof window === 'undefined') return;

    const urlParams = new URLSearchParams(window.location.search);
    const activate = urlParams.get('activate') === 'true';
    if (!activate) return;

    const type = (urlParams.get('type') || 'flight') as TabType;
    const fromCode = urlParams.get('from');
    const toCode = urlParams.get('to');

    setActiveTab(type);

    let fromLoc = locations.find(l => l.code === fromCode) || locations[0];
    let toLoc = locations.find(l => l.code === toCode) || locations[1];

    if (fromLoc?.code === toLoc?.code && locations.length > 1) {
      toLoc = locations.find(l => l.code !== fromLoc?.code) || locations[1];
    }

    setSelectedFrom(fromLoc);
    setSelectedTo(toLoc);

    if (type === 'flight') {
      setFromQuery(fromLoc ? `${fromLoc.city} (${fromLoc.code})` : 'London (LHR)');
      setToQuery(toLoc ? `${toLoc.city} (${toLoc.code})` : 'New York (JFK)');
    } else if (type === 'hotel') {
      setHotelCity(toLoc?.city || 'New York');
    } else {
      setFromQuery(fromLoc?.city || 'London');
      setToQuery(toLoc?.city || 'New York');
    }
  }, [locations]);

  // Dropdown Autocomplete states
  const [fromDropdownOpen, setFromDropdownOpen] = useState(false);
  const [toDropdownOpen, setToDropdownOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);

  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (fromRef.current && !fromRef.current.contains(event.target as Node)) {
        setFromDropdownOpen(false);
      }
      if (toRef.current && !toRef.current.contains(event.target as Node)) {
        setToDropdownOpen(false);
      }
      if (cityRef.current && !cityRef.current.contains(event.target as Node)) {
        setCityDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const tabs = [
    { id: 'flight', label: 'Flights', icon: Plane },
    { id: 'hotel', label: 'Hotels', icon: Hotel },
    { id: 'bus', label: 'Buses', icon: Bus },
    { id: 'train', label: 'Trains', icon: Train }
  ] as const;

  // Filter locations based on typing
  const filteredFrom = locations.filter(loc => 
    loc.city.toLowerCase().includes(fromQuery.toLowerCase()) || 
    loc.code.toLowerCase().includes(fromQuery.toLowerCase()) ||
    loc.name.toLowerCase().includes(fromQuery.toLowerCase())
  );

  const filteredTo = locations.filter(loc => 
    loc.city.toLowerCase().includes(toQuery.toLowerCase()) || 
    loc.code.toLowerCase().includes(toQuery.toLowerCase()) ||
    loc.name.toLowerCase().includes(toQuery.toLowerCase())
  );

  const filteredCities = Array.from(new Set(locations.map(l => l.city))).filter(city =>
    city.toLowerCase().includes(hotelCity.toLowerCase())
  );

  const handleSwap = () => {
    const tempLoc = selectedFrom;
    setSelectedFrom(selectedTo);
    setSelectedTo(tempLoc);
    
    const tempQuery = fromQuery;
    setFromQuery(toQuery);
    setToQuery(tempQuery);

    if (onFromSelect && selectedTo) onFromSelect(selectedTo);
    if (onToSelect && selectedFrom) onToSelect(selectedFrom);
  };

  const executeSearch = () => {
    if (activeTab === 'flight') {
      onSearch('flight', {
        from: selectedFrom?.code || fromQuery,
        to: selectedTo?.code || toQuery,
        date,
        passengers,
        class: travelClass
      });
    } else if (activeTab === 'hotel') {
      onSearch('hotel', {
        city: hotelCity,
        nights: hotelNights,
        guests: hotelGuests,
        date
      });
    } else if (activeTab === 'bus') {
      onSearch('bus', {
        from: fromQuery || selectedFrom?.city,
        to: toQuery || selectedTo?.city,
        date
      });
    } else if (activeTab === 'train') {
      onSearch('train', {
        from: fromQuery || selectedFrom?.city,
        to: toQuery || selectedTo?.city,
        date,
        class: travelClass
      });
    }
  };

  return (
    <div className="w-full glass-panel p-6 md:p-8 rounded-3xl border-white/5 shadow-2xl relative">
      {/* Background glow node */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-400/10 blur-3xl rounded-full pointer-events-none" />

      {/* Tabs list */}
      <div className="flex border-b border-white/5 pb-4 mb-6 gap-2 overflow-x-auto">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 ${
                isActive ? 'text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeTabUnderline"
                  className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.6)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Inputs Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
        
        {/* FLIGHT, BUS, TRAIN - FROM/TO PICKERS */}
        {activeTab !== 'hotel' ? (
          <>
            {/* From Input */}
            <div ref={fromRef} className="lg:col-span-4 relative">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Origin</label>
              <div className="relative flex items-center">
                <MapPin className="absolute left-3 w-4 h-4 text-cyan-400" />
                <input
                  type="text"
                  placeholder="City or Airport (e.g. London)"
                  value={fromQuery}
                  onChange={(e) => {
                    setFromQuery(e.target.value);
                    setFromDropdownOpen(true);
                  }}
                  onFocus={() => setFromDropdownOpen(true)}
                  className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                />
              </div>

              {/* Autocomplete Dropdown */}
              <AnimatePresence>
                {fromDropdownOpen && filteredFrom.length > 0 && (
                  <motion.ul
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute z-30 left-0 right-0 mt-1 max-h-60 overflow-y-auto glass-panel border-white/10 rounded-xl overflow-hidden shadow-2xl py-1"
                  >
                    {filteredFrom.map((loc) => (
                      <li
                        key={loc.code}
                        onClick={() => {
                          setSelectedFrom(loc);
                          setFromQuery(`${loc.city} (${loc.code})`);
                          setFromDropdownOpen(false);
                          if (onFromSelect) onFromSelect(loc);
                        }}
                        className="px-4 py-2.5 hover:bg-white/5 cursor-pointer text-xs flex justify-between items-center border-b border-white/5 last:border-0"
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold text-slate-100">{loc.city} ({loc.code})</span>
                          <span className="text-[10px] text-slate-400">{loc.name}</span>
                        </div>
                        <span className="text-[10px] bg-slate-900 border border-white/5 text-cyan-400 font-bold px-1.5 py-0.5 rounded">
                          {loc.country}
                        </span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Swap Button */}
            <div className="lg:col-span-1 flex items-center justify-center pt-5">
              <button 
                onClick={handleSwap}
                className="w-8 h-8 rounded-full border border-white/5 bg-[#090c1e] text-cyan-400 hover:border-cyan-500/35 hover:scale-105 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-md"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* To Input */}
            <div ref={toRef} className="lg:col-span-4 relative">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Destination</label>
              <div className="relative flex items-center">
                <MapPin className="absolute left-3 w-4 h-4 text-cyan-400" />
                <input
                  type="text"
                  placeholder="Where to?"
                  value={toQuery}
                  onChange={(e) => {
                    setToQuery(e.target.value);
                    setToDropdownOpen(true);
                  }}
                  onFocus={() => setToDropdownOpen(true)}
                  className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                />
              </div>

              {/* Autocomplete Dropdown */}
              <AnimatePresence>
                {toDropdownOpen && filteredTo.length > 0 && (
                  <motion.ul
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute z-30 left-0 right-0 mt-1 max-h-60 overflow-y-auto glass-panel border-white/10 rounded-xl overflow-hidden shadow-2xl py-1"
                  >
                    {filteredTo.map((loc) => (
                      <li
                        key={loc.code}
                        onClick={() => {
                          setSelectedTo(loc);
                          setToQuery(`${loc.city} (${loc.code})`);
                          setToDropdownOpen(false);
                          if (onToSelect) onToSelect(loc);
                        }}
                        className="px-4 py-2.5 hover:bg-white/5 cursor-pointer text-xs flex justify-between items-center border-b border-white/5 last:border-0"
                      >
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold text-slate-100">{loc.city} ({loc.code})</span>
                          <span className="text-[10px] text-slate-400">{loc.name}</span>
                        </div>
                        <span className="text-[10px] bg-slate-900 border border-white/5 text-cyan-400 font-bold px-1.5 py-0.5 rounded">
                          {loc.country}
                        </span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          /* HOTEL SEARCH ONLY - CITY INPUT */
          <div ref={cityRef} className="lg:col-span-9 relative">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Destination City</label>
            <div className="relative flex items-center">
              <MapPin className="absolute left-3 w-4 h-4 text-cyan-400" />
              <input
                type="text"
                placeholder="Enter city (e.g. New York, Paris)"
                value={hotelCity}
                onChange={(e) => {
                  setHotelCity(e.target.value);
                  setCityDropdownOpen(true);
                }}
                onFocus={() => setCityDropdownOpen(true)}
                className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
              />
            </div>

            {/* Autocomplete Dropdown */}
            <AnimatePresence>
              {cityDropdownOpen && filteredCities.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute z-30 left-0 right-0 mt-1 max-h-60 overflow-y-auto glass-panel border-white/10 rounded-xl overflow-hidden shadow-2xl py-1"
                >
                  {filteredCities.map((city) => (
                    <li
                      key={city}
                      onClick={() => {
                        setHotelCity(city);
                        setCityDropdownOpen(false);
                      }}
                      className="px-4 py-3 hover:bg-white/5 cursor-pointer text-xs flex items-center gap-2 text-slate-100 border-b border-white/5 last:border-0"
                    >
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="font-semibold">{city}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Date Input */}
        <div className="lg:col-span-3">
          <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 ml-1">Departure Date</label>
          <div className="relative flex items-center">
            <Calendar className="absolute left-3 w-4 h-4 text-cyan-400" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#080b18]/60 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
            />
          </div>
        </div>

      </div>

      {/* Sub-inputs: Passengers / Class */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-white/5 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          {activeTab === 'flight' && (
            <>
              {/* Passengers select */}
              <div className="relative">
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="bg-[#090b20] border border-white/5 text-slate-300 text-xs px-3.5 py-1.5 rounded-lg focus:outline-none focus:border-cyan-500/30 cursor-pointer"
                >
                  <option>1 Passenger</option>
                  <option>2 Passengers</option>
                  <option>4 Passengers</option>
                </select>
              </div>

              {/* Class select */}
              <div className="relative">
                <select
                  value={travelClass}
                  onChange={(e) => setTravelClass(e.target.value)}
                  className="bg-[#090b20] border border-white/5 text-slate-300 text-xs px-3.5 py-1.5 rounded-lg focus:outline-none focus:border-cyan-500/30 cursor-pointer"
                >
                  <option>Economy</option>
                  <option>Business</option>
                  <option>First Class</option>
                </select>
              </div>
            </>
          )}

          {activeTab === 'hotel' && (
            <>
              {/* Nights select */}
              <div className="relative">
                <select
                  value={hotelNights}
                  onChange={(e) => setHotelNights(e.target.value)}
                  className="bg-[#090b20] border border-white/5 text-slate-300 text-xs px-3.5 py-1.5 rounded-lg focus:outline-none focus:border-cyan-500/30 cursor-pointer"
                >
                  <option>1 Night</option>
                  <option>2 Nights</option>
                  <option>3 Nights</option>
                  <option>5 Nights</option>
                  <option>7 Nights</option>
                </select>
              </div>

              {/* Guests select */}
              <div className="relative">
                <select
                  value={hotelGuests}
                  onChange={(e) => setHotelGuests(e.target.value)}
                  className="bg-[#090b20] border border-white/5 text-slate-300 text-xs px-3.5 py-1.5 rounded-lg focus:outline-none focus:border-cyan-500/30 cursor-pointer"
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                </select>
              </div>
            </>
          )}

          {activeTab === 'train' && (
            <div className="relative">
              <select
                value={travelClass}
                onChange={(e) => setTravelClass(e.target.value)}
                className="bg-[#090b20] border border-white/5 text-slate-300 text-xs px-3.5 py-1.5 rounded-lg focus:outline-none focus:border-cyan-500/30 cursor-pointer"
              >
                <option value="1A">AC First Class (1A)</option>
                <option value="2A">AC 2 Tier (2A)</option>
                <option value="3A">AC 3 Tier (3A)</option>
                <option value="SL">Sleeper Class (SL)</option>
              </select>
            </div>
          )}
        </div>

        {/* CTA Search Button */}
        <button
          onClick={executeSearch}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-sm px-8 py-3 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all duration-300 transform active:scale-95 cursor-pointer select-none"
        >
          <Search className="w-4 h-4" />
          <span>Explore Corridors</span>
        </button>
      </div>

    </div>
  );
}
