import { Battery, Droplet, Package, Plug, Wind, Zap } from "lucide-react";

const categories = [
  { name: "Pods Descartáveis", icon: Wind, color: "from-primary to-accent", count: "120+ produtos" },
  { name: "Pods Recarregáveis", icon: Battery, color: "from-accent to-neon-green", count: "80+ produtos" },
  { name: "Essências", icon: Droplet, color: "from-neon-green to-primary", count: "200+ sabores" },
  { name: "Kits Vape", icon: Package, color: "from-primary to-neon-red", count: "45+ kits" },
  { name: "Acessórios", icon: Zap, color: "from-accent to-primary", count: "60+ itens" },
  { name: "Carregadores", icon: Plug, color: "from-neon-green to-accent", count: "30+ modelos" },
];

export function Categories() {
  return (
    <section id="categorias" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Categorias</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Encontre seu <span className="text-neon">estilo</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Explore o catálogo completo organizado para você descobrir o produto ideal.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <a
                href="#"
                key={cat.name}
                className="group relative overflow-hidden rounded-2xl glass p-6 md:p-8 hover:border-primary/60 transition-all duration-500 hover:-translate-y-1"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} p-[1px] mb-5 group-hover:scale-110 transition-transform`}>
                  <div className="w-full h-full bg-card rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                </div>
                <h3 className="font-display font-semibold text-lg mb-1">{cat.name}</h3>
                <p className="text-xs text-muted-foreground">{cat.count}</p>
                <div className="absolute bottom-4 right-4 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all">
                  Ver →
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
