import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useEffect } from "react";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  phone: z.string().regex(/^\d{10}$/, "10-digit number"),
  emergency: z.string().regex(/^\d{10}$/, "10-digit number"),
  boarding: z.string().min(1, "Required"),
  dropping: z.string().min(1, "Required"),
  passengers: z.array(z.object({
    name: z.string().trim().min(2, "Name too short").max(60),
    age: z.coerce.number().min(1).max(120),
    gender: z.enum(["Male","Female","Other"]),
    seat: z.string(),
  })).min(1),
});
type FormData = z.infer<typeof schema>;

export const Route = createFileRoute("/passenger")({
  head: () => ({ meta: [{ title: "Passenger details — BusEase" }] }),
  component: PassengerPage,
});

function PassengerPage() {
  const { current, setCurrent, user } = useApp();
  const navigate = useNavigate();

  const { register, control, handleSubmit, formState: { errors, isSubmitting }, watch, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: user?.email ?? "",
      phone: "", emergency: "",
      boarding: current.bus?.boardingPoints[0] ?? "",
      dropping: current.bus?.droppingPoints[0] ?? "",
      passengers: current.passengers.length ? current.passengers : [{ name:"", age: 25, gender:"Male", seat: current.seats[0] ?? "1A" }],
    },
  });
  const { fields } = useFieldArray({ control, name: "passengers" });

  useEffect(() => {
    if (!current.bus || current.seats.length === 0) {
      toast.error("Please select seats first");
      navigate({ to: "/book" });
    }
  }, [current.bus, current.seats, navigate]);

  const onSubmit = (d: FormData) => {
    setCurrent({
      passengers: d.passengers.map((p, i) => ({ ...p, seat: current.seats[i] })),
      boardingPoint: d.boarding, droppingPoint: d.dropping,
    });
    navigate({ to: "/payment" });
  };

  if (!current.bus) return null;

  return (
    <section className="py-8">
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="text-2xl sm:text-3xl font-bold">Passenger details</h1>
        <p className="text-muted-foreground mt-1">Enter details as per government ID.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-6">
          {fields.map((f, i) => (
            <Card key={f.id} className="rounded-3xl">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-semibold">Passenger {i+1}</p>
                  <span className="text-xs rounded-full bg-primary/10 text-primary px-3 py-1 font-medium">Seat {current.seats[i]}</span>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <Label>Full name</Label>
                    <Input {...register(`passengers.${i}.name` as const)} placeholder="John Doe" />
                    {errors.passengers?.[i]?.name && <p className="text-xs text-destructive mt-1">{errors.passengers[i]?.name?.message}</p>}
                  </div>
                  <div>
                    <Label>Age</Label>
                    <Input type="number" {...register(`passengers.${i}.age` as const)} />
                  </div>
                  <div>
                    <Label>Gender</Label>
                    <Select value={watch(`passengers.${i}.gender`)} onValueChange={(v)=>setValue(`passengers.${i}.gender`, v as any)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="rounded-3xl">
            <CardContent className="p-5 grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Email</Label>
                <Input type="email" {...register("email")} placeholder="you@email.com" />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <Label>Phone</Label>
                <Input {...register("phone")} placeholder="9876543210" />
                {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <Label>Emergency contact</Label>
                <Input {...register("emergency")} placeholder="9876543210" />
                {errors.emergency && <p className="text-xs text-destructive mt-1">{errors.emergency.message}</p>}
              </div>
              <div />
              <div>
                <Label>Boarding point</Label>
                <Select defaultValue={current.bus.boardingPoints[0]} onValueChange={(v)=>setValue("boarding", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{current.bus.boardingPoints.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Dropping point</Label>
                <Select defaultValue={current.bus.droppingPoints[0]} onValueChange={(v)=>setValue("dropping", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{current.bus.droppingPoints.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-3 justify-end">
            <Button type="button" variant="outline" className="rounded-full" onClick={()=>navigate({ to: -1 as any })}>Back</Button>
            <Button type="submit" disabled={isSubmitting} className="rounded-full bg-gradient-primary shadow-glow">
              Proceed to payment
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
