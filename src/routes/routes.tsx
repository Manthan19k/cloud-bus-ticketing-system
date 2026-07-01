import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { POPULAR_ROUTES } from "@/data/mockData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Clock, IndianRupee, Bus } from "lucide-react";

export const Route = createFileRoute("/routes")({
  head: () => ({ meta: [{ title: "Routes — BusEase" }, { name: "description", content: "Explore 500+ intercity bus routes with fares, distance and duration." }] }),
  component: RoutesPage,
});

function RoutesPage() {
  const [q, setQ] = useState("");
  const list = POPULAR_ROUTES.filter(r => !q || `${r.from} ${r.to}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl sm:text-4xl font-bold">All routes</h1>
        <p className="text-muted-foreground mt-1">Browse popular intercity buses across India.</p>

        <div className="mt-6 relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search a route..." className="pl-9 rounded-full" value={q} onChange={e=>setQ(e.target.value)} />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map(r => (
            <Card key={r.id} className="rounded-3xl hover:shadow-glow transition">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold truncate"><MapPin className="inline h-4 w-4 text-primary mr-1" />{r.from} → {r.to}</p>
                </div>
                <div className="mt-4 grid grid-cols-3 text-center text-sm">
                  <div><p className="text-muted-foreground text-xs">Distance</p><p className="font-semibold">{r.distanceKm} km</p></div>
                  <div><p className="text-muted-foreground text-xs flex items-center justify-center gap-1"><Clock className="h-3 w-3" />Time</p><p className="font-semibold">{r.durationH}h</p></div>
                  <div><p className="text-muted-foreground text-xs flex items-center justify-center gap-1"><IndianRupee className="h-3 w-3" />From</p><p className="font-semibold text-primary">₹{r.startFare}</p></div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button asChild size="sm" variant="outline" className="rounded-full flex-1"><Link to="/results" search={{ from: r.from, to: r.to, date: new Date(Date.now()+86400000).toISOString().slice(0,10), passengers: 1, busType: "Any" }}><Bus className="h-3.5 w-3.5 mr-1" />{r.buses} buses</Link></Button>
                  <Button asChild size="sm" className="rounded-full flex-1 bg-gradient-primary"><Link to="/results" search={{ from: r.from, to: r.to, date: new Date(Date.now()+86400000).toISOString().slice(0,10), passengers: 1, busType: "Any" }}>View schedule</Link></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
