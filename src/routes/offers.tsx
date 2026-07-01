import { createFileRoute } from "@tanstack/react-router";
import { OFFERS } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Copy } from "lucide-react";

export const Route = createFileRoute("/offers")({
  head: () => ({ meta: [{ title: "Offers & Coupons — BusEase" }] }),
  component: OffersPage,
});

function OffersPage() {
  const copy = (code: string) => { navigator.clipboard.writeText(code); toast.success(`Coupon ${code} copied!`); };
  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl sm:text-4xl font-bold">Offers & <span className="gradient-text">coupons</span></h1>
        <p className="text-muted-foreground mt-1">Handpicked deals to make every trip cheaper.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {OFFERS.map(o => (
            <div key={o.id} className={`relative overflow-hidden rounded-3xl p-6 text-white bg-gradient-to-br ${o.color} shadow-card hover:shadow-glow hover:-translate-y-1 transition-all`}>
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
              <p className="text-xs opacity-90 font-medium">{o.category}</p>
              <p className="mt-2 text-3xl font-bold">{o.discount}</p>
              <p className="mt-1 font-semibold">{o.title}</p>
              <p className="mt-2 text-sm opacity-95">{o.description}</p>
              <div className="mt-5 flex items-center justify-between gap-2">
                <code className="rounded-full bg-white/25 px-3 py-1.5 text-xs font-bold">{o.code}</code>
                <Button size="sm" variant="secondary" className="rounded-full" onClick={()=>copy(o.code)}><Copy className="h-3 w-3 mr-1" /> Copy</Button>
              </div>
              <p className="mt-3 text-xs opacity-90">Valid till {o.expiry}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
