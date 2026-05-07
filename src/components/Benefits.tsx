import { Truck, ShieldCheck, Lock, Headphones, EyeOff } from "lucide-react";

const benefits = [
  { icon: Truck, title: "Envio Rápido", desc: "Despacho em 24h para todo o Brasil" },
  { icon: ShieldCheck, title: "100% Originais", desc: "Produtos lacrados, marcas oficiais" },
  { icon: Lock, title: "Pagamento Seguro", desc: "PIX, cartão e criptografia ponta-a-ponta" },
  { icon: Headphones, title: "Suporte Vape", desc: "Atendimento especializado 7 dias" },
  { icon: EyeOff, title: "Compra Discreta", desc: "Embalagem neutra e sem identificação" },
];

export function Benefits() {
  return (
    <section className="py-20 px-6 border-y border-border/40">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6">
        {benefits.map((b) => {
          const Icon = b.icon;
          return (
            <div key={b.title} className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 rounded-xl glass flex items-center justify-center mb-3 group-hover:border-primary/60 group-hover:text-primary transition">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-sm">{b.title}</h4>
              <p className="text-xs text-muted-foreground mt-1">{b.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
