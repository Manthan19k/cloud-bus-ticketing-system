import { createFileRoute } from "@tanstack/react-router";
import { SearchPanel } from "@/components/SearchPanel";
import { POPULAR_ROUTES } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";

export const Route = createFileRoute("/book")({
  head: () => ({ meta: [{ title: "Book a bus ticket — BusEase" }, { name: "description", content: "Search buses across 100+ Indian cities with live seat availability and instant booking." }] }),
  component: BookPage,
});

function BookPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl sm:text-4xl font-bold">Find your <span className="gradient-text">next bus</span></h1>
        <p className="mt-2 text-muted-foreground">100+ cities. 500+ routes. Real-time availability.</p>
        <div className="mt-8"><SearchPanel /></div>

        <div className="mt-14">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">Popular right now</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {POPULAR_ROUTES.map(r => (
              <Card key={r.id} className="rounded-3xl hover:shadow-glow transition">
                <CardContent className="p-5">
                  <p className="font-bold truncate">{r.from} → {r.to}</p>
                  <p className="text-xs text-muted-foreground mt-1">{r.distanceKm} km • {r.durationH}h • {r.buses} buses</p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-primary font-bold">from ₹{r.startFare}</p>
                    <Button size="sm" asChild variant="outline" className="rounded-full">
                      <Link to="/results" search={{ from: r.from, to: r.to, date: new Date(Date.now()+86400000).toISOString().slice(0,10), passengers: 1, busType: "Any" }}>Search</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
