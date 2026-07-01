import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp } from "@/context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { Wallet, Heart, Bell, Lock, LogIn } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — BusEase" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, bookings, favorites, notifications, logout } = useApp();
  if (!user) return (
    <section className="py-16 grid place-items-center px-4">
      <div className="text-center max-w-sm">
        <div className="grid h-16 w-16 mx-auto place-items-center rounded-full bg-primary/10 text-primary"><LogIn className="h-8 w-8" /></div>
        <h1 className="mt-4 text-2xl font-bold">You're signed out</h1>
        <p className="text-muted-foreground mt-1">Sign in to view your profile, wallet and bookings.</p>
        <Button asChild className="mt-5 rounded-full bg-gradient-primary"><Link to="/login">Sign in</Link></Button>
      </div>
    </section>
  );

  return (
    <section className="py-10">
      <div className="mx-auto max-w-5xl px-4">
        <Card className="rounded-3xl overflow-hidden">
          <div className="h-32 bg-gradient-hero" />
          <CardContent className="p-6 -mt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <Avatar className="h-24 w-24 ring-4 ring-background shadow-glow">
                  <AvatarFallback className="bg-gradient-primary text-primary-foreground text-2xl font-bold">{user.name.slice(0,2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <Button variant="outline" onClick={logout} className="rounded-full">Log out</Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-4 grid sm:grid-cols-4 gap-3">
          <Stat icon={<Wallet className="h-4 w-4" />} label="Wallet" v="₹1,250" />
          <Stat icon={<Heart className="h-4 w-4" />} label="Favorites" v={String(favorites.length)} />
          <Stat icon={<Bell className="h-4 w-4" />} label="Notifications" v={String(notifications.length)} />
          <Stat icon={<Lock className="h-4 w-4" />} label="Bookings" v={String(bookings.length)} />
        </div>

        <Tabs defaultValue="details" className="mt-6">
          <TabsList className="rounded-full">
            <TabsTrigger value="details" className="rounded-full">Details</TabsTrigger>
            <TabsTrigger value="history" className="rounded-full">History</TabsTrigger>
            <TabsTrigger value="security" className="rounded-full">Security</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="mt-4">
            <Card className="rounded-3xl">
              <CardContent className="p-6 grid sm:grid-cols-2 gap-4">
                <div><Label>Full name</Label><Input defaultValue={user.name} /></div>
                <div><Label>Email</Label><Input defaultValue={user.email} /></div>
                <div><Label>Phone</Label><Input placeholder="+91 98765 43210" /></div>
                <div><Label>City</Label><Input placeholder="Bengaluru" /></div>
                <div className="sm:col-span-2 flex justify-end"><Button onClick={()=>toast.success("Profile updated")} className="rounded-full bg-gradient-primary">Save changes</Button></div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="history" className="mt-4 space-y-3">
            {bookings.length === 0 ? <p className="text-sm text-muted-foreground text-center py-10">No bookings yet.</p> : bookings.slice(0,5).map(b => (
              <Card key={b.id} className="rounded-2xl"><CardContent className="p-4 flex justify-between items-center">
                <div><p className="font-semibold">{b.from} → {b.to}</p><p className="text-xs text-muted-foreground">{b.date} · {b.pnr}</p></div>
                <p className="text-primary font-bold">₹{b.total}</p>
              </CardContent></Card>
            ))}
          </TabsContent>
          <TabsContent value="security" className="mt-4">
            <Card className="rounded-3xl">
              <CardContent className="p-6 space-y-4">
                <div><Label>Current password</Label><Input type="password" /></div>
                <div><Label>New password</Label><Input type="password" /></div>
                <div><Label>Confirm new password</Label><Input type="password" /></div>
                <div className="flex justify-end"><Button onClick={()=>toast.success("Password changed")} className="rounded-full bg-gradient-primary">Update password</Button></div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function Stat({ icon, label, v }: any) {
  return (
    <div className="rounded-2xl bg-card border p-4">
      <p className="text-xs text-muted-foreground flex items-center gap-1">{icon}{label}</p>
      <p className="mt-1 text-xl font-bold">{v}</p>
    </div>
  );
}
