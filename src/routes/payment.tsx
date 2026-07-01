import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { CreditCard, Wallet, Landmark, Smartphone, HandCoins, Loader2, BadgePercent } from "lucide-react";

const COUPONS: Record<string, number> = { WELCOME200: 200, FESTIVE25: 0.25, STUDENT15: 0.15, WEEKEND100: 100, SENIOR10: 0.10 };

export const Route = createFileRoute("/payment")({
  head: () => ({ meta: [{ title: "Payment — BusEase" }] }),
  component: PaymentPage,
});

function PaymentPage() {
  const { current, setCurrent, addBooking, resetCurrent } = useApp();
  const navigate = useNavigate();
  const [method, setMethod] = useState("upi");
  const [coupon, setCoupon] = useState(current.coupon || "");
  const [applied, setApplied] = useState<{code:string; amount:number} | null>(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!current.bus || current.seats.length === 0) navigate({ to: "/book" });
  }, [current.bus, current.seats.length, navigate]);

  if (!current.bus) return null;

  const base = current.seats.length * current.bus.price;
  const platformFee = 12;
  const taxable = base + platformFee;
  const gst = Math.round(taxable * 0.05);
  const couponDiscount = applied ? (applied.amount < 1 ? Math.round(base * applied.amount) : applied.amount) : 0;
  const grand = base + platformFee + gst - couponDiscount;

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code in COUPONS) {
      setApplied({ code, amount: COUPONS[code] });
      setCurrent({ coupon: code, discount: 0 });
      toast.success(`Coupon ${code} applied!`);
    } else {
      toast.error("Invalid coupon code");
    }
  };

  const pay = () => {
    setProcessing(true);
    setTimeout(() => {
      const success = Math.random() > 0.08;
      setProcessing(false);
      if (!success) { toast.error("Payment failed. Please try another method."); return; }

      const pnr = "BE" + Math.random().toString(36).slice(2, 8).toUpperCase();
      const id = "BK" + Date.now().toString().slice(-8);
      addBooking({
        id, pnr,
        bus: current.bus!,
        from: current.query?.from ?? "—",
        to: current.query?.to ?? "—",
        date: current.query?.date ?? new Date().toISOString().slice(0,10),
        seats: current.seats,
        passengers: current.passengers,
        total: grand,
        status: "Upcoming",
        boardingPoint: current.boardingPoint ?? current.bus!.boardingPoints[0],
        droppingPoint: current.droppingPoint ?? current.bus!.droppingPoints[0],
        createdAt: new Date().toISOString(),
      });
      toast.success("Payment successful!");
      navigate({ to: "/success", search: { id } });
    }, 1800);
  };

  const methodTabs = [
    { v:"upi", label:"UPI", icon: Smartphone },
    { v:"card", label:"Card", icon: CreditCard },
    { v:"netbanking", label:"Net Banking", icon: Landmark },
    { v:"wallet", label:"Wallet", icon: Wallet },
    { v:"cash", label:"Cash on Board", icon: HandCoins },
  ];

  return (
    <section className="py-8">
      <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-[1fr_360px] gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Payment</h1>
          <p className="text-muted-foreground mt-1">All transactions are 256-bit encrypted.</p>

          <Card className="rounded-3xl mt-6">
            <CardContent className="p-5">
              <Tabs value={method} onValueChange={setMethod}>
                <TabsList className="grid grid-cols-5 rounded-2xl w-full h-auto p-1">
                  {methodTabs.map(m => (
                    <TabsTrigger key={m.v} value={m.v} className="flex-col gap-1 py-3 rounded-xl text-xs">
                      <m.icon className="h-4 w-4" /> {m.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <TabsContent value="upi" className="pt-5 space-y-3">
                  <Label>UPI ID</Label>
                  <Input placeholder="yourname@upi" />
                  <div className="flex flex-wrap gap-2">
                    {["GPay","PhonePe","Paytm","BHIM"].map(a=>(
                      <button key={a} className="rounded-full border px-4 py-2 text-xs hover:bg-primary/10">{a}</button>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="card" className="pt-5 grid sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2"><Label>Card number</Label><Input placeholder="4242 4242 4242 4242" /></div>
                  <div><Label>Expiry</Label><Input placeholder="MM/YY" /></div>
                  <div><Label>CVV</Label><Input placeholder="•••" type="password" /></div>
                  <div className="sm:col-span-2"><Label>Name on card</Label><Input placeholder="John Doe" /></div>
                </TabsContent>
                <TabsContent value="netbanking" className="pt-5">
                  <Label>Select bank</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
                    {["HDFC","SBI","ICICI","Axis","Kotak","Yes","IDFC","BOB"].map(b=>(
                      <button key={b} className="rounded-2xl border px-3 py-4 text-sm hover:bg-primary/10">{b}</button>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="wallet" className="pt-5">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {["Paytm","Amazon Pay","Mobikwik","FreeCharge","JioMoney","OlaMoney"].map(w=>(
                      <button key={w} className="rounded-2xl border px-3 py-4 text-sm hover:bg-primary/10">{w}</button>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="cash" className="pt-5">
                  <p className="rounded-2xl bg-amber-50 dark:bg-amber-500/10 text-amber-900 dark:text-amber-200 p-4 text-sm">
                    Pay the operator directly while boarding. A ₹20 handling fee applies.
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="rounded-3xl mt-6">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-semibold"><BadgePercent className="h-4 w-4 text-accent" /> Apply coupon</div>
              <div className="mt-3 flex gap-2">
                <Input value={coupon} onChange={e=>setCoupon(e.target.value)} placeholder="Enter code (try WELCOME200)" />
                <Button variant="outline" onClick={applyCoupon}>Apply</Button>
              </div>
              {applied && <p className="mt-2 text-xs text-accent">✓ {applied.code} applied — you save ₹{couponDiscount}</p>}
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-3xl h-fit lg:sticky lg:top-24">
          <CardContent className="p-5">
            <p className="font-semibold">Order summary</p>
            <div className="mt-4 text-sm space-y-2">
              <div className="flex justify-between text-muted-foreground"><span>{current.bus.name}</span></div>
              <div className="flex justify-between"><span>Seats</span><span>{current.seats.join(", ")}</span></div>
              <div className="pt-3 border-t space-y-1.5">
                <div className="flex justify-between"><span>Base fare</span><span>₹{base}</span></div>
                <div className="flex justify-between"><span>Platform fee</span><span>₹{platformFee}</span></div>
                <div className="flex justify-between"><span>GST</span><span>₹{gst}</span></div>
                {couponDiscount > 0 && <div className="flex justify-between text-accent"><span>Coupon</span><span>−₹{couponDiscount}</span></div>}
              </div>
              <div className="flex justify-between font-bold text-base pt-3 border-t">
                <span>Grand total</span><span className="text-primary">₹{grand}</span>
              </div>
            </div>
            <Button onClick={pay} disabled={processing} className="w-full mt-5 rounded-full bg-gradient-primary shadow-glow">
              {processing ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Processing…</> : `Proceed to pay ₹${grand}`}
            </Button>
            <Button variant="ghost" onClick={()=>{ resetCurrent(); navigate({ to: "/book" }); }} className="w-full mt-2 rounded-full">
              Cancel
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
