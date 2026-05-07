import { Link } from "@tanstack/react-router";
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useCart, formatBRL } from "@/lib/cart";
import { useEffect } from "react";

export function CartDrawer() {
  const { items, isOpen, close, remove, setQty, subtotal, count } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <div
        className={`fixed inset-0 z-[80] bg-background/80 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={close}
      />
      <aside
        className={`fixed top-0 right-0 z-[81] h-full w-full sm:w-[440px] glass border-l border-border/60 flex flex-col transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between px-6 py-5 border-b border-border/40">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-lg">
              Carrinho <span className="text-muted-foreground text-sm font-normal">({count})</span>
            </h2>
          </div>
          <button onClick={close} className="p-2 rounded-full hover:bg-secondary/60 transition" aria-label="Fechar">
            <X className="w-5 h-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-4">
            <div className="w-20 h-20 rounded-full glass flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold mb-1">Seu carrinho está vazio</p>
              <p className="text-sm text-muted-foreground">Explore os produtos e adicione seus favoritos.</p>
            </div>
            <button
              onClick={close}
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold px-6 py-3 rounded-full glow-purple hover:scale-105 transition"
            >
              Continuar comprando
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((it) => (
                <div key={it.key} className="flex gap-3 glass rounded-2xl p-3">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-secondary/40">
                    <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-semibold text-sm leading-tight truncate">{it.name}</h3>
                      <button onClick={() => remove(it.key)} className="text-muted-foreground hover:text-destructive transition" aria-label="Remover">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {it.flavor}{it.flavor && it.color ? " · " : ""}{it.color}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center bg-secondary/60 rounded-full">
                        <button onClick={() => setQty(it.key, it.quantity - 1)} className="w-7 h-7 flex items-center justify-center hover:text-primary transition">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold">{it.quantity}</span>
                        <button onClick={() => setQty(it.key, it.quantity + 1)} className="w-7 h-7 flex items-center justify-center hover:text-primary transition">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-display font-bold text-sm text-gradient">
                        {formatBRL(it.price * it.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <footer className="border-t border-border/40 px-6 py-5 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-display font-bold text-lg text-gradient">{formatBRL(subtotal)}</span>
              </div>
              <p className="text-xs text-muted-foreground">Frete e impostos calculados no checkout.</p>
              <Link
                to="/carrinho"
                onClick={close}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold py-3.5 rounded-full glow-purple hover:scale-[1.02] transition"
              >
                Finalizar compra
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button onClick={close} className="w-full text-sm text-muted-foreground hover:text-foreground transition">
                Continuar comprando
              </button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
