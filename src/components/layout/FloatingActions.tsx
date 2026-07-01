import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const [chat, setChat] = useState(false);

  useEffect(() => {
    const on = () => setVisible(window.scrollY > 400);
    on(); window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <AnimatePresence>
          {visible && (
            <motion.button
              initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="grid h-11 w-11 place-items-center rounded-full bg-card border shadow-card hover:shadow-glow transition"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
        <button
          onClick={() => setChat(c=>!c)}
          className="grid h-14 w-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow hover:scale-105 transition"
          aria-label="Chat support"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      </div>

      <AnimatePresence>
        {chat && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-6 z-40 w-80 rounded-3xl bg-card border shadow-glow overflow-hidden"
          >
            <div className="bg-gradient-primary text-primary-foreground p-4">
              <p className="font-semibold">BusEase Support</p>
              <p className="text-xs opacity-90">We usually reply in under a minute</p>
            </div>
            <div className="p-4 space-y-3 text-sm max-h-64 overflow-auto">
              <div className="rounded-2xl bg-muted p-3 max-w-[85%]">Hi 👋 How can we help you today?</div>
              <div className="rounded-2xl bg-primary/10 p-3 max-w-[85%] ml-auto">Looking for a bus to Pune tonight.</div>
              <div className="rounded-2xl bg-muted p-3 max-w-[85%]">Sure! Try our search page — we have 42 buses on that route today.</div>
            </div>
            <div className="border-t p-2 flex gap-2">
              <input placeholder="Type a message..." className="flex-1 bg-transparent px-3 py-2 text-sm outline-none" />
              <Button size="sm" className="bg-gradient-primary">Send</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
