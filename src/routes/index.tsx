import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Ticket, ShieldCheck, MapPin, QrCode, Download, RefreshCw, Wallet, Heart,
  BadgePercent, MailCheck, Headphones, Armchair, Star, ArrowRight, PlayCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchPanel } from "@/components/SearchPanel";
import { Counter } from "@/components/Counter";
import { POPULAR_ROUTES, TESTIMONIALS, OFFERS } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BusEase — Cloud Bus Ticketing & Payments" },
      { name: "description", content: "Book bus tickets in seconds. Secure payments, live seat selection, real-time tracking and instant e-tickets — all in one cloud platform." },
      { property: "og:title", content: "BusEase — Cloud Bus Ticketing & Payments" },
      { property: "og:description", content: "The modern way to book buses. Live seats, UPI/card payments, QR e-tickets and live tracking." },
    ],
  }),
  component: Home,
});

const FEATURES = [
  { icon: Ticket, title: "Online Booking", desc: "Book tickets in under a minute." },
  { icon: ShieldCheck, title: "Secure Payment", desc: "PCI-DSS compliant, 256-bit encrypted." },
  { icon: Armchair, title: "Live Seat Selection", desc: "Real-time availability, no surprises." },
  { icon: MapPin, title: "Live Bus Tracking", desc: "Know exactly where your bus is." },
  { icon: QrCode, title: "QR E-Tickets", desc: "Scan and board — paperless." },
  { icon: Download, title: "Download Ticket", desc: "PDF & email delivery in seconds." },
  { icon: RefreshCw, title: "Easy Cancellation", desc: "Cancel in one tap, refund instantly." },
  { icon: Wallet, title: "Instant Refunds", desc: "Money back to your source in minutes." },
  { icon: Headphones, title: "24×7 Support", desc: "Real humans, always available." },
  { icon: Heart, title: "Favorite Routes", desc: "Save routes for one-tap rebooking." },
  { icon: BadgePercent, title: "Offers & Coupons", desc: "Save more on every journey." },
  { icon: MailCheck, title: "Email Notifications", desc: "Reminders, tickets, receipts." },
];

const STATS = [
  { v: 1000, s: "+", label: "Daily Bookings" },
  { v: 500, s: "+", label: "Routes" },
  { v: 100, s: "+", label: "Cities" },
  { v: 99, s: ".9%", label: "Payment Success" },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-6 pb-24">
        <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-[0.06]" />
        <div className="absolute -top-20 -left-20 -z-10 h-96 w-96 rounded-full bg-primary/25 blur-3xl animate-blob" />
        <div className="absolute -bottom-32 -right-20 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl animate-blob" style={{animationDelay:"3s"}} />

        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 items-center gap-12 pt-10">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge className="rounded-full bg-primary/10 text-primary border-0 hover:bg-primary/15 mb-4">
                ✨ Cloud-native bus platform
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
                Cloud powered{" "}
                <span className="gradient-text">bus ticketing</span>{" "}
                & payments
              </h1>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl">
                Book bus tickets within seconds with secure online payments, real-time seat availability, and instant confirmation.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-gradient-primary shadow-glow hover:scale-[1.03] transition">
                  <Link to="/book">Book Now <ArrowRight className="h-4 w-4 ml-1" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <Link to="/routes">Explore Routes</Link>
                </Button>
                <Button size="lg" variant="ghost" className="rounded-full">
                  <PlayCircle className="h-5 w-5 mr-1" /> Watch Demo
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm">
                <div className="flex -space-x-2">
                  {["AS","RV","PN","MI"].map((a,i)=>(
                    <div key={a} className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground text-xs font-semibold ring-2 ring-background">{a}</div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({length:5}).map((_,i)=><Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
                    <span className="font-semibold ml-1">4.9</span>
                  </div>
                  <p className="text-muted-foreground text-xs">Trusted by 250k+ travellers</p>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
              <div className="relative aspect-square max-w-lg mx-auto animate-float">
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-primary blur-3xl opacity-30" />
                <svg viewBox="0 0 400 400" className="relative w-full h-full drop-shadow-2xl">
                  <defs>
                    <linearGradient id="bg1" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0" stopColor="#2563EB"/>
                      <stop offset="1" stopColor="#10B981"/>
                    </linearGradient>
                  </defs>
                  <circle cx="200" cy="200" r="180" fill="url(#bg1)" opacity="0.12" />
                  <g transform="translate(50,120)">
                    <rect x="0" y="20" width="300" height="120" rx="24" fill="url(#bg1)"/>
                    <rect x="20" y="40" width="60" height="40" rx="8" fill="#fff" opacity="0.9"/>
                    <rect x="90" y="40" width="60" height="40" rx="8" fill="#fff" opacity="0.9"/>
                    <rect x="160" y="40" width="60" height="40" rx="8" fill="#fff" opacity="0.9"/>
                    <rect x="230" y="40" width="50" height="40" rx="8" fill="#fff" opacity="0.9"/>
                    <rect x="20" y="90" width="260" height="30" rx="6" fill="#0F172A" opacity="0.35"/>
                    <circle cx="70" cy="150" r="22" fill="#0F172A"/>
                    <circle cx="70" cy="150" r="10" fill="#94A3B8"/>
                    <circle cx="230" cy="150" r="22" fill="#0F172A"/>
                    <circle cx="230" cy="150" r="10" fill="#94A3B8"/>
                    <path d="M-10 175 L310 175" stroke="#94A3B8" strokeWidth="3" strokeDasharray="10 8"/>
                  </g>
                </svg>
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute top-8 -left-4 glass rounded-2xl px-4 py-3 shadow-glow">
                  <p className="text-xs text-muted-foreground">Live tracking</p>
                  <p className="text-sm font-bold text-accent">On time • 92%</p>
                </motion.div>
                <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 3.5 }}
                  className="absolute bottom-10 -right-4 glass rounded-2xl px-4 py-3 shadow-glow">
                  <p className="text-xs text-muted-foreground">Booked</p>
                  <p className="text-sm font-bold text-primary">Seat 12A ✓</p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Search panel */}
          <div className="mt-12">
            <SearchPanel />
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map(s => (
              <motion.div key={s.label} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}}
                className="rounded-3xl bg-card border shadow-card p-6 text-center">
                <p className="text-3xl sm:text-4xl font-bold gradient-text">
                  <Counter value={s.v} suffix={s.s} />
                </p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <div className="h-10 w-6 rounded-full border-2 border-muted-foreground/40 flex justify-center pt-2">
            <motion.div animate={{ y: [0,10,0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="h-2 w-1 rounded-full bg-primary" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <Badge className="rounded-full bg-accent/10 text-accent border-0 mb-3">Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">Everything you need for smarter travel</h2>
            <p className="mt-3 text-muted-foreground">A modern platform built for real travellers and operators.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="group rounded-3xl bg-card border p-6 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow mb-4 group-hover:scale-110 transition">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR ROUTES */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <Badge className="rounded-full bg-primary/10 text-primary border-0 mb-2">Popular</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold">Trending routes this week</h2>
            </div>
            <Button asChild variant="outline" className="rounded-full"><Link to="/routes">View all routes <ArrowRight className="h-4 w-4 ml-1" /></Link></Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {POPULAR_ROUTES.slice(0,8).map(r => (
              <Card key={r.id} className="rounded-3xl hover:shadow-glow hover:-translate-y-1 transition-all">
                <CardContent className="p-5">
                  <p className="text-xs text-muted-foreground">{r.buses} buses today</p>
                  <p className="mt-1 text-lg font-bold truncate">{r.from} → {r.to}</p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{r.distanceKm} km • {r.durationH}h</span>
                    <span className="font-bold text-primary">₹{r.startFare}</span>
                  </div>
                  <Button asChild size="sm" className="mt-4 w-full rounded-full bg-gradient-primary">
                    <Link to="/results" search={{ from: r.from, to: r.to, date: new Date(Date.now()+86400000).toISOString().slice(0,10), passengers: 1, busType: "Any" }}>Book Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERS TEASER */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
            <div>
              <Badge className="rounded-full bg-accent/10 text-accent border-0 mb-2">Offers</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold">Save more, travel more</h2>
            </div>
            <Button asChild variant="outline" className="rounded-full"><Link to="/offers">All offers <ArrowRight className="h-4 w-4 ml-1" /></Link></Button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {OFFERS.slice(0,3).map(o => (
              <div key={o.id} className={`rounded-3xl p-6 text-white bg-gradient-to-br ${o.color} shadow-card hover:shadow-glow hover:-translate-y-1 transition-all`}>
                <p className="text-xs opacity-90">{o.category}</p>
                <p className="mt-1 text-2xl font-bold">{o.discount}</p>
                <p className="mt-1 opacity-95">{o.title}</p>
                <p className="mt-2 text-sm opacity-90">{o.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <code className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold">{o.code}</code>
                  <span className="text-xs opacity-90">Expires {o.expiry}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <Badge className="rounded-full bg-primary/10 text-primary border-0 mb-3">Loved by travellers</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">What our customers say</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {TESTIMONIALS.map(t => (
              <Card key={t.name} className="rounded-3xl">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-3">
                    {Array.from({length:t.rating}).map((_,i)=><Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-sm leading-relaxed">"{t.text}"</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-primary-foreground font-semibold text-sm">{t.avatar}</div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{t.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-primary p-10 sm:p-16 text-primary-foreground text-center shadow-glow">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <h2 className="text-3xl sm:text-4xl font-bold">Ready to hit the road?</h2>
            <p className="mt-3 opacity-95 max-w-xl mx-auto">Join 250,000+ travellers who trust BusEase for smoother journeys.</p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <Button asChild size="lg" variant="secondary" className="rounded-full"><Link to="/book">Book a ticket</Link></Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white"><Link to="/register">Create free account</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
