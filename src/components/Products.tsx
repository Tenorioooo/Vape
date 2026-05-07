import { Star, ShoppingBag } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";

const products = [
  { id: 1, name: "VAUR Nova X", flavor: "Ice Mint · Mango", puffs: "9000 puffs", price: 89.9, old: 119.9, rating: 4.9, reviews: 1284, badge: "Mais vendido", img: p1, glow: "var(--neon-purple)" },
  { id: 2, name: "VAUR Pro 2", flavor: "Recarregável", puffs: "Até 15000 puffs", price: 249.9, rating: 4.8, reviews: 642, badge: "Lançamento", img: p2, glow: "var(--neon-blue)" },
  { id: 3, name: "Essência Vault", flavor: "Tropical Burst · 30ml", puffs: "Premium Salt", price: 49.9, old: 69.9, rating: 4.9, reviews: 920, badge: "-30%", img: p3, glow: "var(--neon-green)" },
  { id: 4, name: "VAUR Kit Edge", flavor: "Edição Limitada", puffs: "Bateria 1500mAh", price: 329.9, rating: 5.0, reviews: 178, badge: "Limitado", img: p4, glow: "var(--neon-red)" },
];

export function Products() {
  const { add } = useCart();

  return (
    <section id="destaques" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Em destaque</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Os mais <span className="text-neon">desejados</span>
            </h2>
          </div>
          <a href="#" className="text-sm text-muted-foreground hover:text-primary transition">
            Ver tudo →
          </a>
        </div>

        <div id="lancamentos" className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((p) => (
            <Link
              to="/produto/$id"
              params={{ id: String(p.id) }}
              key={p.id}
              className="group relative glass rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500 block"
              style={{ ["--card-glow" as string]: p.glow }}
            >
              <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                   style={{ boxShadow: `0 0 40px ${p.glow}`, border: `1px solid ${p.glow}` }} />

              <div className="relative aspect-square overflow-hidden bg-secondary/40">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span
                  className="absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full backdrop-blur-md"
                  style={{ background: `${p.glow}30`, color: p.glow, border: `1px solid ${p.glow}60` }}
                >
                  {p.badge}
                </span>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    add({
                      productId: String(p.id),
                      name: p.name,
                      image: p.img,
                      price: p.price,
                      quantity: 1,
                    });
                  }}
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all hover:scale-110"
                  aria-label="Adicionar ao carrinho"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 md:p-5 space-y-2">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="w-3 h-3 fill-neon-green text-neon-green" />
                  <span className="text-foreground font-medium">{p.rating}</span>
                  <span>({p.reviews})</span>
                </div>
                <h3 className="font-display font-semibold text-base leading-tight">{p.name}</h3>
                <p className="text-xs text-muted-foreground">{p.flavor}</p>
                <p className="text-[11px] text-accent uppercase tracking-wider">{p.puffs}</p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-xl font-display font-bold text-gradient">
                    R$ {p.price.toFixed(2).replace(".", ",")}
                  </span>
                  {p.old && (
                    <span className="text-xs text-muted-foreground line-through">
                      R$ {p.old.toFixed(2).replace(".", ",")}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
