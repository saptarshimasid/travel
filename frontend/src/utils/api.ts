"use client";

// Define Data Models
export interface Location {
  name: string;
  code: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export interface Flight {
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

export interface Hotel {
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
  lat: number;
  lng: number;
  rooms: {
    type: string;
    price: number;
    features: string[];
    available: number;
  }[];
}

export interface Bus {
  id: string;
  operator: string;
  busType: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  rating: number;
  seatsAvailable: number;
  amenities: string[];
}

export interface Train {
  id: string;
  name: string;
  number: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  runsOn: string[];
  classes: {
    code: string;
    name: string;
    price: number;
    available: string;
  }[];
}

export interface Booking {
  id: string;
  type: 'flight' | 'hotel' | 'bus' | 'train';
  itemDetails: any;
  passengerDetails: {
    name: string;
    age: number;
    email: string;
    gender: string;
    seatOrRoomNumber: string;
  }[];
  totalPrice: number;
  bookingDate: string;
  travelDate: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  qrCode: string;
}

// 1. Static Locations Database
export const LOCATIONS: Location[] = [
  { name: "London Heathrow", code: "LHR", city: "London", country: "United Kingdom", lat: 51.5074, lng: -0.1278 },
  { name: "John F. Kennedy Intl", code: "JFK", city: "New York", country: "United States", lat: 40.7128, lng: -74.0060 },
  { name: "Haneda Airport", code: "HND", city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503 },
  { name: "Charles de Gaulle", code: "CDG", city: "Paris", country: "France", lat: 48.8566, lng: 2.3522 },
  { name: "Indira Gandhi Intl", code: "DEL", city: "Delhi", country: "India", lat: 28.6139, lng: 77.2090 },
  { name: "Sydney Kingsford Smith", code: "SYD", city: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093 },
  { name: "Dubai International", code: "DXB", city: "Dubai", country: "United Arab Emirates", lat: 25.2048, lng: 55.2708 },
  { name: "Changi Airport", code: "SIN", city: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198 },
  { name: "Cairo Intl Airport", code: "CAI", city: "Cairo", country: "Egypt", lat: 30.0444, lng: 31.2357 },
  { name: "Galeão International", code: "GIG", city: "Rio de Janeiro", country: "Brazil", lat: -22.9068, lng: -43.1729 }
];

// 2. Generate Flights
export const generateFlights = (): Flight[] => {
  const list: Flight[] = [];
  const airlines = ["AeroGlide", "SkyLux", "Nova Wings", "Solas Airways", "Vesper Air"];
  const airlineLogos = ["✈️", "🚀", "🪐", "⭐", "⚡"];
  const amenitiesList = ["In-flight Wi-Fi", "USB Power Outlets", "Premium Meals", "Extra Legroom", "Noise-cancelling Headphones", "In-flight Entertainment"];
  
  let flightIdCounter = 100;
  LOCATIONS.forEach(fromLoc => {
    LOCATIONS.forEach(toLoc => {
      if (fromLoc.code !== toLoc.code) {
        for (let i = 0; i < 2; i++) {
          const id = `FL-${flightIdCounter++}`;
          const airlineIdx = (flightIdCounter + i) % airlines.length;
          const flightNumber = `${airlines[airlineIdx].substring(0, 2).toUpperCase()}-${100 + (flightIdCounter % 900)}`;
          
          const latDiff = Math.abs(fromLoc.lat - toLoc.lat);
          const lngDiff = Math.abs(fromLoc.lng - toLoc.lng);
          const distanceDegrees = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);
          const flightHours = Math.max(1, Math.round(distanceDegrees * 0.7));
          const flightMins = (flightIdCounter * 7) % 60;
          const duration = `${flightHours}h ${flightMins}m`;

          const basePrice = Math.round(150 + distanceDegrees * 35 + (flightIdCounter % 50));

          const departureHour = 6 + (flightIdCounter % 16);
          const departureMinute = (flightIdCounter % 2 === 0) ? "30" : "00";
          const departureTime = `${departureHour}:${departureMinute}`;
          
          const arrivalHour = (departureHour + flightHours) % 24;
          const arrivalMinute = (parseInt(departureMinute) + flightMins) % 60;
          const arrivalTime = `${arrivalHour.toString().padStart(2, '0')}:${arrivalMinute.toString().padStart(2, '0')}`;

          list.push({
            id,
            airline: airlines[airlineIdx],
            airlineLogo: airlineLogos[airlineIdx],
            flightNumber,
            from: fromLoc,
            to: toLoc,
            departureTime,
            arrivalTime,
            duration,
            stops: flightHours > 8 ? 1 : 0,
            price: basePrice,
            classes: {
              economy: basePrice,
              business: Math.round(basePrice * 2.2),
              firstClass: Math.round(basePrice * 4.5)
            },
            amenities: amenitiesList.filter((_, idx) => (flightIdCounter + idx) % 3 === 0)
          });
        }
      }
    });
  });
  return list;
};

// 3. Generate Hotels
export const generateHotels = (): Hotel[] => {
  const list: Hotel[] = [];
  const hotelAdjectives = ["Grand", "Aether", "Luminary", "Royal", "Vista", "Vesper", "Solas", "Paradiso", "Zenith", "Sanctuary"];
  const hotelNouns = ["Palace", "Resort & Spa", "Plaza", "Heights", "Mansion", "Oasis", "Retreat", "Boutique Hotel", "Suites"];
  const hotelAmenities = ["Rooftop Infinity Pool", "Michelin Star Restaurant", "Luxury Spa", "24/7 Butler Service", "Private Balcony", "Smart Room Controls", "Complimentary Heliport Access", "Fitness Center & Yoga Studio"];
  const roomTypes = [
    { type: "Deluxe Suite", scale: 1.0, features: ["City View", "King Bed", "Rain Shower"] },
    { type: "Executive Skyline Suite", scale: 1.5, features: ["Skyline Panoramic View", "King Bed", "Separate Lounge", "Complimentary Lounge Access"] },
    { type: "Grand Celestial Villa", scale: 2.8, features: ["Private Plunge Pool", "Terrace", "Dedicated Butler", "Maxi Bar"] }
  ];

  let hotelIdCounter = 200;
  LOCATIONS.forEach(loc => {
    for (let i = 0; i < 3; i++) {
      const id = `HT-${hotelIdCounter++}`;
      const hotelName = `${hotelAdjectives[(hotelIdCounter + i) % hotelAdjectives.length]} ${hotelNouns[(hotelIdCounter + i * 2) % hotelNouns.length]}`;
      const basePrice = Math.round(120 + (hotelIdCounter % 280));
      const rating = parseFloat((4.2 + ((hotelIdCounter % 8) / 10)).toFixed(1));
      const reviewsCount = Math.floor(80 + (hotelIdCounter % 1500));

      list.push({
        id,
        name: hotelName,
        city: loc.city,
        country: loc.country,
        rating,
        reviewsCount,
        pricePerNight: basePrice,
        images: [`/api/images/hotel-${(i % 3) + 1}.jpg`],
        amenities: hotelAmenities.filter((_, idx) => (hotelIdCounter + idx) % 3 !== 0),
        description: `Experience supreme comfort at the ${hotelName}. Nestled in the heart of ${loc.city}, this architectural masterpiece offers unmatched views, stellar dining, and modern hospitality.`,
        lat: loc.lat + ((hotelIdCounter % 10) - 5) * 0.01,
        lng: loc.lng + ((hotelIdCounter % 12) - 6) * 0.01,
        rooms: roomTypes.map(rt => ({
          type: rt.type,
          price: Math.round(basePrice * rt.scale),
          features: rt.features,
          available: (hotelIdCounter % 5) + 1
        }))
      });
    }
  });
  return list;
};

// 4. Generate Buses
export const generateBuses = (): Bus[] => {
  const list: Bus[] = [];
  const busOperators = ["Zephyr Liner", "Apex Voyage", "Cosmo Express", "OmniTransit", "Stellar Cruiser"];
  const busTypes = ["Ultra Luxury A/C Sleeper (2+1)", "Executive Multi-Axle Scania Semi-Sleeper", "Royal Volvo Seater Club Class"];
  const busAmenities = ["Personal LCD Screen", "USB Fast Charging", "Premium Blanket & Pillow", "Complimentary Snacks & Water", "GPS Real-time Tracking", "WIFI Access"];
  
  let busIdCounter = 400;
  const busCities = ["London", "Paris", "Berlin", "Brussels", "Amsterdam", "Madrid", "Barcelona", "Rome", "Milan"];
  busCities.forEach(fromCity => {
    busCities.forEach(toCity => {
      if (fromCity !== toCity) {
        for (let i = 0; i < 2; i++) {
          const id = `BS-${busIdCounter++}`;
          const operatorIdx = busIdCounter % busOperators.length;
          const busType = busTypes[(busIdCounter + i) % busTypes.length];
          const basePrice = Math.round(25 + (busIdCounter % 45));
          
          const depHour = 8 + i * 10;
          const departureTime = `${depHour.toString().padStart(2, '0')}:00`;
          const durHours = 4 + (busIdCounter % 5);
          const arrivalTime = `${((depHour + durHours) % 24).toString().padStart(2, '0')}:30`;

          list.push({
            id,
            operator: busOperators[operatorIdx],
            busType,
            from: fromCity,
            to: toCity,
            departureTime,
            arrivalTime,
            duration: `${durHours}h 30m`,
            price: basePrice,
            rating: parseFloat((3.9 + ((busIdCounter % 10) / 10)).toFixed(1)),
            seatsAvailable: (busIdCounter % 24) + 6,
            amenities: busAmenities.filter((_, idx) => (busIdCounter + idx) % 3 === 0)
          });
        }
      }
    });
  });
  return list;
};

// 5. Generate Trains
export const generateTrains = (): Train[] => {
  const list: Train[] = [];
  const trainNames = ["HyperGlide Express", "Aether Bullet", "Orient Horizon", "Star Voyager Train", "Zephyr Rail"];
  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  
  let trainIdCounter = 600;
  const trainCities = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"];
  trainCities.forEach(fromCity => {
    trainCities.forEach(toCity => {
      if (fromCity !== toCity) {
        for (let i = 0; i < 2; i++) {
          const id = `TR-${trainIdCounter++}`;
          const nameIdx = trainIdCounter % trainNames.length;
          const trainNumber = `${12000 + (trainIdCounter % 8000)}`;
          
          const basePrice = Math.round(15 + (trainIdCounter % 30));
          
          const depHour = 5 + i * 11;
          const departureTime = `${depHour.toString().padStart(2, '0')}:${(trainIdCounter % 2 === 0) ? "15" : "45"}`;
          const durHours = 6 + (trainIdCounter % 12);
          const arrivalTime = `${((depHour + durHours) % 24).toString().padStart(2, '0')}:30`;

          list.push({
            id,
            name: trainNames[nameIdx],
            number: trainNumber,
            from: fromCity,
            to: toCity,
            departureTime,
            arrivalTime,
            duration: `${durHours}h 45m`,
            runsOn: daysOfWeek.filter((_, idx) => (trainIdCounter + idx) % 4 !== 0),
            classes: [
              { code: "1A", name: "AC First Class", price: Math.round(basePrice * 4.2), available: `Available - ${(trainIdCounter % 8) + 1}` },
              { code: "2A", name: "AC 2 Tier", price: Math.round(basePrice * 2.6), available: `Available - ${(trainIdCounter % 15) + 3}` },
              { code: "3A", name: "AC 3 Tier", price: Math.round(basePrice * 1.8), available: `Available - ${(trainIdCounter % 40) + 10}` },
              { code: "SL", name: "Sleeper Class", price: basePrice, available: `Available - ${(trainIdCounter % 80) + 20}` }
            ]
          });
        }
      }
    });
  });
  return list;
};

// Default Static Seed Bookings
const defaultBookings: Booking[] = [
  {
    id: "BK-9801",
    type: "flight",
    itemDetails: {
      airline: "AeroGlide",
      airlineLogo: "✈️",
      flightNumber: "AE-242",
      from: LOCATIONS[0],
      to: LOCATIONS[1],
      departureTime: "08:30",
      arrivalTime: "16:15",
      duration: "7h 45m",
      price: 450,
      classSelected: "Business"
    },
    passengerDetails: [
      { name: "John Doe", age: 34, email: "john@example.com", gender: "Male", seatOrRoomNumber: "12B" }
    ],
    totalPrice: 990,
    bookingDate: "2026-05-10",
    travelDate: "2026-06-15",
    status: "upcoming",
    qrCode: "VERVE-FL-9801"
  },
  {
    id: "BK-3450",
    type: "hotel",
    itemDetails: {
      name: "Grand Palace & Spa",
      city: "Paris",
      country: "France",
      roomType: "Executive Skyline Suite",
      pricePerNight: 350,
      nights: 3
    },
    passengerDetails: [
      { name: "John Doe", age: 34, email: "john@example.com", gender: "Male", seatOrRoomNumber: "Suite 404" }
    ],
    totalPrice: 1050,
    bookingDate: "2026-04-12",
    travelDate: "2026-05-02",
    status: "completed",
    qrCode: "VERVE-HT-3450"
  }
];

// Initialize client storage
const getStoredBookings = (): Booking[] => {
  if (typeof window === 'undefined') return defaultBookings;
  const stored = localStorage.getItem('demo_bookings');
  if (!stored) {
    localStorage.setItem('demo_bookings', JSON.stringify(defaultBookings));
    return defaultBookings;
  }
  return JSON.parse(stored);
};

const saveStoredBookings = (list: Booking[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('demo_bookings', JSON.stringify(list));
  }
};

// 6. Unified Local Fallback Emulated API Client
export const api = {
  // Check if Express backend is running (resolves locally or remotely)
  async checkHealth(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), 2000);
      const res = await fetch('http://localhost:5001/api/locations', { signal: controller.signal });
      clearTimeout(id);
      return res.ok;
    } catch (e) {
      return false;
    }
  },

  // Get locations
  async getLocations(): Promise<Location[]> {
    const isLive = await this.checkHealth();
    if (isLive) {
      const res = await fetch('http://localhost:5001/api/locations');
      if (res.ok) return res.json();
    }
    return LOCATIONS;
  },

  // Search Flights
  async searchFlights(from: string, to: string): Promise<Flight[]> {
    const isLive = await this.checkHealth();
    if (isLive) {
      const res = await fetch(`http://localhost:5001/api/flights/search?from=${from}&to=${to}`);
      if (res.ok) return res.json();
    }
    
    // In-browser fallback
    const flights = generateFlights();
    return flights.filter(f => 
      (f.from.code.toLowerCase() === from.toLowerCase() || f.from.city.toLowerCase() === from.toLowerCase()) &&
      (f.to.code.toLowerCase() === to.toLowerCase() || f.to.city.toLowerCase() === to.toLowerCase())
    );
  },

  // Search Hotels
  async searchHotels(city: string): Promise<Hotel[]> {
    const isLive = await this.checkHealth();
    if (isLive) {
      const res = await fetch(`http://localhost:5001/api/hotels/search?city=${city}`);
      if (res.ok) return res.json();
    }
    
    // In-browser fallback
    const hotels = generateHotels();
    return hotels.filter(h => h.city.toLowerCase().includes(city.toLowerCase()));
  },

  // Search Buses
  async searchBuses(from: string, to: string): Promise<Bus[]> {
    const isLive = await this.checkHealth();
    if (isLive) {
      const res = await fetch(`http://localhost:5001/api/buses/search?from=${from}&to=${to}`);
      if (res.ok) return res.json();
    }
    
    // In-browser fallback
    const buses = generateBuses();
    return buses.filter(b => b.from.toLowerCase() === from.toLowerCase() && b.to.toLowerCase() === to.toLowerCase());
  },

  // Search Trains
  async searchTrains(from: string, to: string): Promise<Train[]> {
    const isLive = await this.checkHealth();
    if (isLive) {
      const res = await fetch(`http://localhost:5001/api/trains/search?from=${from}&to=${to}`);
      if (res.ok) return res.json();
    }
    
    // In-browser fallback
    const trains = generateTrains();
    return trains.filter(t => t.from.toLowerCase() === from.toLowerCase() && t.to.toLowerCase() === to.toLowerCase());
  },

  // Create Booking
  async createBooking(bookingDetails: any): Promise<Booking> {
    const isLive = await this.checkHealth();
    if (isLive) {
      const res = await fetch('http://localhost:5001/api/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingDetails)
      });
      if (res.ok) return res.json();
    }

    // In-browser fallback
    const { type, itemDetails, passengerDetails, totalPrice, travelDate } = bookingDetails;
    const newBooking: Booking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      type,
      itemDetails,
      passengerDetails,
      totalPrice,
      bookingDate: new Date().toISOString().split('T')[0],
      travelDate,
      status: 'upcoming',
      qrCode: `VERVE-${type.toUpperCase().substring(0, 2)}-${Math.floor(1000 + Math.random() * 9000)}`
    };

    const bookings = getStoredBookings();
    bookings.push(newBooking);
    saveStoredBookings(bookings);
    return newBooking;
  },

  // Get Bookings List
  async getBookingsList(): Promise<Booking[]> {
    const isLive = await this.checkHealth();
    if (isLive) {
      const res = await fetch('http://localhost:5001/api/bookings/list');
      if (res.ok) return res.json();
    }
    return getStoredBookings();
  },

  // Travel Stats
  async getTravelStats(): Promise<any> {
    const isLive = await this.checkHealth();
    if (isLive) {
      const res = await fetch('http://localhost:5001/api/bookings/stats');
      if (res.ok) return res.json();
    }

    // In-browser fallback stats calculation
    const bookings = getStoredBookings();
    let totalSpent = 0;
    let flightTrips = 0;
    let hotelNights = 0;
    let busTrainTrips = 0;

    bookings.forEach(b => {
      totalSpent += b.totalPrice;
      if (b.type === 'flight') flightTrips++;
      if (b.type === 'hotel') hotelNights += b.itemDetails.nights || 2;
      if (b.type === 'bus' || b.type === 'train') busTrainTrips++;
    });

    const milesTraveled = flightTrips * 3420 + busTrainTrips * 210;

    const monthlyExpenses = [
      { month: 'Jan', amount: 320 },
      { month: 'Feb', amount: 450 },
      { month: 'Mar', amount: 150 },
      { month: 'Apr', amount: 980 },
      { month: 'May', amount: totalSpent }
    ];

    return {
      totalSpent,
      flightTrips,
      hotelNights,
      busTrainTrips,
      milesTraveled,
      monthlyExpenses
    };
  }
};
