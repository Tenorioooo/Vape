import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

export function AgeGate() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("vaur-age-ok")) {
      setOpen(true);
    }
  }, []);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-xl flex items-center justify-center p-6 animate-fade-up">
      <div className="glass rounded-3xl max-w-md w-full p-8 text-center relative overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 rounded-full bg-primary/30 blur-3xl" />
        <Zap className="w-10 h-10 text-primary mx-auto mb-4 relative" />
        <h2 className="text-2xl font-bold mb-2 relative">Você tem 18 anos ou mais?</h2>
        <p className="text-sm text-muted-foreground mb-6 relative">
          Este site contém produtos para adultos. A venda é proibida para menores de 18 anos.
        </p>
        <div className="flex gap-3 relative">
          <button
            onClick={() => { localStorage.setItem("vaur-age-ok", "1"); setOpen(false); }}
            className="flex-1 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold py-3 rounded-full glow-purple hover:scale-[1.02] transition"
          >
            Sim, tenho 18+
          </button>
          <a
            href="https://www.google.com"
            className="flex-1 glass border border-border py-3 rounded-full font-medium hover:border-destructive/60 hover:text-destructive transition"
          >
            Sair
          </a>
        </div>
      </div>
    </div>
  );
}
