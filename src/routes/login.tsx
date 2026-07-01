import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useApp } from "@/context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Bus, Mail, Lock } from "lucide-react";
import { toast } from "sonner";

const schema = z.object({ email: z.string().email(), password: z.string().min(6, "Min 6 chars"), remember: z.boolean().optional() });
type FD = z.infer<typeof schema>;

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — BusEase" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FD>({ resolver: zodResolver(schema) });
  const onSubmit = async (d: FD) => {
    await new Promise(r=>setTimeout(r, 700));
    login(d.email);
    toast.success("Welcome back!");
    navigate({ to: "/" });
  };
  return <AuthShell title="Welcome back" subtitle="Log in to book, track and manage your trips.">
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label>Email</Label>
        <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="you@email.com" {...register("email")} />
        </div>
        {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <Label>Password</Label>
        <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input type="password" className="pl-9" placeholder="••••••••" {...register("password")} />
        </div>
        {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
      </div>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2"><Checkbox {...register("remember")} /> Remember me</label>
        <Link to="/forgot-password" className="text-primary hover:underline">Forgot password?</Link>
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-gradient-primary shadow-glow">
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">New here? <Link to="/register" className="text-primary font-medium hover:underline">Create an account</Link></p>
    </form>
  </AuthShell>;
}

export function AuthShell({ title, subtitle, children }: any) {
  return (
    <section className="min-h-[80vh] py-10 grid place-items-center">
      <div className="mx-auto w-full max-w-md px-4">
        <div className="text-center mb-6">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow"><Bus className="h-6 w-6" /></div>
          <h1 className="mt-4 text-2xl font-bold">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <Card className="rounded-3xl"><CardContent className="p-6">{children}</CardContent></Card>
      </div>
    </section>
  );
}
