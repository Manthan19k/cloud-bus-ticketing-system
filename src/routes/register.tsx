import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useApp } from "@/context/AppContext";
import { AuthShell } from "./login";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email(),
  phone: z.string().regex(/^\d{10}$/, "10-digit number"),
  password: z.string().min(6),
  confirm: z.string(),
}).refine(d => d.password === d.confirm, { path:["confirm"], message:"Passwords do not match" });
type FD = z.infer<typeof schema>;

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — BusEase" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FD>({ resolver: zodResolver(schema) });
  const onSubmit = async (d: FD) => {
    await new Promise(r=>setTimeout(r, 700));
    login(d.email, d.name);
    toast.success("Account created — welcome!");
    navigate({ to: "/" });
  };
  return (
    <AuthShell title="Create your account" subtitle="Join 250k+ travellers on BusEase.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div><Label>Full name</Label><Input {...register("name")} />{errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}</div>
        <div><Label>Email</Label><Input type="email" {...register("email")} />{errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}</div>
        <div><Label>Phone</Label><Input {...register("phone")} />{errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}</div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div><Label>Password</Label><Input type="password" {...register("password")} />{errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}</div>
          <div><Label>Confirm</Label><Input type="password" {...register("confirm")} />{errors.confirm && <p className="text-xs text-destructive mt-1">{errors.confirm.message}</p>}</div>
        </div>
        <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-gradient-primary shadow-glow">Create account</Button>
        <p className="text-center text-sm text-muted-foreground">Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link></p>
      </form>
    </AuthShell>
  );
}
