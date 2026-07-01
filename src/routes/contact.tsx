import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email(),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(1000),
});
type FD = z.infer<typeof schema>;

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact us — BusEase" }] }),
  component: ContactPage,
});

function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FD>({ resolver: zodResolver(schema) });
  const onSubmit = async () => { await new Promise(r=>setTimeout(r, 800)); toast.success("Message sent — we'll be in touch soon!"); reset(); };

  return (
    <section className="py-10">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-3xl sm:text-4xl font-bold">Get in touch</h1>
        <p className="text-muted-foreground mt-1">We'd love to hear from you.</p>

        <div className="mt-8 grid lg:grid-cols-2 gap-8">
          <Card className="rounded-3xl">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <Label>Name</Label><Input {...register("name")} />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <Label>Email</Label><Input type="email" {...register("email")} />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <Label>Subject</Label><Input {...register("subject")} />
                  {errors.subject && <p className="text-xs text-destructive mt-1">{errors.subject.message}</p>}
                </div>
                <div>
                  <Label>Message</Label><Textarea rows={5} {...register("message")} />
                  {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
                </div>
                <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-gradient-primary shadow-glow">Send message</Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card className="rounded-3xl overflow-hidden">
              <div className="h-56 bg-gradient-to-br from-primary/20 to-accent/20 grid place-items-center relative">
                <div className="absolute inset-0 opacity-30" style={{backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)", backgroundSize:"32px 32px"}} />
                <div className="text-center relative">
                  <MapPin className="h-10 w-10 mx-auto text-primary" />
                  <p className="mt-2 font-semibold">Bengaluru HQ</p>
                  <p className="text-xs text-muted-foreground">Interactive map placeholder</p>
                </div>
              </div>
            </Card>

            <Card className="rounded-3xl">
              <CardContent className="p-6 grid gap-4">
                <Info icon={Mail} k="Email" v="support@busease.io" />
                <Info icon={Phone} k="Phone" v="+91 98765 43210" />
                <Info icon={MapPin} k="Office" v="4th Floor, Prestige Tower, Koramangala, Bengaluru 560095" />
                <Info icon={Clock} k="Hours" v="24 × 7 support" />
                <div className="flex gap-2 pt-2 border-t">
                  {[Facebook, Twitter, Instagram, Youtube].map((I, i)=>(
                    <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition"><I className="h-4 w-4" /></a>
                  ))}
                </div>
                <Link to="/faq" className="text-sm text-primary hover:underline">View frequently asked questions →</Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ icon: I, k, v }: any) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-primary shrink-0"><I className="h-4 w-4" /></div>
      <div className="min-w-0"><p className="text-xs text-muted-foreground">{k}</p><p className="font-semibold">{v}</p></div>
    </div>
  );
}
