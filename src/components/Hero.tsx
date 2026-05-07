import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-vape.jpg";

export function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY * 0.3);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative min-h-[92vh] overflow-hidden flex items-center">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translateY(${y}px) scale(1.1)`,
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      <div className="absolute inset-0 -z-10 grid-bg opacity-40" />

      {/* floating glow blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-primary/30 blur-3xl animate-glow-pulse -z-10" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-accent/25 blur-3xl animate-glow-pulse -z-10" style={{ animationDelay: "1.5s" }} />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-10 items-center py-20">
        <div className="space-y-7 animate-fade-up">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-neon-green" />
            Nova coleção · 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[0.95]">
            O futuro do <br />
            <span className="text-neon">vape</span> chegou.
          </h1>
          <p className="text-lg text-muted-foreground max-w-md">
            Tecnologia, sabor e estilo em cada puff. Pods premium, essências exclusivas
            e dispositivos que redefinem a experiência.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold px-7 py-3.5 rounded-full overflow-hidden glow-purple hover:scale-[1.03] transition-all">
              <span className="relative z-10">Explorar Produtos</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="inline-flex items-center gap-2 glass border border-border/60 px-7 py-3.5 rounded-full font-medium hover:border-primary/60 hover:text-primary transition">
              Conheça os Lançamentos
            </button>
          </div>

          <div className="flex items-center gap-6 pt-6">
            {[
              { n: "150K+", l: "Clientes" },
              { n: "4.9★", l: "Avaliação" },
              { n: "24h", l: "Envio" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-display font-bold text-gradient">{s.n}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:block relative h-[500px]">
          <div className="absolute inset-0 animate-float">
            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-primary/40 to-accent/40 blur-3xl animate-glow-pulse" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground tracking-widest uppercase animate-bounce">
        Scroll
      </div>
    </section>
  );
}
