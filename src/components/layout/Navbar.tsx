import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Bell, Moon, Sun, Menu, X, Bus, Globe, LogOut, User as UserIcon, Ticket, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const links = [
  { to: "/", label: "Home" },
  { to: "/book", label: "Book Ticket" },
  { to: "/routes", label: "Routes" },
  { to: "/bookings", label: "My Bookings" },
  { to: "/offers", label: "Offers" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const { user, logout, theme, toggleTheme, notifications, markAllRead } = useApp();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const unread = notifications.filter(n => !n.read).length;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "glass shadow-soft py-2" : "bg-transparent py-3"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
            <Bus className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight gradient-text hidden sm:inline">BusEase</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 mx-auto">
          {links.map((l) => {
            const active = pathname === l.to || (l.to !== "/" && pathname.startsWith(l.to));
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "text-primary" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Notifications" className="relative rounded-full">
                <Bell className="h-5 w-5" />
                {unread > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground grid place-items-center">
                    {unread}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="flex items-center justify-between p-3 border-b">
                <p className="font-semibold">Notifications</p>
                <button onClick={markAllRead} className="text-xs text-primary hover:underline">Mark all read</button>
              </div>
              <div className="max-h-80 overflow-auto divide-y">
                {notifications.map(n => (
                  <div key={n.id} className={`p-3 ${!n.read ? "bg-primary/5" : ""}`}>
                    <div className="flex items-start gap-2">
                      <div className={`h-2 w-2 mt-1.5 rounded-full ${!n.read ? "bg-primary" : "bg-muted-foreground/30"}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{n.title}</p>
                        <p className="text-xs text-muted-foreground">{n.message}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme" className="rounded-full">
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="rounded-full hidden md:inline-flex" aria-label="Language">
                <Globe className="h-4 w-4 mr-1" /> {lang}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {["EN","हिं","मरा","தமிழ்"].map(l=>(
                <DropdownMenuItem key={l} onClick={() => setLang(l)}>{l}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="ml-1">
                  <Avatar className="h-9 w-9 ring-2 ring-primary/20 hover:ring-primary/40 transition">
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground font-semibold">
                      {user.name.slice(0,2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="font-semibold">{user.name}</div>
                  <div className="text-xs text-muted-foreground font-normal">{user.email}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link to="/profile"><UserIcon className="h-4 w-4 mr-2" />Profile</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/bookings"><Ticket className="h-4 w-4 mr-2" />My Bookings</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/admin"><Sparkles className="h-4 w-4 mr-2" />Admin Panel</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive"><LogOut className="h-4 w-4 mr-2" />Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center gap-2 ml-1">
              <Button variant="ghost" asChild size="sm"><Link to="/login">Login</Link></Button>
              <Button asChild size="sm" className="rounded-full bg-gradient-primary shadow-glow"><Link to="/register">Register</Link></Button>
            </div>
          )}

          <Button variant="ghost" size="icon" className="lg:hidden rounded-full" onClick={() => setMobileOpen(o=>!o)} aria-label="Menu">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t"
          >
            <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
              {links.map(l => {
                const active = pathname === l.to;
                return (
                  <Link key={l.to} to={l.to} className={`rounded-xl px-3 py-2.5 text-sm font-medium ${active ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}>
                    {l.label}
                  </Link>
                );
              })}
              {!user && (
                <div className="flex gap-2 mt-2">
                  <Button variant="outline" asChild className="flex-1"><Link to="/login">Login</Link></Button>
                  <Button asChild className="flex-1 bg-gradient-primary"><Link to="/register">Register</Link></Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
