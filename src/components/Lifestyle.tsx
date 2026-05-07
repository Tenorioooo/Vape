import lifestyleImg from "@/assets/lifestyle.jpg";

export function Lifestyle() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={lifestyleImg} alt="" loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl space-y-7">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Lifestyle</p>
          <h2 className="text-5xl md:text-7xl font-bold leading-[0.95]">
            Experiência <span className="text-neon">premium</span><br />
            em cada puff.
          </h2>
          <p className="text-lg text-muted-foreground">
            Tecnologia, sabor e estilo. Dispositivos pensados para quem vive a noite,
            valoriza design e exige o melhor.
          </p>
          <div className="flex gap-6 pt-4">
            <div className="border-l-2 border-primary pl-4">
              <div className="font-display font-bold text-2xl text-gradient">Design</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Futurista</div>
            </div>
            <div className="border-l-2 border-accent pl-4">
              <div className="font-display font-bold text-2xl text-gradient">Sabor</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Premium</div>
            </div>
            <div className="border-l-2 border-neon-green pl-4">
              <div className="font-display font-bold text-2xl text-gradient">Bateria</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Duradoura</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
