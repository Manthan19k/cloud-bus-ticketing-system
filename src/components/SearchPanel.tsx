import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Calendar, MapPin, Users, ArrowLeftRight, Search } from "lucide-react";
import { CITIES } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";

const BUS_TYPES = ["Any","AC","Non AC","Sleeper","Luxury","Seater","Volvo"];

function CityPicker({ value, onChange, label, exclude }: { value: string; onChange: (v: string) => void; label: string; exclude?: string; }) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="w-full text-left group">
          <p className="text-xs font-medium text-muted-foreground mb-1">{label}</p>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <span className="text-base font-semibold truncate">{value || "Select city"}</span>
          </div>
        </button>
      </PopoverTrigger>
      <PopoverContent className="p-0 w-64" align="start">
        <Command>
          <CommandInput placeholder="Search cities..." />
          <CommandList>
            <CommandEmpty>No city found.</CommandEmpty>
            <CommandGroup>
              {CITIES.filter(c => c !== exclude).map(c => (
                <CommandItem key={c} onSelect={() => { onChange(c); setOpen(false); }}>{c}</CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export function SearchPanel({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate();
  const [from, setFrom] = useState("Mumbai");
  const [to, setTo] = useState("Pune");
  const [date, setDate] = useState(new Date(Date.now() + 86400000).toISOString().slice(0,10));
  const [passengers, setPassengers] = useState(1);
  const [busType, setBusType] = useState("Any");

  const swap = () => { setFrom(to); setTo(from); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!from || !to || from === to) return;
    navigate({ to: "/results", search: { from, to, date, passengers, busType } });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
      onSubmit={submit}
      className={`glass rounded-3xl shadow-glow p-4 md:p-6 grid gap-3 ${compact ? "" : "md:gap-4"}`}
    >
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_1fr_1fr_1fr_auto] lg:items-end">
        <div className="rounded-2xl bg-card border p-4">
          <CityPicker value={from} onChange={setFrom} label="From" exclude={to} />
        </div>
        <button type="button" onClick={swap} aria-label="Swap"
          className="mx-auto grid h-11 w-11 place-items-center rounded-full border bg-card hover:bg-primary hover:text-primary-foreground transition self-center">
          <ArrowLeftRight className="h-4 w-4" />
        </button>
        <div className="rounded-2xl bg-card border p-4">
          <CityPicker value={to} onChange={setTo} label="To" exclude={from} />
        </div>
        <div className="rounded-2xl bg-card border p-4">
          <p className="text-xs font-medium text-muted-foreground mb-1">Date</p>
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <input type="date" value={date} min={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)}
              className="bg-transparent outline-none font-semibold w-full" />
          </div>
        </div>
        <div className="rounded-2xl bg-card border p-4">
          <p className="text-xs font-medium text-muted-foreground mb-1">Passengers</p>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <input type="number" min={1} max={6} value={passengers} onChange={e=>setPassengers(+e.target.value)}
              className="bg-transparent outline-none font-semibold w-full" />
          </div>
        </div>
        <div className="rounded-2xl bg-card border p-4">
          <p className="text-xs font-medium text-muted-foreground mb-1">Bus type</p>
          <Select value={busType} onValueChange={setBusType}>
            <SelectTrigger className="border-0 h-auto p-0 font-semibold shadow-none focus:ring-0"><SelectValue /></SelectTrigger>
            <SelectContent>{BUS_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <Button type="submit" size="lg" className="rounded-2xl h-full bg-gradient-primary shadow-glow hover:scale-[1.02] transition px-8">
          <Search className="h-5 w-5 mr-2" /> Search
        </Button>
      </div>
    </motion.form>
  );
}
