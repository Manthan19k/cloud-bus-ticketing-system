import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Bus, Navigation, Phone, User, Gauge } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/track")({
  validateSearch: z.object({ id: z.string().optional() }),
  head: () => ({ meta: [{ title: "Live tracking — BusEase" }] }),
  component: TrackPage,
});

function TrackPage() {
  const { id } = Route.useSearch();
  const { bookings } = useApp();
  const booking = id ? bookings.find(b=>b.id===id) : bookings[0];
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const t = setInterval(() => setProgress(p => Math.min(100, p + 1)), 1500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-8">
      <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-[1fr_360px] gap-6">
        <Card className="rounded-3xl overflow-hidden">
          <div className="relative h-[420px] bg-gradient-to-br from-emerald-50 to-sky-100 dark:from-emerald-900/20 dark:to-sky-900/20">
            <div className="absolute inset-0 opacity-40" style={{backgroundImage: "linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)", backgroundSize:"40px 40px"}} />
            <svg viewBox="0 0 400 200" className="absolute inset-0 w-full h-full">
              <path d="M 20 160 Q 100 40 200 100 T 380 60" stroke="#2563EB" strokeWidth="4" fill="none" strokeDasharray="6 6" />
              <circle cx="20" cy="160" r="8" fill="#10B981" />
              <circle cx="380" cy="60" r="8" fill="#EF4444" />
            </svg>
            <motion.div
              className="absolute"
              initial={{ left: "5%", top: "80%" }}
              animate={{ left: `${5 + progress*0.85}%`, top: `${80 - progress*0.55}%` }}
              transition={{ duration: 1.5, ease:"linear" }}
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow -translate-x-1/2 -translate-y-1/2">
                <Bus className="h-5 w-5" />
              </div>
            </motion.div>
            <div className="absolute bottom-4 left-4 right-4 glass rounded-2xl p-4 flex flex-wrap items-center gap-4">
              <div><p className="text-xs text-muted-foreground">Current</p><p className="font-semibold">Lonavla • NH48</p></div>
              <div><p className="text-xs text-muted-foreground">ETA</p><p className="font-semibold">2h 15m</p></div>
              <div><p className="text-xs text-muted-foreground">Speed</p><p className="font-semibold flex items-center gap-1"><Gauge className="h-3.5 w-3.5" /> 68 km/h</p></div>
              <div className="ml-auto text-xs font-medium text-accent">On time ✓</div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="rounded-3xl">
            <CardContent className="p-5">
              <p className="text-xs text-muted-foreground">Trip</p>
              <p className="text-lg font-bold">{booking ? `${booking.from} → ${booking.to}` : "Mumbai → Pune"}</p>
              <p className="text-sm text-muted-foreground">{booking?.bus.name ?? "VRL Travels 1017"}</p>
              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1"><span>Journey progress</span><span className="font-semibold">{progress}%</span></div>
                <Progress value={progress} className="h-2" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <Info k="Bus No" v="MH-12-BE-8842" />
                <Info k="PNR" v={booking?.pnr ?? "BE-DEMO"} />
                <Info k="Seats" v={booking?.seats.join(", ") ?? "12A"} />
                <Info k="Status" v="In Transit" />
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-3xl">
            <CardContent className="p-5">
              <p className="font-semibold flex items-center gap-2"><User className="h-4 w-4" /> Driver details</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-primary text-primary-foreground font-semibold">RK</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">Ravi Kumar</p>
                  <p className="text-xs text-muted-foreground">12+ years experience</p>
                </div>
                <a href="tel:+919876543210" className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white"><Phone className="h-4 w-4" /></a>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-3xl">
            <CardContent className="p-5">
              <p className="font-semibold flex items-center gap-2"><Navigation className="h-4 w-4" /> Route stops</p>
              <div className="mt-3 space-y-2 text-sm">
                {["Mumbai Dadar","Vashi","Panvel","Lonavla","Pune"].map((s,i) => (
                  <div key={s} className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${i<3 ? "bg-accent" : i===3 ? "bg-primary" : "bg-muted-foreground/30"}`} />
                    <span className={i<3 ? "line-through text-muted-foreground" : i===3 ? "font-semibold" : ""}>{s}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Info({ k, v }: any) { return <div><p className="text-xs text-muted-foreground">{k}</p><p className="font-semibold">{v}</p></div>; }
