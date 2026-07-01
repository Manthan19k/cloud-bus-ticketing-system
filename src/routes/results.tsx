import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { useMemo, useState } from "react";
import { generateBuses, type Bus } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, Wifi, BatteryCharging, Snowflake, MapPin, Heart, ArrowRight, SlidersHorizontal } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { motion } from "framer-motion";

const searchSchema = z.object({
  from: z.string().default("Mumbai"),
  to: z.string().default("Pune"),
  date: z.string().default(new Date().toISOString().slice(0,10)),
  passengers: z.coerce.number().default(1),
  busType: z.string().default("Any"),
});

export const Route = createFileRoute("/results")({
  validateSearch: searchSchema,
  head: () => ({ meta: [{ title: "Available buses — BusEase" }] }),
  component: Results,
});

function Results() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, setCurrent } = useApp();
  const buses = useMemo(() => generateBuses(search.from, search.to), [search.from, search.to]);

  const [priceMax, setPriceMax] = useState(3000);
  const [types, setTypes] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("price-asc");

  const filtered = buses
    .filter(b => b.price <= priceMax)
    .filter(b => types.length === 0 || types.some(t => b.type.includes(t)))
    .filter(b => b.rating >= minRating)
    .filter(b => search.busType === "Any" || b.type.toLowerCase().includes(search.busType.toLowerCase()))
    .sort((a,b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "departure") return a.departure.localeCompare(b.departure);
      return 0;
    });

  const chooseBus = (bus: Bus) => {
    setCurrent({ bus, query: search, seats: [], passengers: [] });
    navigate({ to: "/seats/$busId", params: { busId: bus.id } });
  };

  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl bg-card border shadow-card p-5 flex flex-wrap items-center gap-4 justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Route</p>
            <p className="text-lg font-bold">{search.from} <ArrowRight className="inline h-4 w-4 mx-1" /> {search.to}</p>
          </div>
          <div><p className="text-xs text-muted-foreground">Date</p><p className="font-semibold">{search.date}</p></div>
          <div><p className="text-xs text-muted-foreground">Passengers</p><p className="font-semibold">{search.passengers}</p></div>
          <div><p className="text-xs text-muted-foreground">Bus Type</p><p className="font-semibold">{search.busType}</p></div>
          <Button asChild variant="outline" className="rounded-full"><Link to="/book">Modify</Link></Button>
        </div>

        <div className="mt-6 grid lg:grid-cols-[280px_1fr] gap-6">
          <aside className="rounded-3xl bg-card border shadow-card p-5 h-fit lg:sticky lg:top-24">
            <div className="flex items-center gap-2 mb-4"><SlidersHorizontal className="h-4 w-4" /><p className="font-semibold">Filters</p></div>

            <div className="mb-6">
              <p className="text-sm font-medium mb-2">Max price: <span className="text-primary">₹{priceMax}</span></p>
              <Slider value={[priceMax]} min={300} max={3000} step={50} onValueChange={([v])=>setPriceMax(v)} />
            </div>

            <div className="mb-6">
              <p className="text-sm font-medium mb-2">Bus type</p>
              <div className="space-y-2">
                {["AC","Non-AC","Sleeper","Seater","Luxury","Volvo"].map(t => (
                  <label key={t} className="flex items-center gap-2 text-sm">
                    <Checkbox checked={types.includes(t)} onCheckedChange={(v)=>setTypes(prev => v ? [...prev, t] : prev.filter(x=>x!==t))} />
                    {t}
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-2">
              <p className="text-sm font-medium mb-2">Minimum rating</p>
              <div className="flex gap-1">
                {[0,3,4,4.5].map(r => (
                  <button key={r} onClick={()=>setMinRating(r)} className={`px-3 py-1.5 rounded-full text-xs border ${minRating===r ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"}`}>
                    {r===0?"Any":`${r}+`}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">{filtered.length} buses available</p>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-56 rounded-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="price-asc">Lowest price</SelectItem>
                  <SelectItem value="price-desc">Highest price</SelectItem>
                  <SelectItem value="rating">Highest rating</SelectItem>
                  <SelectItem value="departure">Earliest departure</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed p-14 text-center">
                <p className="text-lg font-semibold">No buses match your filters</p>
                <p className="text-sm text-muted-foreground mt-1">Try loosening a filter.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((bus, i) => (
                  <motion.div key={bus.id} initial={{opacity:0, y:16}} animate={{opacity:1, y:0}} transition={{delay: i*0.03}}>
                    <Card className="rounded-3xl hover:shadow-glow hover:-translate-y-0.5 transition-all overflow-hidden">
                      <CardContent className="p-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-bold truncate">{bus.name}</p>
                              <p className="text-xs text-muted-foreground">{bus.operator} • {bus.type}</p>
                            </div>
                            <button onClick={()=>toggleFavorite(bus.id)} aria-label="favorite">
                              <Heart className={`h-5 w-5 ${favorites.includes(bus.id) ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
                            </button>
                          </div>

                          <div className="mt-4 grid grid-cols-3 items-center gap-3">
                            <div>
                              <p className="text-xl font-bold">{bus.departure}</p>
                              <p className="text-xs text-muted-foreground truncate">{bus.boardingPoints[0]}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">{bus.duration}</p>
                              <div className="h-px bg-border relative my-1">
                                <div className="absolute left-0 -top-1 h-2 w-2 rounded-full bg-primary" />
                                <div className="absolute right-0 -top-1 h-2 w-2 rounded-full bg-accent" />
                              </div>
                              <p className="text-[10px] text-muted-foreground">non-stop</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold">{bus.arrival}</p>
                              <p className="text-xs text-muted-foreground truncate">{bus.droppingPoints[0]}</p>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <Badge className="rounded-full bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300 border-0">
                              <Star className="h-3 w-3 mr-1 fill-current" /> {bus.rating} ({bus.reviews})
                            </Badge>
                            {bus.amenities.slice(0,4).map(a => (
                              <Badge key={a} variant="secondary" className="rounded-full font-normal">
                                {a === "WiFi" && <Wifi className="h-3 w-3 mr-1" />}
                                {a === "Charging Point" && <BatteryCharging className="h-3 w-3 mr-1" />}
                                {a === "Live Tracking" && <MapPin className="h-3 w-3 mr-1" />}
                                {a}
                              </Badge>
                            ))}
                            <span className="text-xs text-accent font-medium ml-auto">{bus.seatsAvailable} seats left</span>
                          </div>
                        </div>

                        <div className="md:border-l md:pl-5 flex md:flex-col items-end md:items-stretch justify-between gap-3">
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">starting</p>
                            <p className="text-2xl font-bold text-primary">₹{bus.price}</p>
                          </div>
                          <Button onClick={()=>chooseBus(bus)} className="rounded-full bg-gradient-primary shadow-glow">
                            View Seats
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
