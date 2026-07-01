import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Download, X, RotateCw, Ticket, Calendar } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/bookings")({
  head: () => ({ meta: [{ title: "My bookings — BusEase" }] }),
  component: BookingsPage,
});

function BookingsPage() {
  const { bookings, cancelBooking } = useApp();
  const [q, setQ] = useState("");

  const filter = (status: string) => bookings
    .filter(b => status === "all" ? true : b.status === status)
    .filter(b => !q || b.pnr.toLowerCase().includes(q.toLowerCase()) || b.from.toLowerCase().includes(q.toLowerCase()) || b.to.toLowerCase().includes(q.toLowerCase()));

  return (
    <section className="py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">My bookings</h1>
            <p className="text-muted-foreground mt-1">Manage all your trips in one place.</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9 rounded-full" placeholder="Search PNR or city" value={q} onChange={e=>setQ(e.target.value)} />
          </div>
        </div>

        <Tabs defaultValue="Upcoming" className="mt-6">
          <TabsList className="rounded-full">
            <TabsTrigger value="Upcoming" className="rounded-full">Upcoming</TabsTrigger>
            <TabsTrigger value="Completed" className="rounded-full">Completed</TabsTrigger>
            <TabsTrigger value="Cancelled" className="rounded-full">Cancelled</TabsTrigger>
            <TabsTrigger value="all" className="rounded-full">All</TabsTrigger>
          </TabsList>
          {["Upcoming","Completed","Cancelled","all"].map(tab => (
            <TabsContent key={tab} value={tab} className="mt-6 space-y-4">
              {filter(tab).length === 0 ? <Empty /> : filter(tab).map(b => (
                <Card key={b.id} className="rounded-3xl overflow-hidden">
                  <CardContent className="p-5 grid gap-4 md:grid-cols-[1fr_auto] items-center">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-lg">{b.from} → {b.to}</p>
                        <Badge variant={b.status === "Cancelled" ? "destructive" : b.status === "Completed" ? "secondary" : "default"} className="rounded-full">{b.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{b.bus.name} • {b.bus.type}</p>
                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {b.date} · {b.bus.departure}</span>
                        <span className="flex items-center gap-1"><Ticket className="h-3.5 w-3.5" /> PNR {b.pnr}</span>
                        <span>Seats {b.seats.join(", ")}</span>
                        <span className="text-primary font-bold">₹{b.total}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      <Button asChild size="sm" variant="outline" className="rounded-full"><Link to="/track" search={{ id: b.id }}><MapPin className="h-3.5 w-3.5 mr-1" /> Track</Link></Button>
                      <Button asChild size="sm" variant="outline" className="rounded-full"><Link to="/success" search={{ id: b.id }}><Download className="h-3.5 w-3.5 mr-1" /> Ticket</Link></Button>
                      {b.status === "Upcoming" && (
                        <>
                          <Button size="sm" variant="outline" className="rounded-full" onClick={()=>toast("Reschedule flow coming soon")}><RotateCw className="h-3.5 w-3.5 mr-1" /> Reschedule</Button>
                          <Button size="sm" variant="destructive" className="rounded-full" onClick={()=>{ cancelBooking(b.id); toast.success("Booking cancelled — refund initiated"); }}>
                            <X className="h-3.5 w-3.5 mr-1" /> Cancel
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

function Empty() {
  return (
    <div className="rounded-3xl border-2 border-dashed p-14 text-center">
      <div className="grid h-16 w-16 mx-auto place-items-center rounded-full bg-primary/10 text-primary"><Ticket className="h-8 w-8" /></div>
      <p className="mt-4 font-semibold">No bookings here yet</p>
      <p className="text-sm text-muted-foreground mt-1">When you book a trip, it'll show up in this tab.</p>
      <Button asChild className="mt-4 rounded-full bg-gradient-primary"><Link to="/book">Book your first trip</Link></Button>
    </div>
  );
}
