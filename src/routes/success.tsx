import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { QRCodeSVG } from "qrcode.react";
import { Check, Download, Printer, Share2, Mail, Home } from "lucide-react";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
import { toast } from "sonner";

export const Route = createFileRoute("/success")({
  validateSearch: z.object({ id: z.string() }),
  head: () => ({ meta: [{ title: "Booking confirmed — BusEase" }] }),
  component: Success,
});

function Success() {
  const { id } = Route.useSearch();
  const { bookings } = useApp();
  const booking = bookings.find(b => b.id === id) ?? bookings[0];

  if (!booking) {
    return (
      <div className="mx-auto max-w-md text-center py-20 px-4">
        <p className="text-lg font-semibold">Booking not found</p>
        <Button asChild className="mt-4"><Link to="/">Go home</Link></Button>
      </div>
    );
  }

  const download = () => {
    const doc = new jsPDF();
    doc.setFontSize(20); doc.text("BusEase — E-Ticket", 20, 20);
    doc.setFontSize(11);
    let y = 35;
    const rows: [string, string][] = [
      ["Booking ID", booking.id], ["PNR", booking.pnr],
      ["Bus", booking.bus.name], ["Route", `${booking.from} → ${booking.to}`],
      ["Date", booking.date], ["Departure", booking.bus.departure],
      ["Seats", booking.seats.join(", ")], ["Passengers", booking.passengers.map(p=>p.name).join(", ")],
      ["Boarding", booking.boardingPoint], ["Dropping", booking.droppingPoint],
      ["Total", `₹${booking.total}`], ["Status", booking.status],
    ];
    rows.forEach(([k,v]) => { doc.text(`${k}: ${v}`, 20, y); y += 8; });
    doc.save(`busease-${booking.pnr}.pdf`);
    toast.success("Ticket downloaded");
  };

  const share = async () => {
    const text = `My BusEase ticket ${booking.pnr} · ${booking.from} → ${booking.to} on ${booking.date}`;
    try {
      if (navigator.share) await navigator.share({ title: "BusEase Ticket", text });
      else { await navigator.clipboard.writeText(text); toast.success("Ticket details copied!"); }
    } catch {}
  };

  return (
    <section className="py-12">
      <div className="mx-auto max-w-3xl px-4">
        <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring", stiffness:200, damping:15}}
          className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-accent text-white shadow-glow">
          <Check className="h-12 w-12" strokeWidth={3} />
        </motion.div>
        <h1 className="text-3xl sm:text-4xl font-bold text-center mt-6">Booking confirmed!</h1>
        <p className="text-center text-muted-foreground mt-2">Your e-ticket has been emailed. Have a safe trip.</p>

        <Card className="rounded-3xl mt-8 overflow-hidden">
          <div className="bg-gradient-primary text-primary-foreground p-5 flex justify-between items-center">
            <div>
              <p className="text-xs opacity-90">PNR</p>
              <p className="text-2xl font-bold">{booking.pnr}</p>
            </div>
            <div className="text-right">
              <p className="text-xs opacity-90">Booking ID</p>
              <p className="font-semibold">{booking.id}</p>
            </div>
          </div>
          <CardContent className="p-6 grid sm:grid-cols-[1fr_auto] gap-6 items-center">
            <div className="space-y-3">
              <Row k="Bus" v={`${booking.bus.name} · ${booking.bus.type}`} />
              <Row k="Route" v={`${booking.from} → ${booking.to}`} />
              <Row k="Date · Time" v={`${booking.date} · ${booking.bus.departure}`} />
              <Row k="Passengers" v={booking.passengers.map(p=>`${p.name} (${p.seat})`).join(", ")} />
              <Row k="Boarding" v={booking.boardingPoint} />
              <Row k="Dropping" v={booking.droppingPoint} />
              <Row k="Amount paid" v={`₹${booking.total}`} accent />
            </div>
            <div className="text-center">
              <div className="rounded-2xl bg-white p-3 inline-block border">
                <QRCodeSVG value={`BUSEASE:${booking.pnr}`} size={128} />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Scan at boarding</p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          <Button onClick={download} className="rounded-full bg-gradient-primary shadow-glow"><Download className="h-4 w-4 mr-1" /> Download PDF</Button>
          <Button variant="outline" onClick={()=>window.print()} className="rounded-full"><Printer className="h-4 w-4 mr-1" /> Print</Button>
          <Button variant="outline" onClick={share} className="rounded-full"><Share2 className="h-4 w-4 mr-1" /> Share</Button>
          <Button variant="outline" onClick={()=>toast.success("Emailed!")} className="rounded-full"><Mail className="h-4 w-4 mr-1" /> Email</Button>
          <Button variant="ghost" asChild className="rounded-full"><Link to="/"><Home className="h-4 w-4 mr-1" /> Home</Link></Button>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-3 text-sm">
      <span className="text-muted-foreground">{k}</span>
      <span className={`font-semibold ${accent ? "text-primary" : ""}`}>{v}</span>
    </div>
  );
}
