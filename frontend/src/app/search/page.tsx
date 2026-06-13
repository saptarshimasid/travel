"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Globe3D from '@/components/Globe3D';
import SearchTabs from '@/components/SearchTabs';
import FlightCard from '@/components/FlightCard';
import HotelCard from '@/components/HotelCard';
import BusCard from '@/components/BusCard';
import TrainCard from '@/components/TrainCard';
import SeatSelector from '@/components/SeatSelector';
import BookingModal from '@/components/BookingModal';
import LoginModal from '@/components/LoginModal';
import { Compass, Sparkles, Filter, ChevronDown, ListFilter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '@/components/Footer';
import { api } from '../../utils/api';

export default function SearchPage() {
  const router = useRouter();
  const [locations, setLocations] = useState<any[]>([]);
  const [selectedFrom, setSelectedFrom] = useState<any | null>(null);
  const [selectedTo, setSelectedTo] = useState<any | null>(null);
  
  // Active Search states
  const [searchActive, setSearchActive] = useState(false);
  const [searchType, setSearchType] = useState<'flight' | 'hotel' | 'bus' | 'train'>('flight');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isLoadingResults, setIsLoadingResults] = useState(false);
  const [searchParams, setSearchParams] = useState<any>({});

  // Interactive seat selector states
  const [selectedItinerary, setSelectedItinerary] = useState<any | null>(null);
  const [selectedClass, setSelectedClass] = useState<string>('Economy');
  const [showSeatSelector, setShowSeatSelector] = useState(false);

  // Booking details checkout states
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [passengerSeats, setPassengerSeats] = useState<string[]>([]);
  const [finalPrice, setFinalPrice] = useState(0);

  // Gating & Auth direct sync states
  const [user, setUser] = useState<any>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // results smooth scroll anchor ref
  const resultsRef = useRef<HTMLDivElement>(null);

  // 1. Fetch locations coordinates
  useEffect(() => {
    const fetchLocs = async () => {
      const data = await api.getLocations();
      setLocations(data);
      // Set initial default selections on globe
      if (data.length > 1) {
        setSelectedFrom(data[0]); // London
        setSelectedTo(data[1]);   // New York
      }
    };
    fetchLocs();
  }, []);

  // 1b. Auto-activate search from URL parameters when locations are loaded
  useEffect(() => {
    if (locations.length === 0) return;

    const triggerParamsSearch = async () => {
      if (typeof window === 'undefined') return;
      const urlParams = new URLSearchParams(window.location.search);
      const activate = urlParams.get('activate') === 'true';
      if (!activate) return;

      const type = (urlParams.get('type') || 'flight') as 'flight' | 'hotel' | 'bus' | 'train';
      const fromCode = urlParams.get('from');
      const toCode = urlParams.get('to');

      let fromLoc = locations.find(l => l.code === fromCode) || locations[0];
      let toLoc = locations.find(l => l.code === toCode) || locations[1];

      // Avoid same origin and destination if possible
      if (fromLoc?.code === toLoc?.code && locations.length > 1) {
        toLoc = locations.find(l => l.code !== fromLoc?.code) || locations[1];
      }

      setSelectedFrom(fromLoc);
      setSelectedTo(toLoc);
      setSearchType(type);

      const criteria: any = {};
      if (type === 'flight') {
        criteria.from = fromLoc ? `${fromLoc.city} (${fromLoc.code})` : 'London (LHR)';
        criteria.to = toLoc ? `${toLoc.city} (${toLoc.code})` : 'New York (JFK)';
        criteria.date = '2026-06-15';
        criteria.passengers = '1 Passenger';
        criteria.class = 'Economy';
      } else if (type === 'hotel') {
        criteria.city = toLoc?.city || 'New York';
        criteria.nights = '3 Nights';
        criteria.guests = '2 Guests';
        criteria.date = '2026-06-15';
      } else {
        criteria.from = fromLoc?.city || 'London';
        criteria.to = toLoc?.city || 'New York';
        criteria.date = '2026-06-15';
        if (type === 'train') criteria.class = '1A';
      }

      // Execute search query
      await handleSearchExecute(type, criteria);
    };

    triggerParamsSearch();
  }, [locations]);

  // Auth synchronization listener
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

    const handleAuthChange = () => {
      const stored = localStorage.getItem('user_node');
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch (e) {
          console.error(e);
        }
      } else {
        setUser(null);
      }
    };
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, []);

  // Smooth scroll down to results section when loaded
  useEffect(() => {
    if (searchActive && !isLoadingResults) {
      const timer = setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [searchActive, isLoadingResults]);

  // 2. Fetch search results from Express
  const handleSearchExecute = async (type: 'flight' | 'hotel' | 'bus' | 'train', criteria: any) => {
    setIsLoadingResults(true);
    setSearchActive(true);
    setSearchType(type);
    setSearchParams(criteria);
    setSelectedItinerary(null);
    setShowSeatSelector(false);

    try {
      let data = [];
      if (type === 'flight') {
        const fromStr = criteria.from?.split(' ')[0] || criteria.from;
        const toStr = criteria.to?.split(' ')[0] || criteria.to;
        setSelectedClass(criteria.class);
        data = await api.searchFlights(fromStr, toStr);
      } else if (type === 'hotel') {
        data = await api.searchHotels(criteria.city);
      } else {
        const fromStr = criteria.from;
        const toStr = criteria.to;
        if (type === 'train') setSelectedClass(criteria.class);
        if (type === 'bus') {
          data = await api.searchBuses(fromStr, toStr);
        } else {
          data = await api.searchTrains(fromStr, toStr);
        }
      }
      setSearchResults(data);
    } catch (err) {
      console.error(err);
      setSearchResults([]);
    } finally {
      // Small visual delay to appreciate beautiful loader
      setTimeout(() => {
        setIsLoadingResults(false);
      }, 800);
    }
  };

  // From/To autocomplete selection updates Globe points
  const handleFromGlobeSelect = (loc: any) => {
    setSelectedFrom(loc);
  };

  const handleToGlobeSelect = (loc: any) => {
    setSelectedTo(loc);
  };

  // Itinerary selected - Flight/Bus/Train triggers Seat Selection, Hotel skips to direct checkout
  const handleItinerarySelect = (item: any, optionSelected?: any) => {
    if (!user) {
      setIsLoginOpen(true);
      return;
    }

    setSelectedItinerary(item);
    
    if (searchType === 'hotel') {
      // Hotel directly books rooms (no seat matrix)
      setPassengerSeats([optionSelected.type]);
      setFinalPrice(optionSelected.price * parseInt(searchParams.nights?.split(' ')[0] || '3'));
      setShowCheckoutModal(true);
    } else {
      // Flight/Bus/Train needs seat selection
      if (searchType === 'train') {
        setSelectedClass(optionSelected.name);
      }
      setShowSeatSelector(true);
    }
  };

  // Seat Selector callback
  const handleSeatConfirm = (seats: string[], extraFee: number) => {
    setPassengerSeats(seats);
    
    // Compute total price based on seat count
    const itemPrice = searchType === 'flight' 
      ? (selectedClass.toLowerCase() === 'business' ? selectedItinerary.classes.business : selectedClass.toLowerCase() === 'first class' ? selectedItinerary.classes.firstClass : selectedItinerary.price)
      : searchType === 'train'
      ? selectedItinerary.classes.find((c: any) => c.name === selectedClass)?.price || selectedItinerary.classes[0].price
      : selectedItinerary.price;

    setFinalPrice(itemPrice * seats.length + extraFee);
    setShowCheckoutModal(true);
  };

  const handleLoginSuccess = (loggedInUser: any) => {
    setUser(loggedInUser);
    setIsLoginOpen(false);
    window.dispatchEvent(new Event('auth-change'));
  };

  return (
    <div className="relative min-h-screen bg-[#020308] text-slate-100 font-sans pb-0">
      {/* Floating Header */}
      <Navbar />

      {/* Floating cosmic stardust particles */}
      <div className="absolute top-[12vh] left-[8vw] w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping opacity-40 pointer-events-none" />
      <div className="absolute top-[35vh] right-[12vw] w-2 h-2 rounded-full bg-violet-400 animate-pulse opacity-30 pointer-events-none" />
      <div className="absolute top-[70vh] left-[20vw] w-1 h-1 rounded-full bg-pink-400 animate-pulse opacity-50 pointer-events-none" />
      <div className="absolute top-[55vh] right-[25vw] w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping opacity-25 pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 pt-28">
        
        {/* Header Summary with staggered reveal */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-8 select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.25)] animate-bounce-slow">
            <Compass className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-2xl tracking-wide text-white">AeroPortal Dashboard</h2>
            <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mt-0.5">Explore global travel pathways</p>
          </div>
        </motion.div>

        {/* Dashboard Grid split: Left Query block, Right 3D Navigation Globe */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12"
        >
          
          {/* Query block (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <SearchTabs 
              locations={locations} 
              onSearch={handleSearchExecute}
              onFromSelect={handleFromGlobeSelect}
              onToSelect={handleToGlobeSelect}
            />
          </div>

          {/* 3D Navigation Globe (5 Cols) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <Globe3D 
              locations={locations}
              selectedFrom={selectedFrom}
              selectedTo={selectedTo}
            />
          </motion.div>

        </motion.div>

        {/* Interactive result listings */}
        <AnimatePresence mode="wait">
          {searchActive && (
            <motion.div
              ref={resultsRef}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-8 border-t border-white/5 pt-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Listings Results column (7 Cols) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div className="flex justify-between items-center mb-2 select-none">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">Transit Results</h3>
                      <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-0.5">
                        {searchResults.length} pathways verified
                      </p>
                    </div>

                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 bg-slate-950/40 text-[10px] uppercase font-bold tracking-wider text-slate-400 hover:text-white transition-colors duration-300">
                      <ListFilter className="w-3.5 h-3.5" />
                      <span>Quick Filter</span>
                    </button>
                  </div>

                  {isLoadingResults ? (
                    /* Elegant Skeleton Loader */
                    <div className="flex flex-col gap-4">
                      {[1, 2, 3].map((s) => (
                        <div key={s} className="w-full h-32 rounded-2xl bg-slate-900/30 border border-white/5 animate-pulse flex flex-col p-6 justify-between">
                          <div className="flex justify-between items-center">
                            <div className="w-24 h-4 bg-white/5 rounded" />
                            <div className="w-16 h-4 bg-white/5 rounded" />
                          </div>
                          <div className="w-full h-2 bg-white/5 rounded my-3" />
                          <div className="flex justify-between items-center">
                            <div className="w-16 h-3 bg-white/5 rounded" />
                            <div className="w-20 h-6 bg-white/5 rounded" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : searchResults.length > 0 ? (
                    /* Search Lists depending on Active type */
                    <div className="flex flex-col gap-4">
                      {searchType === 'flight' && searchResults.map((item) => (
                        <FlightCard 
                          key={item.id} 
                          flight={item} 
                          classSelected={selectedClass}
                          onSelect={(fl, cls) => handleItinerarySelect(fl, { type: cls })}
                        />
                      ))}
                      {searchType === 'hotel' && searchResults.map((item) => (
                        <HotelCard 
                          key={item.id} 
                          hotel={item} 
                          onBook={(ht, rm) => handleItinerarySelect(ht, rm)}
                        />
                      ))}
                      {searchType === 'bus' && searchResults.map((item) => (
                        <BusCard 
                          key={item.id} 
                          bus={item} 
                          onSelect={(b) => handleItinerarySelect(b)}
                        />
                      ))}
                      {searchType === 'train' && searchResults.map((item) => (
                        <TrainCard 
                          key={item.id} 
                          train={item} 
                          onSelect={(tr, cls) => handleItinerarySelect(tr, cls)}
                        />
                      ))}
                    </div>
                  ) : (
                    /* No results feedback */
                    <div className="glass-panel border-white/5 p-12 rounded-2xl text-center select-none">
                      <p className="text-sm text-slate-400">No transit routes found matching search filters.</p>
                      <p className="text-xs text-slate-500 mt-1">Try relaxing stopovers or destination fields.</p>
                    </div>
                  )}
                </div>

                {/* Right Interactive Seating layout column (5 Cols) */}
                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait">
                    {showSeatSelector && selectedItinerary && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="sticky top-28"
                      >
                        <h3 className="font-display font-bold text-lg text-white mb-6 select-none">Cabin Matrix</h3>
                        <SeatSelector 
                          type={searchType as 'flight' | 'bus' | 'train'}
                          basePrice={
                            searchType === 'flight' 
                              ? (selectedClass.toLowerCase() === 'business' ? selectedItinerary.classes.business : selectedClass.toLowerCase() === 'first class' ? selectedItinerary.classes.firstClass : selectedItinerary.price)
                              : searchType === 'train'
                              ? selectedItinerary.classes.find((c: any) => c.name === selectedClass)?.price || selectedItinerary.classes[0].price
                              : selectedItinerary.price
                          }
                          onSeatConfirm={handleSeatConfirm}
                          onCancel={() => setShowSeatSelector(false)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Multi-step Payment Checkout Modal */}
      <AnimatePresence>
        {showCheckoutModal && selectedItinerary && (
          <BookingModal
            type={searchType}
            itemDetails={
              searchType === 'flight'
                ? { ...selectedItinerary, classSelected: selectedClass }
                : searchType === 'hotel'
                ? { ...selectedItinerary, roomType: passengerSeats[0], nights: parseInt(searchParams.nights?.split(' ')[0] || '3') }
                : searchType === 'train'
                ? { ...selectedItinerary, classSelected: selectedClass }
                : selectedItinerary
            }
            selectedSeats={passengerSeats}
            totalPrice={finalPrice}
            travelDate={searchParams.date || '2026-06-15'}
            onSuccess={() => {
              setShowCheckoutModal(false);
              router.push('/dashboard'); // Redirect to dashboard to view dynamic tickets!
            }}
            onClose={() => setShowCheckoutModal(false)}
          />
        )}
      </AnimatePresence>

      {/* Security Credentials Login Popup */}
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
