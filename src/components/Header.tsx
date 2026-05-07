import { useEffect, useState } from "react";
import { Search, User, Heart, ShoppingBag, Menu, X, Zap } from "lucide-react";
import { useCart } from "@/lib/cart";

const nav = [
  { label: "Lançamentos", href: "#lancamentos" },
  { label: "Pods", href: "#categorias" },
  { label: "Essências", href: "#categorias" },
  { label: "Kits", href: "#destaques" },
  { label: "Acessórios", href: "#categorias" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, open: openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="w-full bg-secondary/60 border-b border-border/50 text-[11px] tracking-widest uppercase text-muted-foreground py-2 text-center">
        <span className="text-neon-red font-semibold">⚠ +18</span>
        <span className="mx-2 opacity-60">·</span>
        Venda proibida para menores de 18 anos
        <span className="mx-2 opacity-60">·</span>
        Frete expresso em todo o Brasil
      </div>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass shadow-[0_8px_30px_rgba(0,0,0,0.4)]" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative">
              <Zap className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" strokeWidth={2.5} />
              <div className="absolute inset-0 blur-md bg-primary/60 -z-10 group-hover:bg-primary transition" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              VAUR<span className="text-neon">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            {nav.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className="relative text-muted-foreground hover:text-foreground transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-gradient-to-r after:from-primary after:to-accent hover:after:w-full after:transition-all after:duration-300"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-1 glass rounded-full px-4 py-2 w-64">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              placeholder="Buscar produtos..."
              className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex items-center gap-1">
            <button className="hidden md:inline-flex p-2 rounded-full hover:bg-secondary/60 transition" aria-label="Conta">
              <User className="w-5 h-5" />
            </button>
            <button className="hidden md:inline-flex p-2 rounded-full hover:bg-secondary/60 transition" aria-label="Favoritos">
              <Heart className="w-5 h-5" />
            </button>
            <button onClick={openCart} className="relative p-2 rounded-full hover:bg-secondary/60 transition group" aria-label="Carrinho">
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-br from-primary to-accent text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center text-primary-foreground shadow-[0_0_10px_var(--neon-purple)] animate-fade-up">
                  {count}
                </span>
              )}
            </button>
            <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden glass border-t border-border/40 px-6 py-4 flex flex-col gap-4 animate-fade-up">
            {nav.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="text-sm py-1">
                {n.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
