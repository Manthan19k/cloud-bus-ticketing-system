export const CITIES = [
  "Mumbai","Pune","Delhi","Bangalore","Hyderabad","Chennai","Kolkata","Ahmedabad",
  "Jaipur","Surat","Lucknow","Kanpur","Nagpur","Indore","Bhopal","Patna",
  "Goa","Kochi","Coimbatore","Visakhapatnam","Chandigarh","Mysore","Udaipur","Shimla",
];

export interface Bus {
  id: string;
  name: string;
  operator: string;
  type: "AC Sleeper" | "Non-AC Sleeper" | "AC Seater" | "Luxury" | "Volvo";
  departure: string;
  arrival: string;
  duration: string;
  seatsAvailable: number;
  totalSeats: number;
  price: number;
  rating: number;
  reviews: number;
  amenities: string[];
  boardingPoints: string[];
  droppingPoints: string[];
}

const AMENITIES_POOL = ["WiFi", "Charging Point", "Blanket", "Water Bottle", "Emergency Exit", "Live Tracking", "Reading Light", "Snacks"];

function mkBus(i: number, from: string, to: string): Bus {
  const types: Bus["type"][] = ["AC Sleeper","Non-AC Sleeper","AC Seater","Luxury","Volvo"];
  const operators = ["VRL Travels","Orange Tours","SRS Travels","Neeta Travels","Kaveri Bus","IntrCity SmartBus","Zingbus","GreenLine"];
  const deps = ["06:30","09:15","12:00","15:45","18:20","21:10","22:40","23:55"];
  const dep = deps[i % deps.length];
  const durHrs = 6 + (i % 8);
  const arrHrs = (parseInt(dep.split(":")[0]) + durHrs) % 24;
  return {
    id: `BUS-${from.slice(0,3).toUpperCase()}-${to.slice(0,3).toUpperCase()}-${i+1}`,
    name: `${operators[i % operators.length]} ${1000 + i * 17}`,
    operator: operators[i % operators.length],
    type: types[i % types.length],
    departure: dep,
    arrival: `${String(arrHrs).padStart(2,"0")}:${dep.split(":")[1]}`,
    duration: `${durHrs}h ${(i*7)%60}m`,
    seatsAvailable: 8 + ((i * 3) % 25),
    totalSeats: 40,
    price: 499 + i * 137,
    rating: +(3.8 + ((i * 0.13) % 1.2)).toFixed(1),
    reviews: 120 + i * 47,
    amenities: AMENITIES_POOL.filter((_, k) => (i + k) % 3 !== 0),
    boardingPoints: [`${from} Central Station`, `${from} Airport Terminal`, `${from} Bus Stand`],
    droppingPoints: [`${to} Main Terminal`, `${to} Railway Station`, `${to} City Center`],
  };
}

export const generateBuses = (from: string, to: string): Bus[] =>
  Array.from({ length: 10 }, (_, i) => mkBus(i, from, to));

export interface RouteInfo {
  id: string; from: string; to: string; distanceKm: number; durationH: number; startFare: number; buses: number;
}

export const POPULAR_ROUTES: RouteInfo[] = [
  { id: "R1", from: "Mumbai", to: "Pune", distanceKm: 148, durationH: 3.5, startFare: 349, buses: 42 },
  { id: "R2", from: "Delhi", to: "Jaipur", distanceKm: 280, durationH: 5.5, startFare: 549, buses: 38 },
  { id: "R3", from: "Bangalore", to: "Chennai", distanceKm: 346, durationH: 6.5, startFare: 649, buses: 51 },
  { id: "R4", from: "Hyderabad", to: "Bangalore", distanceKm: 574, durationH: 10, startFare: 899, buses: 33 },
  { id: "R5", from: "Mumbai", to: "Goa", distanceKm: 590, durationH: 11, startFare: 1099, buses: 27 },
  { id: "R6", from: "Ahmedabad", to: "Mumbai", distanceKm: 525, durationH: 9, startFare: 799, buses: 29 },
  { id: "R7", from: "Chennai", to: "Coimbatore", distanceKm: 500, durationH: 8.5, startFare: 749, buses: 22 },
  { id: "R8", from: "Delhi", to: "Chandigarh", distanceKm: 250, durationH: 5, startFare: 499, buses: 34 },
];

export interface Offer {
  id: string; title: string; code: string; description: string; discount: string; category: string; expiry: string; color: string;
}

export const OFFERS: Offer[] = [
  { id:"O1", title:"First Booking", code:"WELCOME200", description:"Flat ₹200 off on your first booking", discount:"₹200 OFF", category:"New User", expiry:"31 Dec 2026", color:"from-blue-500 to-cyan-500" },
  { id:"O2", title:"Festival Special", code:"FESTIVE25", description:"Up to 25% off on festival routes", discount:"25% OFF", category:"Festival", expiry:"15 Jan 2027", color:"from-amber-500 to-rose-500" },
  { id:"O3", title:"Student Discount", code:"STUDENT15", description:"Flat 15% off with student ID", discount:"15% OFF", category:"Student", expiry:"Ongoing", color:"from-emerald-500 to-teal-500" },
  { id:"O4", title:"Weekend Getaway", code:"WEEKEND100", description:"₹100 off on weekend trips", discount:"₹100 OFF", category:"Weekend", expiry:"Every Sun", color:"from-fuchsia-500 to-purple-500" },
  { id:"O5", title:"Referral Bonus", code:"REFER50", description:"₹50 wallet cash per referral", discount:"₹50 Bonus", category:"Referral", expiry:"Ongoing", color:"from-indigo-500 to-blue-500" },
  { id:"O6", title:"Senior Citizen", code:"SENIOR10", description:"10% off for 60+ travellers", discount:"10% OFF", category:"Senior", expiry:"Ongoing", color:"from-slate-500 to-slate-700" },
];

export interface Testimonial { name: string; role: string; text: string; rating: number; avatar: string; }
export const TESTIMONIALS: Testimonial[] = [
  { name:"Ananya Sharma", role:"Frequent Traveller", text:"BusEase made booking so smooth. Seat selection is intuitive and I got instant confirmation.", rating:5, avatar:"AS" },
  { name:"Rohit Verma", role:"Business Owner", text:"Live tracking is a game changer. I always know when my bus arrives.", rating:5, avatar:"RV" },
  { name:"Priya Nair", role:"Student", text:"Loved the student discount and clean UI. My go-to app for weekend trips.", rating:4, avatar:"PN" },
  { name:"Mohammed Iqbal", role:"Software Engineer", text:"UPI payments and instant refunds — this is how bus booking should be.", rating:5, avatar:"MI" },
];

export interface FAQ { q: string; a: string; }
export const FAQS: FAQ[] = [
  { q:"How do I book a bus ticket?", a:"Enter source, destination and travel date, pick a bus, choose seats and pay securely." },
  { q:"Can I cancel my booking?", a:"Yes, you can cancel from My Bookings until 2 hours before departure. Refunds are instant." },
  { q:"Is online payment safe?", a:"All payments are processed over PCI-DSS compliant gateways with 256-bit encryption." },
  { q:"Do I get a physical ticket?", a:"No — your e-ticket with QR code works. You can also download the PDF." },
  { q:"What if my bus is delayed?", a:"Live tracking updates ETA in real time and you'll receive SMS + email notifications." },
  { q:"How do refunds work?", a:"Cancellations get instant refunds to the original payment method within 5–7 business days." },
];
