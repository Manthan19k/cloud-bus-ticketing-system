import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, Target, Eye, Users, Bus, ShieldCheck } from "lucide-react";
import { Counter } from "@/components/Counter";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About us — BusEase" }, { name: "description", content: "BusEase is on a mission to make intercity bus travel effortless." }] }),
  component: AboutPage,
});

const TIMELINE = [
  { y: "2022", t: "Idea born", d: "Two founders missed the same bus, twice." },
  { y: "2023", t: "First 10k bookings", d: "Launched in Mumbai and Pune." },
  { y: "2024", t: "100 cities", d: "Cloud infra scaled 40x with zero downtime." },
  { y: "2025", t: "Series A", d: "Raised $12M to build the future of ground travel." },
  { y: "2026", t: "1M travellers", d: "You are booking with the team that redefined intercity buses." },
];

function AboutPage() {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl sm:text-5xl font-bold">Built by travellers, <span className="gradient-text">for travellers.</span></h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-lg">
          BusEase is a cloud-native bus ticketing platform on a mission to make intercity travel as effortless as ordering coffee.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Target, t: "Mission", d: "Make bus travel effortless and transparent for a billion Indians." },
            { icon: Eye, t: "Vision", d: "A single app for every intercity journey — buses, trains, and beyond." },
            { icon: Rocket, t: "Values", d: "Move fast, ship real value, care deeply about the traveller." },
          ].map(v => (
            <Card key={v.t} className="rounded-3xl">
              <CardContent className="p-6">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow mb-4"><v.icon className="h-5 w-5" /></div>
                <p className="font-bold text-lg">{v.t}</p>
                <p className="text-sm text-muted-foreground mt-1">{v.d}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="text-2xl font-bold">Why choose BusEase</h2>
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            {[
              { icon: Bus, t: "500+ routes", d: "Widest coverage across India" },
              { icon: ShieldCheck, t: "Bank-grade security", d: "PCI-DSS payments" },
              { icon: Users, t: "250k+ users", d: "Loved by real travellers" },
            ].map(v=>(
              <div key={v.t} className="rounded-3xl bg-card border p-6 flex items-start gap-3">
                <v.icon className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">{v.t}</p>
                  <p className="text-sm text-muted-foreground">{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { v: 250000, s:"+", l:"Happy travellers" },
            { v: 500, s:"+", l:"Routes covered" },
            { v: 100, s:"+", l:"Cities" },
            { v: 40, s:"+", l:"Operator partners" },
          ].map(s=>(
            <div key={s.l} className="rounded-3xl bg-card border p-6 text-center">
              <p className="text-3xl font-bold gradient-text"><Counter value={s.v} suffix={s.s} /></p>
              <p className="text-sm text-muted-foreground mt-1">{s.l}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="text-2xl font-bold">Our journey</h2>
          <div className="mt-6 relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-6">
              {TIMELINE.map(t => (
                <div key={t.y} className="relative pl-12">
                  <div className="absolute left-0 grid h-8 w-8 place-items-center rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold shadow-glow">{t.y.slice(-2)}</div>
                  <p className="font-semibold">{t.y} · {t.t}</p>
                  <p className="text-sm text-muted-foreground">{t.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
