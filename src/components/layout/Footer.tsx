import { Link } from "@tanstack/react-router";
import { Bus, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
              <Bus className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold gradient-text">BusEase</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Cloud-powered bus ticketing & payments. Book smart, travel easy.
          </p>
          <div className="flex gap-2 mt-4">
            {[Facebook, Twitter, Instagram, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label="social" className="grid h-9 w-9 place-items-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-semibold mb-3">Company</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            <li><Link to="/offers" className="hover:text-foreground">Offers</Link></li>
            <li><a href="#" className="hover:text-foreground">Blog</a></li>
            <li><a href="#" className="hover:text-foreground">Careers</a></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-3">Support</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/faq" className="hover:text-foreground">FAQ</Link></li>
            <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-foreground">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-foreground">Refund Policy</a></li>
            <li><a href="#" className="hover:text-foreground">Cookie Policy</a></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-3">Newsletter</p>
          <p className="text-sm text-muted-foreground mb-3">Deals & travel tips in your inbox.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("Subscribed! Check your inbox."); (e.target as HTMLFormElement).reset(); }}
            className="flex gap-2"
          >
            <Input type="email" required placeholder="you@email.com" />
            <Button type="submit" className="bg-gradient-primary">Join</Button>
          </form>
          <div className="mt-4 text-xs text-muted-foreground space-y-1.5">
            <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> support@busease.io</p>
            <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> +91 98765 43210</p>
            <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> Bengaluru, India</p>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} BusEase Technologies Pvt. Ltd. All rights reserved.</p>
          <p>Made with ♥ for smarter travel</p>
        </div>
      </div>
    </footer>
  );
}
