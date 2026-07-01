import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "./login";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — BusEase" }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const [step, setStep] = useState<1|2|3>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  return (
    <AuthShell title="Reset your password" subtitle="We'll get you back in, quickly.">
      {step === 1 && (
        <form onSubmit={(e)=>{e.preventDefault(); if(!email) return; toast.success("OTP sent to email"); setStep(2);}} className="space-y-4">
          <div><Label>Email</Label><Input type="email" required value={email} onChange={e=>setEmail(e.target.value)} /></div>
          <Button type="submit" className="w-full rounded-full bg-gradient-primary shadow-glow">Send OTP</Button>
          <p className="text-center text-sm text-muted-foreground"><Link to="/login" className="text-primary hover:underline">Back to login</Link></p>
        </form>
      )}
      {step === 2 && (
        <form onSubmit={(e)=>{e.preventDefault(); if(otp.length !== 6) { toast.error("Enter 6-digit OTP"); return; } setStep(3);}} className="space-y-4">
          <p className="text-sm text-muted-foreground">Enter the 6-digit OTP sent to {email}</p>
          <div className="flex justify-center">
            <InputOTP maxLength={6} value={otp} onChange={setOtp}>
              <InputOTPGroup>
                {[0,1,2,3,4,5].map(i => <InputOTPSlot key={i} index={i} />)}
              </InputOTPGroup>
            </InputOTP>
          </div>
          <Button type="submit" className="w-full rounded-full bg-gradient-primary shadow-glow">Verify OTP</Button>
        </form>
      )}
      {step === 3 && (
        <form onSubmit={(e)=>{e.preventDefault(); toast.success("Password updated!");}} className="space-y-4">
          <div><Label>New password</Label><Input type="password" required minLength={6} /></div>
          <div><Label>Confirm password</Label><Input type="password" required minLength={6} /></div>
          <Button type="submit" className="w-full rounded-full bg-gradient-primary shadow-glow">Update password</Button>
          <p className="text-center text-sm"><Link to="/login" className="text-primary hover:underline">Back to login</Link></p>
        </form>
      )}
    </AuthShell>
  );
}
