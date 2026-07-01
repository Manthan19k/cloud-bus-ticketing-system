import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard, Users, Ticket, Bus, MapPin, CreditCard, BadgePercent,
  BarChart3, MessageSquare, Settings, Home, TrendingUp, IndianRupee,
} from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar, CartesianGrid, Legend } from "recharts";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Dashboard — BusEase" }] }),
  component: AdminPage,
});

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Users, label: "Users" },
  { icon: Ticket, label: "Bookings" },
  { icon: Bus, label: "Buses" },
  { icon: MapPin, label: "Routes" },
  { icon: CreditCard, label: "Payments" },
  { icon: BadgePercent, label: "Offers" },
  { icon: BarChart3, label: "Reports" },
  { icon: MessageSquare, label: "Feedback" },
  { icon: Settings, label: "Settings" },
];

const revenueData = [
  { m:"Jan", r: 42000 },{ m:"Feb", r: 51000 },{ m:"Mar", r: 68000 },{ m:"Apr", r: 72000 },
  { m:"May", r: 84000 },{ m:"Jun", r: 91000 },{ m:"Jul", r: 105000 },{ m:"Aug", r: 118000 },
  { m:"Sep", r: 132000 },{ m:"Oct", r: 145000 },{ m:"Nov", r: 158000 },{ m:"Dec", r: 172000 },
];

const routesData = [
  { r:"MUM→PUN", b: 320 }, { r:"DEL→JAI", b: 280 }, { r:"BLR→CHE", b: 240 },
  { r:"HYD→BLR", b: 210 }, { r:"MUM→GOA", b: 190 }, { r:"AHM→MUM", b: 170 },
];

const recentBookings = Array.from({length: 8}).map((_, i) => ({
  id: `BK${1000+i}`, user:["Ananya","Rohit","Priya","Iqbal","Kavya","Aditya","Mira","Sanjay"][i], route:["MUM→PUN","DEL→JAI","BLR→CHE","HYD→BLR","MUM→GOA","AHM→MUM","CHE→CBE","DEL→CHD"][i], amount: 599 + i*137, status: i%4===3 ? "Cancelled" : i%3===0 ? "Pending" : "Confirmed",
}));

function AdminPage() {
  const [active, setActive] = useState("Dashboard");
  return (
    <div className="min-h-screen bg-muted/30 grid grid-cols-[240px_1fr]">
      <aside className="border-r bg-card hidden md:flex flex-col">
        <div className="p-5 border-b flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground"><Bus className="h-4 w-4" /></div>
          <div>
            <p className="font-bold text-sm gradient-text">BusEase</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Admin</p>
          </div>
        </div>
        <nav className="p-3 flex-1 space-y-1">
          {NAV.map(n => (
            <button key={n.label} onClick={()=>setActive(n.label)}
              className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active === n.label ? "bg-gradient-primary text-primary-foreground shadow-glow" : "hover:bg-muted"
              }`}>
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t">
          <Button asChild variant="outline" className="w-full rounded-full"><Link to="/"><Home className="h-4 w-4 mr-1" /> Back to site</Link></Button>
        </div>
      </aside>

      <main className="p-6 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{active}</h1>
            <p className="text-sm text-muted-foreground">Welcome back, admin — here's what's happening.</p>
          </div>
          <Button className="rounded-full bg-gradient-primary">+ Add booking</Button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Users, label:"Total users", v:"24,821", d:"+12% this month", color:"from-blue-500 to-cyan-500" },
            { icon: Ticket, label:"Today's bookings", v:"1,240", d:"+8.2%", color:"from-emerald-500 to-teal-500" },
            { icon: IndianRupee, label:"Revenue", v:"₹18.4L", d:"+18%", color:"from-amber-500 to-rose-500" },
            { icon: TrendingUp, label:"Cancellations", v:"48", d:"-3.4%", color:"from-fuchsia-500 to-purple-500" },
          ].map(s => (
            <Card key={s.label} className="rounded-3xl overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                    <p className="mt-1 text-2xl font-bold">{s.v}</p>
                    <p className="text-xs text-accent mt-1">{s.d}</p>
                  </div>
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${s.color} text-white`}>
                    <s.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid lg:grid-cols-3 gap-4">
          <Card className="rounded-3xl lg:col-span-2">
            <CardContent className="p-5">
              <p className="font-semibold">Revenue this year</p>
              <div className="h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="m" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip contentStyle={{background: "hsl(var(--card))", borderRadius: 12, border:"1px solid hsl(var(--border))"}} />
                    <Line type="monotone" dataKey="r" stroke="#2563EB" strokeWidth={3} dot={{fill:"#2563EB", r:4}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-3xl">
            <CardContent className="p-5">
              <p className="font-semibold">Popular routes</p>
              <div className="h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={routesData}>
                    <XAxis dataKey="r" stroke="hsl(var(--muted-foreground))" fontSize={10} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip contentStyle={{background: "hsl(var(--card))", borderRadius: 12}} />
                    <Bar dataKey="b" fill="#10B981" radius={[8,8,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-3xl mt-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold">Recent bookings</p>
              <Button variant="ghost" size="sm">View all</Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead><TableHead>User</TableHead><TableHead>Route</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentBookings.map(b=>(
                  <TableRow key={b.id}>
                    <TableCell className="font-mono text-xs">{b.id}</TableCell>
                    <TableCell>{b.user}</TableCell>
                    <TableCell>{b.route}</TableCell>
                    <TableCell className="font-semibold">₹{b.amount}</TableCell>
                    <TableCell>
                      <Badge className="rounded-full" variant={b.status === "Cancelled" ? "destructive" : b.status === "Pending" ? "secondary" : "default"}>{b.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
