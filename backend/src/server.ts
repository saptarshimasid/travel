import express from 'express';
import cors from 'cors';
import { 
  LOCATIONS, 
  FLIGHTS, 
  HOTELS, 
  BUSES, 
  TRAINS, 
  BOOKINGS, 
  Booking 
} from './data/mockData';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 1. Locations Endpoint (Airports and Cities)
app.get('/api/locations', (req, res) => {
  res.json(LOCATIONS);
});

// 2. Search Flights
app.get('/api/flights/search', (req, res) => {
  const { from, to, priceLimit, stops } = req.query;

  let results = FLIGHTS;

  if (from) {
    results = results.filter(f => f.from.code.toLowerCase() === (from as string).toLowerCase() || f.from.city.toLowerCase() === (from as string).toLowerCase());
  }
  if (to) {
    results = results.filter(f => f.to.code.toLowerCase() === (to as string).toLowerCase() || f.to.city.toLowerCase() === (to as string).toLowerCase());
  }
  if (priceLimit) {
    results = results.filter(f => f.price <= parseInt(priceLimit as string));
  }
  if (stops !== undefined && stops !== '') {
    results = results.filter(f => f.stops === parseInt(stops as string));
  }

  res.json(results);
});

// 3. Search Hotels
app.get('/api/hotels/search', (req, res) => {
  const { city, rating, maxPrice } = req.query;

  let results = HOTELS;

  if (city) {
    results = results.filter(h => h.city.toLowerCase().includes((city as string).toLowerCase()));
  }
  if (rating) {
    results = results.filter(h => h.rating >= parseFloat(rating as string));
  }
  if (maxPrice) {
    results = results.filter(h => h.pricePerNight <= parseInt(maxPrice as string));
  }

  res.json(results);
});

// 4. Search Buses
app.get('/api/buses/search', (req, res) => {
  const { from, to } = req.query;

  let results = BUSES;

  if (from) {
    results = results.filter(b => b.from.toLowerCase() === (from as string).toLowerCase());
  }
  if (to) {
    results = results.filter(b => b.to.toLowerCase() === (to as string).toLowerCase());
  }

  res.json(results);
});

// 5. Search Trains
app.get('/api/trains/search', (req, res) => {
  const { from, to } = req.query;

  let results = TRAINS;

  if (from) {
    results = results.filter(t => t.from.toLowerCase() === (from as string).toLowerCase());
  }
  if (to) {
    results = results.filter(t => t.to.toLowerCase() === (to as string).toLowerCase());
  }

  res.json(results);
});

// 6. Create Booking
app.post('/api/bookings/create', (req, res) => {
  const { type, itemDetails, passengerDetails, totalPrice, travelDate } = req.body;

  if (!type || !itemDetails || !passengerDetails || !totalPrice || !travelDate) {
    return res.status(400).json({ error: "Missing required booking details" });
  }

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

  BOOKINGS.push(newBooking);
  res.status(201).json(newBooking);
});

// 7. Get Bookings List
app.get('/api/bookings/list', (req, res) => {
  res.json(BOOKINGS);
});

// 8. Travel Stats (Dashboard summaries)
app.get('/api/bookings/stats', (req, res) => {
  // Compute flight miles, bus trips, hotel nights, total spent
  let totalSpent = 0;
  let flightTrips = 0;
  let hotelNights = 0;
  let busTrainTrips = 0;

  BOOKINGS.forEach(b => {
    totalSpent += b.totalPrice;
    if (b.type === 'flight') flightTrips++;
    if (b.type === 'hotel') hotelNights += b.itemDetails.nights || 2;
    if (b.type === 'bus' || b.type === 'train') busTrainTrips++;
  });

  const milesTraveled = flightTrips * 3420 + busTrainTrips * 210;

  // Monthly breakdown for charts
  const monthlyExpenses = [
    { month: 'Jan', amount: 320 },
    { month: 'Feb', amount: 450 },
    { month: 'Mar', amount: 150 },
    { month: 'Apr', amount: 980 },
    { month: 'May', amount: totalSpent }
  ];

  res.json({
    totalSpent,
    flightTrips,
    hotelNights,
    busTrainTrips,
    milesTraveled,
    monthlyExpenses
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Travel Booking Express Server running on port ${PORT}`);
});
