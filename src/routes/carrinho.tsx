import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, Truck, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart, formatBRL } from "@/lib/cart";
import { useState } from "react";

export const Route = createFileRoute("/carrinho")({
  head: () => ({
    meta: [
      { title: "Carrinho · VAUR" },
      { name: "description", content: "Revise seus produtos e finalize sua compra na VAUR." },
    ],
  }),
  component: CartPage,
});

const STEPS = ["Carrinho", "Pagamento", "Confirmação"];

function CartPage() {
  const { items, subtotal, setQty, remove } = useCart();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState<{ code: string; off: number } | null>(null);
  const [cep, setCep] = useState("");
  const [shipping, setShipping] = useState<number | null>(null);

  const discount = applied ? subtotal * applied.off : 0;
  const ship = shipping ?? 0;
  const total = Math.max(0, subtotal - discount) + ship;

  const applyCoupon = () => {
    const c = coupon.trim().toUpperCase();
    if (c === "VAUR10") setApplied({ code: c, off: 0.1 });
    else if (c === "NEON20") setApplied({ code: c, off: 0.2 });
    else setApplied(null);
  };

  const calcShip = () => {
    if (cep.replace(/\D/g, "").length === 8) {
      setShipping(subtotal > 200 ? 0 : 19.9);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-6 pt-8 pb-20">
        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 sm:gap-4">
              <div className={`flex items-center gap-2 ${i === 0 ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  i === 0 ? "bg-gradient-to-br from-primary to-accent text-primary-foreground glow-purple" : "glass"
                }`}>
                  {i + 1}
                </div>
                <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className="w-6 sm:w-12 h-px bg-border" />}
            </div>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-8">
          Seu <span className="text-neon">carrinho</span>
        </h1>

        {items.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center max-w-lg mx-auto">
            <div className="w-20 h-20 rounded-full glass mx-auto flex items-center justify-center mb-6">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-bold mb-2">Carrinho vazio</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Você ainda não adicionou nenhum produto. Que tal explorar nossos lançamentos?
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold px-7 py-3.5 rounded-full glow-purple hover:scale-[1.02] transition"
            >
              Explorar produtos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((it) => (
                <div key={it.key} className="glass rounded-2xl p-4 flex gap-4">
                  <Link to="/produto/$id" params={{ id: it.productId }} className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0 bg-secondary/40">
                    <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex justify-between gap-2">
                      <div className="min-w-0">
                        <Link to="/produto/$id" params={{ id: it.productId }} className="font-display font-semibold hover:text-primary transition truncate block">
                          {it.name}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-1">
                          {it.flavor}{it.flavor && it.color ? " · " : ""}{it.color}
                        </p>
                      </div>
                      <button onClick={() => remove(it.key)} className="text-muted-foreground hover:text-destructive transition flex-shrink-0" aria-label="Remover">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between pt-3">
                      <div className="flex items-center bg-secondary/60 rounded-full">
                        <button onClick={() => setQty(it.key, it.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:text-primary transition">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{it.quantity}</span>
                        <button onClick={() => setQty(it.key, it.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:text-primary transition">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-right">
                        <div className="font-display font-bold text-lg text-gradient">{formatBRL(it.price * it.quantity)}</div>
                        <div className="text-xs text-muted-foreground">{formatBRL(it.price)} / un</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Shipping */}
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Truck className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold">Calcular frete</span>
                </div>
                <div className="flex gap-2">
                  <input
                    value={cep}
                    onChange={(e) => setCep(e.target.value)}
                    placeholder="00000-000"
                    className="flex-1 bg-secondary/60 border border-border rounded-full px-4 py-2.5 text-sm outline-none focus:border-primary transition"
                  />
                  <button onClick={calcShip} className="px-5 py-2.5 rounded-full glass border border-border hover:border-primary/60 hover:text-primary text-sm font-medium transition">
                    Calcular
                  </button>
                </div>
                {shipping !== null && (
                  <p className="text-xs text-muted-foreground mt-3">
                    {shipping === 0 ? (
                      <span className="text-neon-green font-semibold">✓ Frete grátis · entrega em 3-5 dias úteis</span>
                    ) : (
                      <>Sedex: <span className="text-foreground font-semibold">{formatBRL(shipping)}</span> · 3-5 dias úteis</>
                    )}
                  </p>
                )}
              </div>
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-24 self-start space-y-4">
              <div className="glass rounded-2xl p-6 space-y-4">
                <h3 className="font-display font-bold text-lg">Resumo do pedido</h3>

                {/* Coupon */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Tag className="w-4 h-4 text-primary" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Cupom</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="VAUR10"
                      className="flex-1 bg-secondary/60 border border-border rounded-full px-4 py-2 text-sm outline-none focus:border-primary transition"
                    />
                    <button onClick={applyCoupon} className="px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 text-sm font-medium transition">
                      Aplicar
                    </button>
                  </div>
                  {applied && (
                    <p className="text-xs text-neon-green mt-2">
                      ✓ Cupom <strong>{applied.code}</strong> · {applied.off * 100}% off
                    </p>
                  )}
                </div>

                <div className="border-t border-border/40 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatBRL(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-neon-green">
                      <span>Desconto</span>
                      <span>−{formatBRL(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Frete</span>
                    <span>{shipping === null ? "—" : shipping === 0 ? "Grátis" : formatBRL(shipping)}</span>
                  </div>
                </div>

                <div className="border-t border-border/40 pt-4 flex justify-between items-baseline">
                  <span className="font-semibold">Total</span>
                  <span className="font-display font-bold text-2xl text-gradient">{formatBRL(total)}</span>
                </div>
                <p className="text-xs text-muted-foreground -mt-2">
                  ou 3x de {formatBRL(total / 3)} sem juros
                </p>

                <Link to="/pagamento" className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold py-3.5 rounded-full glow-purple hover:scale-[1.02] transition">
                  Ir para o pagamento <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
                  <ShieldCheck className="w-4 h-4 text-neon-green" />
                  Pagamento 100% seguro · PIX, cartão e boleto
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
