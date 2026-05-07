import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ChevronRight, Star, Heart, Share2, ShoppingBag, Zap, Battery,
  Wind, Droplet, Shield, Truck, RotateCcw, Minus, Plus, Check,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/lib/cart";
import img1 from "@/assets/product-1.jpg";
import img2 from "@/assets/product-1b.jpg";
import img3 from "@/assets/product-1c.jpg";
import img4 from "@/assets/product-2.jpg";

export const Route = createFileRoute("/produto/$id")({
  head: () => ({
    meta: [
      { title: "VAUR Nova X · Pod Premium 9000 puffs · VAUR" },
      { name: "description", content: "VAUR Nova X — pod descartável premium com 9000 puffs, bateria 1500mAh e sabores exclusivos. Tecnologia mesh coil e design futurista." },
    ],
  }),
  component: ProductPage,
});

const gallery = [img1, img2, img3, img4];

const flavors = [
  { name: "Ice Mint", color: "var(--neon-blue)" },
  { name: "Mango Tropical", color: "var(--neon-green)" },
  { name: "Berry Blast", color: "var(--neon-purple)" },
  { name: "Watermelon", color: "var(--neon-red)" },
];

const colors = [
  { name: "Midnight", hex: "#0d0d12" },
  { name: "Neon Purple", hex: "#a855f7" },
  { name: "Electric Blue", hex: "#3b82f6" },
  { name: "Glow Green", hex: "#22c55e" },
];

const specs = [
  { icon: Wind, label: "Puffs", value: "9000" },
  { icon: Battery, label: "Bateria", value: "1500mAh" },
  { icon: Droplet, label: "E-liquid", value: "18ml · 5%" },
  { icon: Zap, label: "Coil", value: "Mesh 1.0Ω" },
];

function ProductPage() {
  const { id } = Route.useParams();
  const { add, open: openCart } = useCart();
  const [active, setActive] = useState(0);
  const [flavor, setFlavor] = useState(0);
  const [color, setColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState({ on: false, x: 50, y: 50 });

  const stock = 23;
  const price = 89.9;
  const old = 119.9;

  const handleAdd = (buyNow = false) => {
    add({
      productId: id,
      name: "VAUR Nova X",
      image: gallery[0],
      price,
      flavor: flavors[flavor].name,
      color: colors[color].name,
      quantity: qty,
    });
    if (buyNow) openCart();
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-6 pt-8 pb-20">
        {/* breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground transition">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <a href="#" className="hover:text-foreground transition">Pods Descartáveis</a>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">VAUR Nova X</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* GALLERY */}
          <div className="space-y-4">
            <div
              className="relative aspect-square glass rounded-3xl overflow-hidden cursor-zoom-in group"
              onMouseEnter={() => setZoom((z) => ({ ...z, on: true }))}
              onMouseLeave={() => setZoom((z) => ({ ...z, on: false }))}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setZoom({
                  on: true,
                  x: ((e.clientX - r.left) / r.width) * 100,
                  y: ((e.clientY - r.top) / r.height) * 100,
                });
              }}
            >
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
              <img
                src={gallery[active]}
                alt="VAUR Nova X"
                className="w-full h-full object-cover transition-transform duration-300"
                style={{
                  transform: zoom.on ? "scale(1.8)" : "scale(1)",
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                }}
              />
              <span className="absolute top-4 left-4 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full bg-primary/20 text-primary border border-primary/40 backdrop-blur-md">
                Mais vendido
              </span>
              <div className="absolute top-4 right-4 flex gap-2">
                <button className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-primary transition" aria-label="Favoritar">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-primary transition" aria-label="Compartilhar">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`relative aspect-square rounded-xl overflow-hidden border transition-all ${
                    active === i
                      ? "border-primary glow-purple"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <img src={g} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* INFO */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-accent mb-3">
                <span>VAUR</span>
                <span className="opacity-40">·</span>
                <span>Pod Descartável</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3">
                VAUR <span className="text-neon">Nova X</span>
              </h1>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-neon-green text-neon-green" />
                  ))}
                  <span className="ml-1 font-medium">4.9</span>
                </div>
                <a href="#reviews" className="text-muted-foreground hover:text-foreground transition">
                  1.284 avaliações
                </a>
                <span className="flex items-center gap-1.5 text-neon-green text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                  Em estoque
                </span>
              </div>
            </div>

            {/* PRICE */}
            <div className="glass rounded-2xl p-5">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-4xl font-display font-bold text-gradient">
                  R$ {price.toFixed(2).replace(".", ",")}
                </span>
                <span className="text-base text-muted-foreground line-through">
                  R$ {old.toFixed(2).replace(".", ",")}
                </span>
                <span className="text-xs font-bold text-neon-green bg-neon-green/15 px-2 py-1 rounded">
                  -25%
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                ou 3x de R$ {(price / 3).toFixed(2).replace(".", ",")} sem juros · 5% off no PIX
              </p>
            </div>

            {/* FLAVOR */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Sabor</span>
                <span className="text-xs text-muted-foreground">{flavors[flavor].name}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {flavors.map((f, i) => (
                  <button
                    key={f.name}
                    onClick={() => setFlavor(i)}
                    className={`relative px-4 py-3 rounded-xl text-sm transition-all border ${
                      flavor === i
                        ? "border-transparent text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                    style={
                      flavor === i
                        ? { background: `${f.color}20`, borderColor: f.color, boxShadow: `0 0 20px ${f.color}50` }
                        : undefined
                    }
                  >
                    <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ background: f.color }} />
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            {/* COLOR */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Cor</span>
                <span className="text-xs text-muted-foreground">{colors[color].name}</span>
              </div>
              <div className="flex gap-3">
                {colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(i)}
                    aria-label={c.name}
                    className={`relative w-11 h-11 rounded-full transition-all ${
                      color === i ? "ring-2 ring-offset-2 ring-offset-background ring-primary scale-110" : "hover:scale-105"
                    }`}
                    style={{ background: c.hex, boxShadow: `0 0 15px ${c.hex}60` }}
                  >
                    {color === i && (
                      <Check className="w-4 h-4 text-white absolute inset-0 m-auto drop-shadow" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* QTY + STOCK */}
            <div className="flex items-center gap-4">
              <div className="flex items-center glass rounded-full">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center hover:text-primary transition">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(Math.min(stock, qty + 1))} className="w-10 h-10 flex items-center justify-center hover:text-primary transition">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs text-muted-foreground">
                <span className="text-neon-red font-semibold">Restam {stock} unidades</span> · alta procura
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => handleAdd(true)} className="flex-1 group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold px-7 py-4 rounded-full overflow-hidden glow-purple hover:scale-[1.02] transition-all">
                <ShoppingBag className="w-4 h-4" />
                Comprar agora
              </button>
              <button onClick={() => handleAdd(false)} className="flex-1 inline-flex items-center justify-center gap-2 glass border border-border px-7 py-4 rounded-full font-medium hover:border-primary/60 hover:text-primary transition">
                Adicionar ao Carrinho
              </button>
            </div>

            {/* trust strip */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Truck, label: "Envio em 24h" },
                { icon: Shield, label: "Original" },
                { icon: RotateCcw, label: "Troca grátis" },
              ].map((t) => {
                const I = t.icon;
                return (
                  <div key={t.label} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <I className="w-4 h-4 text-primary" />
                    {t.label}
                  </div>
                );
              })}
            </div>

            {/* SPECS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
              {specs.map((s) => {
                const I = s.icon;
                return (
                  <div key={s.label} className="glass rounded-xl p-4 text-center hover:border-primary/40 transition">
                    <I className="w-5 h-5 mx-auto mb-2 text-primary" />
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</div>
                    <div className="font-display font-bold text-sm mt-0.5">{s.value}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* DESCRIPTION */}
        <section className="mt-20 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">
              Tecnologia que <span className="text-neon">redefine</span> o vape.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              O VAUR Nova X traz o que há de mais avançado em pods descartáveis: bateria de
              longa duração, mesh coil de alta performance e um design ergonômico premium
              feito para acompanhar seu estilo. Sabor consistente do primeiro ao último puff.
            </p>
            <ul className="space-y-3">
              {[
                "Mesh coil de última geração para sabor mais intenso",
                "Bateria 1500mAh com até 3 dias de uso intenso",
                "Indicador LED de bateria e nível de líquido",
                "Acabamento premium em alumínio fosco",
                "Compatível com USB-C de carregamento rápido",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <Check className="w-4 h-4 text-neon-green mt-0.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-2xl p-8 space-y-4">
            <h3 className="font-display font-bold text-lg">Diferenciais</h3>
            {[
              { l: "Intensidade", v: "Suave · Forte" },
              { l: "Duração média", v: "3 dias" },
              { l: "Garantia", v: "30 dias" },
              { l: "Origem", v: "Importado" },
            ].map((d) => (
              <div key={d.l} className="flex justify-between items-center pb-3 border-b border-border/40 last:border-0">
                <span className="text-sm text-muted-foreground">{d.l}</span>
                <span className="text-sm font-semibold">{d.v}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
