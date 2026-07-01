import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FAQS } from "@/data/mockData";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQs — BusEase" }] }),
  component: FaqPage,
});

function FaqPage() {
  const [q, setQ] = useState("");
  const list = FAQS.filter(f => !q || f.q.toLowerCase().includes(q.toLowerCase()) || f.a.toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="py-10">
      <div className="mx-auto max-w-3xl px-4">
        <h1 className="text-3xl sm:text-4xl font-bold">Frequently asked <span className="gradient-text">questions</span></h1>
        <p className="text-muted-foreground mt-1">Everything you need to know before your trip.</p>

        <div className="mt-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9 rounded-full" placeholder="Search FAQs..." value={q} onChange={e=>setQ(e.target.value)} />
        </div>

        <Accordion type="single" collapsible className="mt-6 space-y-2">
          {list.map((f, i) => (
            <AccordionItem key={i} value={`i${i}`} className="rounded-2xl border bg-card px-4">
              <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
