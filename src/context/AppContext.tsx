import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Bus } from "@/data/mockData";

export interface Passenger {
  name: string; age: number; gender: "Male" | "Female" | "Other"; seat: string;
}
export interface Booking {
  id: string; pnr: string; bus: Bus; from: string; to: string; date: string;
  seats: string[]; passengers: Passenger[]; total: number;
  status: "Upcoming" | "Completed" | "Cancelled"; boardingPoint: string; droppingPoint: string;
  createdAt: string;
}
export interface User { name: string; email: string; phone?: string; avatar?: string; }
export interface AppNotification { id: string; title: string; message: string; time: string; read: boolean; }

export interface SearchQuery { from: string; to: string; date: string; returnDate?: string; passengers: number; busType: string; }

export interface CurrentBooking {
  bus?: Bus; query?: SearchQuery; seats: string[]; passengers: Passenger[];
  boardingPoint?: string; droppingPoint?: string; coupon?: string; discount: number;
}

interface AppContextValue {
  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  cancelBooking: (id: string) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  notifications: AppNotification[];
  markAllRead: () => void;
  current: CurrentBooking;
  setCurrent: (u: Partial<CurrentBooking>) => void;
  resetCurrent: () => void;
}

const Ctx = createContext<AppContextValue | null>(null);

const defaultNotifs: AppNotification[] = [
  { id:"n1", title:"Welcome to BusEase 👋", message:"Get ₹200 off your first booking with WELCOME200", time:"just now", read:false },
  { id:"n2", title:"Trip reminder", message:"Your Mumbai → Pune trip is tomorrow at 09:15", time:"2h ago", read:false },
  { id:"n3", title:"Refund processed", message:"₹649 refunded to HDFC •••• 4421", time:"Yesterday", read:true },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>(defaultNotifs);
  const [current, setCurrentState] = useState<CurrentBooking>({ seats: [], passengers: [], discount: 0 });

  // hydrate
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const u = localStorage.getItem("busease_user");
      if (u) setUser(JSON.parse(u));
      const t = localStorage.getItem("busease_theme") as "light"|"dark"|null;
      if (t) setTheme(t);
      const b = localStorage.getItem("busease_bookings");
      if (b) setBookings(JSON.parse(b));
      const f = localStorage.getItem("busease_favs");
      if (f) setFavorites(JSON.parse(f));
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("busease_theme", theme);
  }, [theme]);

  useEffect(() => { if (typeof window!=="undefined") localStorage.setItem("busease_bookings", JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { if (typeof window!=="undefined") localStorage.setItem("busease_favs", JSON.stringify(favorites)); }, [favorites]);

  const value = useMemo<AppContextValue>(() => ({
    user,
    login: (email, name) => {
      const u = { name: name || email.split("@")[0], email };
      setUser(u);
      if (typeof window!=="undefined") localStorage.setItem("busease_user", JSON.stringify(u));
    },
    logout: () => { setUser(null); if (typeof window!=="undefined") localStorage.removeItem("busease_user"); },
    theme,
    toggleTheme: () => setTheme(t => t === "light" ? "dark" : "light"),
    bookings,
    addBooking: (b) => setBookings(prev => [b, ...prev]),
    cancelBooking: (id) => setBookings(prev => prev.map(b => b.id === id ? { ...b, status:"Cancelled" } : b)),
    favorites,
    toggleFavorite: (id) => setFavorites(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]),
    notifications,
    markAllRead: () => setNotifications(prev => prev.map(n => ({ ...n, read: true }))),
    current,
    setCurrent: (u) => setCurrentState(prev => ({ ...prev, ...u })),
    resetCurrent: () => setCurrentState({ seats: [], passengers: [], discount: 0 }),
  }), [user, theme, bookings, favorites, notifications, current]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be inside AppProvider");
  return v;
}
