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
  duration: string; // e.g., "7h 45m"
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
  busType: string; // e.g., "A/C Sleeper (2+1)", "Luxury Seater"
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
  runsOn: string[]; // ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  classes: {
    code: string; // "1A", "2A", "3A", "SL"
    name: string;
    price: number;
    available: string; // "Available 0042", "RAC 002", etc.
  }[];
}

export interface Booking {
  id: string;
  type: 'flight' | 'hotel' | 'bus' | 'train';
  itemDetails: any; // Contains specific flight/hotel/bus/train copy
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

// 1. Static Locations Database (with Coordinates for 3D Globe)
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

// 2. Mock Flights Generation
export const FLIGHTS: Flight[] = [];
const airlines = ["AeroGlide", "SkyLux", "Nova Wings", "Solas Airways", "Vesper Air"];
const airlineLogos = ["✈️", "🚀", "🪐", "⭐", "⚡"];
const amenitiesList = ["In-flight Wi-Fi", "USB Power Outlets", "Premium Meals", "Extra Legroom", "Noise-cancelling Headphones", "In-flight Entertainment"];

let flightIdCounter = 100;
LOCATIONS.forEach(fromLoc => {
  LOCATIONS.forEach(toLoc => {
    if (fromLoc.code !== toLoc.code) {
      // Create 2-3 flights between every city pair
      for (let i = 0; i < 2; i++) {
        const id = `FL-${flightIdCounter++}`;
        const airlineIdx = Math.floor(Math.random() * airlines.length);
        const flightNumber = `${airlines[airlineIdx].substring(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
        
        // Calculate dynamic distance/duration roughly based on lat/lng differences
        const latDiff = Math.abs(fromLoc.lat - toLoc.lat);
        const lngDiff = Math.abs(fromLoc.lng - toLoc.lng);
        const distanceDegrees = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);
        const flightHours = Math.max(1, Math.round(distanceDegrees * 0.7));
        const flightMins = Math.floor(Math.random() * 60);
        const duration = `${flightHours}h ${flightMins}m`;

        const basePrice = Math.round(150 + distanceDegrees * 35 + Math.random() * 50);

        const departureHour = 6 + Math.floor(Math.random() * 16); // between 6 AM and 10 PM
        const departureMinute = Math.random() > 0.5 ? "30" : "00";
        const departureTime = `${departureHour}:${departureMinute}`;
        
        const arrivalHour = (departureHour + flightHours) % 24;
        const arrivalMinute = (parseInt(departureMinute) + flightMins) % 60;
        const arrivalTime = `${arrivalHour.toString().padStart(2, '0')}:${arrivalMinute.toString().padStart(2, '0')}`;

        FLIGHTS.push({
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
          amenities: amenitiesList.filter(() => Math.random() > 0.4)
        });
      }
    }
  });
});

// 3. Mock Hotels Generation
export const HOTELS: Hotel[] = [];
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
  // Create 3 luxury properties per city
  for (let i = 0; i < 3; i++) {
    const id = `HT-${hotelIdCounter++}`;
    const hotelName = `${hotelAdjectives[Math.floor(Math.random() * hotelAdjectives.length)]} ${hotelNouns[Math.floor(Math.random() * hotelNouns.length)]}`;
    const basePrice = Math.round(120 + Math.random() * 280);
    const rating = parseFloat((4.2 + Math.random() * 0.8).toFixed(1));
    const reviewsCount = Math.floor(80 + Math.random() * 1500);

    HOTELS.push({
      id,
      name: hotelName,
      city: loc.city,
      country: loc.country,
      rating,
      reviewsCount,
      pricePerNight: basePrice,
      images: [
        `/api/images/hotel-${(i % 3) + 1}.jpg`
      ],
      amenities: hotelAmenities.filter(() => Math.random() > 0.3),
      description: `Experience supreme comfort at the ${hotelName}. Nestled in the heart of ${loc.city}, this architectural masterpiece offers unmatched views, stellar dining, and modern hospitality.`,
      lat: loc.lat + (Math.random() - 0.5) * 0.05,
      lng: loc.lng + (Math.random() - 0.5) * 0.05,
      rooms: roomTypes.map(rt => ({
        type: rt.type,
        price: Math.round(basePrice * rt.scale),
        features: rt.features,
        available: Math.floor(Math.random() * 5) + 1
      }))
    });
  }
});

// 4. Mock Buses Generation
export const BUSES: Bus[] = [];
const busOperators = ["Zephyr Liner", "Apex Voyage", "Cosmo Express", "OmniTransit", "Stellar Cruiser"];
const busTypes = ["Ultra Luxury A/C Sleeper (2+1)", "Executive Multi-Axle Scania Semi-Sleeper", "Royal Volvo Seater Club Class"];
const busAmenities = ["Personal LCD Screen", "USB Fast Charging", "Premium Blanket & Pillow", "Complimentary Snacks & Water", "GPS Real-time Tracking", "WIFI Access"];

let busIdCounter = 400;
const busCities = ["London", "Paris", "Berlin", "Brussels", "Amsterdam", "Madrid", "Barcelona", "Rome", "Milan"];
busCities.forEach(fromCity => {
  busCities.forEach(toCity => {
    if (fromCity !== toCity) {
      // Create a daily direct routes
      for (let i = 0; i < 2; i++) {
        const id = `BS-${busIdCounter++}`;
        const operatorIdx = Math.floor(Math.random() * busOperators.length);
        const busType = busTypes[Math.floor(Math.random() * busTypes.length)];
        const basePrice = Math.round(25 + Math.random() * 45);
        
        const depHour = 8 + i * 10; // 8 AM or 6 PM
        const departureTime = `${depHour.toString().padStart(2, '0')}:00`;
        const durHours = 4 + Math.floor(Math.random() * 5);
        const arrivalTime = `${((depHour + durHours) % 24).toString().padStart(2, '0')}:30`;

        BUSES.push({
          id,
          operator: busOperators[operatorIdx],
          busType,
          from: fromCity,
          to: toCity,
          departureTime,
          arrivalTime,
          duration: `${durHours}h 30m`,
          price: basePrice,
          rating: parseFloat((3.9 + Math.random() * 1.0).toFixed(1)),
          seatsAvailable: Math.floor(Math.random() * 24) + 6,
          amenities: busAmenities.filter(() => Math.random() > 0.4)
        });
      }
    }
  });
});

// 5. Mock Trains Generation
export const TRAINS: Train[] = [];
const trainNames = ["HyperGlide Express", "Aether Bullet", "Orient Horizon", "Star Voyager Train", "Zephyr Rail"];
const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

let trainIdCounter = 600;
const trainCities = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"];
trainCities.forEach(fromCity => {
  trainCities.forEach(toCity => {
    if (fromCity !== toCity) {
      for (let i = 0; i < 2; i++) {
        const id = `TR-${trainIdCounter++}`;
        const nameIdx = Math.floor(Math.random() * trainNames.length);
        const trainNumber = `${Math.floor(12000 + Math.random() * 8000)}`;
        
        const basePrice = Math.round(15 + Math.random() * 30);
        
        const depHour = 5 + i * 11; // 5 AM or 4 PM
        const departureTime = `${depHour.toString().padStart(2, '0')}:${Math.random() > 0.5 ? "15" : "45"}`;
        const durHours = 6 + Math.floor(Math.random() * 12);
        const arrivalTime = `${((depHour + durHours) % 24).toString().padStart(2, '0')}:30`;

        TRAINS.push({
          id,
          name: trainNames[nameIdx],
          number: trainNumber,
          from: fromCity,
          to: toCity,
          departureTime,
          arrivalTime,
          duration: `${durHours}h 45m`,
          runsOn: daysOfWeek.filter(() => Math.random() > 0.2),
          classes: [
            { code: "1A", name: "AC First Class", price: Math.round(basePrice * 4.2), available: `Available - ${Math.floor(Math.random() * 8) + 1}` },
            { code: "2A", name: "AC 2 Tier", price: Math.round(basePrice * 2.6), available: `Available - ${Math.floor(Math.random() * 15) + 3}` },
            { code: "3A", name: "AC 3 Tier", price: Math.round(basePrice * 1.8), available: Math.random() > 0.3 ? `Available - ${Math.floor(Math.random() * 40) + 10}` : `RAC ${Math.floor(Math.random() * 6) + 1}` },
            { code: "SL", name: "Sleeper Class", price: basePrice, available: Math.random() > 0.4 ? `Available - ${Math.floor(Math.random() * 80) + 20}` : `WL ${Math.floor(Math.random() * 12) + 1}` }
          ]
        });
      }
    }
  });
});

// 6. In-Memory Bookings Storage
export const BOOKINGS: Booking[] = [
  {
    id: "BK-9801",
    type: "flight",
    itemDetails: {
      airline: "AeroGlide",
      airlineLogo: "✈️",
      flightNumber: "AE-242",
      from: LOCATIONS[0], // London
      to: LOCATIONS[1],   // New York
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
