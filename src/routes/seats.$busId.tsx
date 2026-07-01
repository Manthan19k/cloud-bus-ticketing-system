import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useApp } from "@/context/AppContext";
import { generateBuses } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { toast } from "sonner";

export const Route = createFileRoute("/seats/$busId")({
  head: () => ({ meta: [{ title: "Select seats — BusEase" }] }),
  component: SeatsPage,
});

type SeatStatus = "available" | "booked" | "ladies" | "disabled";
interface Seat { id: string; row: number; col: number; deck: "lower" | "upper"; status: SeatStatus; price: number; }

function buildSeats(basePrice: number): Seat[] {
  const seats: Seat[] = [];
  const decks: Array<"lower" | "upper"> = ["lower", "upper"];
  decks.forEach((deck, dIdx) => {
    for (let r = 1; r <= 10; r++) {
      for (let c = 1; c <= 4; c++) {
        const id = `${deck === "upper" ? "U" : "L"}${r}${String.fromCharCode(64 + c)}`;
        const seed = (r * 7 + c * 3 + dIdx * 11) % 13;
        let status: SeatStatus = "available";
        if (seed < 3) status = "booked";
        else if (seed === 3) status = "ladies";
        else if (seed === 4 && r === 1) status = "disabled";
        seats.push({ id, row: r, col: c, deck, status, price: basePrice + (deck === "upper" ? 100 : 0) + (c > 2 ? 50 : 0) });
      }
    }
  });
  return seats;
}

function SeatsPage() {
  const { busId } = Route.useParams();
  const navigate = useNavigate();
  const { current, setCurrent } = useApp();

  // If direct visit, reconstruct minimally
  const bus = current.bus ?? generateBuses("Mumbai", "Pune").find(b => b.id === busId) ?? generateBuses("Mumbai","Pune")[0];
  const seats = useMemo(() => buildSeats(bus.price), [bus.price]);
  const [selected, setSelected] = useState<string[]>(current.seats);

  const toggle = (s: Seat) => {
    if (s.status === "booked" || s.status === "disabled") return;
    setSelected(prev => prev.includes(s.id) ? prev.filter(x=>x!==s.id) : prev.length >= 6 ? prev : [...prev, s.id]);
  };

  const selectedSeats = seats.filter(s => selected.includes(s.id));
  const subtotal = selectedSeats.reduce((a,s) => a + s.price, 0);
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + taxes;

  const continueBooking = () => {
    if (selected.length === 0) { toast.error("Please select at least one seat"); return; }
    setCurrent({ bus, seats: selected, passengers: selectedSeats.map(s => ({ name:"", age: 25, gender:"Male", seat: s.id })) });
    navigate({ to: "/passenger" });
  };

  const seatClass = (s: Seat) => {
    if (selected.includes(s.id)) return "bg-primary text-primary-foreground border-primary";
    if (s.status === "booked") return "bg-muted text-muted-foreground border-muted cursor-not-allowed";
    if (s.status === "ladies") return "bg-pink-100 text-pink-700 border-pink-300 dark:bg-pink-500/20 dark:text-pink-300";
    if (s.status === "disabled") return "bg-destructive/15 text-destructive border-destructive/30 cursor-not-allowed";
    return "bg-emerald-50 text-emerald-800 border-emerald-300 hover:scale-110 dark:bg-emerald-500/15 dark:text-emerald-300";
  };

  const Deck = ({ deck }: { deck: "lower" | "upper" }) => (
    <div className="rounded-3xl border bg-card p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="font-semibold capitalize">{deck} deck</p>
        
        <div className="grid h-8 w-8 place-items-center rounded-lg border text-xs">🚍</div>
      </div>
      <div className="space-y-2">
        {Array.from({ length: 10 }).map((_, rIdx) => {
          const r = rIdx + 1;
          const row = seats.filter(s => s.deck === deck && s.row === r);
          return (
            <div key={r} className="flex items-center gap-2 justify-center">
              {row.slice(0,2).map(s => (
                <button key={s.id} onClick={()=>toggle(s)}
                  className={`h-9 w-9 rounded-lg border text-[10px] font-semibold transition ${seatClass(s)}`}>
                  {s.id}
                </button>
              ))}
              <div className="w-6" />
              {row.slice(2).map(s => (
                <button key={s.id} onClick={()=>toggle(s)}
                  className={`h-9 w-9 rounded-lg border text-[10px] font-semibold transition ${seatClass(s)}`}>
                  {s.id}
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl bg-card border shadow-card p-5 mb-6">
          <p className="text-xs text-muted-foreground">Selected bus</p>
          <div className="flex flex-wrap justify-between items-center gap-3 mt-1">
            <div>
              <p className="text-lg font-bold">{bus.name}</p>
              <p className="text-sm text-muted-foreground">{bus.operator} • {bus.type} • {bus.departure} → {bus.arrival}</p>
            </div>
            <p className="text-primary text-xl font-bold">from ₹{bus.price}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-6">
          <div className="space-y-4">
            <div className="rounded-3xl bg-card border shadow-card p-5 flex flex-wrap gap-3 text-xs">
              <Legend color="bg-emerald-100 border-emerald-300" label="Available" />
              <Legend color="bg-primary border-primary" label="Selected" />
              <Legend color="bg-muted border-muted" label="Booked" />
              <Legend color="bg-pink-100 border-pink-300" label="Ladies" />
              <Legend color="bg-destructive/15 border-destructive/30" label="Disabled" />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Deck deck="lower" />
              <Deck deck="upper" />
            </div>
          </div>

          <Card className="rounded-3xl h-fit lg:sticky lg:top-24">
            <CardContent className="p-5">
              <p className="font-semibold">Fare summary</p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground"><span>Seats</span><span>{selected.length ? selected.join(", ") : "—"}</span></div>
                <div className="flex justify-between"><span>Base fare</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between"><span>Taxes & fees</span><span>₹{taxes}</span></div>
                <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span className="text-primary">₹{total}</span></div>
              </div>
              <Button className="w-full mt-5 rounded-full bg-gradient-primary shadow-glow" onClick={continueBooking} disabled={!selected.length}>
                Continue booking
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Legend({ color, label }: { color: string; label: string; }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block h-4 w-4 rounded border ${color}`} />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
