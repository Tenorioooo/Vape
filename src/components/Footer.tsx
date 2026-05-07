import { Zap, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative pt-20 pb-10 px-6 border-t border-border/40 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Newsletter */}
        <div className="glass rounded-3xl p-8 md:p-12 mb-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-2">
              Entre na <span className="text-neon">VAUR Club</span>
            </h3>
            <p className="text-muted-foreground">
              Lançamentos, drops exclusivos e -10% no primeiro pedido.
            </p>
          </div>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="seu@email.com"
              className="flex-1 bg-secondary/60 border border-border rounded-full px-5 py-3 outline-none focus:border-primary transition placeholder:text-muted-foreground"
            />
            <button className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold px-6 py-3 rounded-full glow-purple hover:scale-105 transition">
              Assinar
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-primary" />
              <span className="font-display font-bold text-lg">VAUR<span className="text-neon">.</span></span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs mb-4">
              O futuro do vape. Tecnologia, sabor e estilo para quem busca o melhor.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Youtube].map((I, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full glass flex items-center justify-center hover:text-primary hover:border-primary/60 transition">
                  <I className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Loja", links: ["Pods", "Essências", "Kits", "Acessórios"] },
            { title: "Ajuda", links: ["Atendimento", "Frete", "Trocas", "FAQ"] },
            { title: "Legal", links: ["Privacidade", "Termos", "Cookies", "Idade +18"] },
          ].map((c) => (
            <div key={c.title}>
              <h4 className="font-semibold text-sm mb-4">{c.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-foreground transition">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2026 VAUR. Venda proibida para menores de 18 anos.</p>
          <div className="flex gap-3 opacity-70">
            <span className="px-2 py-1 glass rounded">PIX</span>
            <span className="px-2 py-1 glass rounded">Visa</span>
            <span className="px-2 py-1 glass rounded">Master</span>
            <span className="px-2 py-1 glass rounded">Boleto</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
