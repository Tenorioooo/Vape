import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart, formatBRL } from "@/lib/cart";
import { createPixTransaction } from "@/actions/pix";
import { Copy, Check, QrCode, ArrowLeft, ShieldCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/pagamento")({
  component: PaymentPage,
});

const STEPS = ["Carrinho", "Pagamento", "Confirmação"];

function PaymentPage() {
  const { items, subtotal } = useCart();
  const navigate = useNavigate();
  
  // Total provisório para o Pix. Em um cenário real seria calculado via carrinho
  const total = subtotal; 

  const [formData, setFormData] = useState({
    name: "",
    cpf: "",
    email: "",
    phone: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [pixData, setPixData] = useState<{
    pix_code: string;
    pix_qr_code: string;
    expires_at?: string;
  } | null>(null);

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Se o carrinho estiver vazio e não houver PIX gerado, volta para o carrinho
    if (items.length === 0 && !pixData) {
      navigate({ to: "/carrinho" });
    }
  }, [items.length, pixData, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGeneratePix = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.cpf || !formData.email || !formData.phone) {
      toast.error("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    try {
      setIsLoading(true);
      const productNames = items.map(i => i.name).join(", ") || "Pedido VAUR";
      
      const response = await createPixTransaction({
        data: {
          name: formData.name,
          cpf: formData.cpf,
          email: formData.email,
          phone: formData.phone,
          amount: total,
          productName: productNames.substring(0, 255), // Limita tamanho da string
        }
      });

      if (response.status === "success") {
        setPixData({
          pix_code: response.pix_code,
          pix_qr_code: response.pix_qr_code,
          expires_at: response.expires_at,
        });
        toast.success("PIX gerado com sucesso!");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Ocorreu um erro ao gerar o PIX.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyPix = () => {
    if (pixData?.pix_code) {
      navigator.clipboard.writeText(pixData.pix_code);
      setCopied(true);
      toast.success("Código PIX copiado!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-4xl mx-auto px-6 pt-8 pb-20">
        <Link to="/carrinho" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Voltar ao carrinho
        </Link>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10">
          {STEPS.map((s, i) => {
            const isActive = i === 1 || (i === 2 && pixData);
            const isCompleted = (i === 0) || (i === 1 && pixData);
            
            return (
              <div key={s} className="flex items-center gap-2 sm:gap-4">
                <div className={`flex items-center gap-2 ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isCompleted || isActive ? "bg-gradient-to-br from-primary to-accent text-primary-foreground glow-purple" : "glass"
                  }`}>
                    {isCompleted && !isActive ? <Check className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">{s}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`w-6 sm:w-12 h-px transition-colors ${isCompleted ? "bg-primary" : "bg-border"}`} />}
              </div>
            );
          })}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          Finalizar <span className="text-neon">Pagamento</span>
        </h1>

        {!pixData ? (
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Payment Form */}
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-6 font-display">Dados Pessoais</h2>
              
              <form onSubmit={handleGeneratePix} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Nome Completo</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="João da Silva"
                    className="w-full bg-secondary/60 border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">CPF</label>
                  <input
                    type="text"
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleInputChange}
                    required
                    placeholder="000.000.000-00"
                    className="w-full bg-secondary/60 border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">E-mail</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="joao@exemplo.com"
                    className="w-full bg-secondary/60 border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Celular / WhatsApp</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="(11) 90000-0000"
                    className="w-full bg-secondary/60 border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition"
                  />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold py-3.5 rounded-full glow-purple hover:scale-[1.02] transition disabled:opacity-70 disabled:hover:scale-100"
                  >
                    {isLoading ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> Gerando PIX...</>
                    ) : (
                      <>Gerar PIX de {formatBRL(total)} <QrCode className="w-5 h-5" /></>
                    )}
                  </button>
                </div>
              </form>

              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-6">
                <ShieldCheck className="w-4 h-4 text-neon-green" />
                Seus dados estão protegidos.
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <aside className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="font-display font-bold text-lg mb-4">Resumo do Pedido</h3>
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {items.map((it) => (
                  <div key={it.key} className="flex gap-3 items-center">
                    <img src={it.image} alt={it.name} className="w-12 h-12 rounded-lg object-cover bg-secondary" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{it.name}</p>
                      <p className="text-xs text-muted-foreground">{it.quantity}x {formatBRL(it.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-border/40 pt-4 flex justify-between items-baseline">
                <span className="font-semibold text-muted-foreground">Total a pagar</span>
                <span className="font-display font-bold text-2xl text-gradient">{formatBRL(total)}</span>
              </div>
            </aside>
          </div>
        ) : (
          /* PIX Payment Display */
          <div className="max-w-2xl mx-auto glass rounded-3xl p-8 sm:p-12 text-center animate-in fade-in zoom-in duration-500">
            <div className="w-16 h-16 bg-neon-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-neon-green" />
            </div>
            
            <h2 className="text-2xl font-bold mb-2">Pedido realizado com sucesso!</h2>
            <p className="text-muted-foreground mb-8">
              Escaneie o QR Code abaixo com o aplicativo do seu banco para finalizar a compra de <strong className="text-foreground">{formatBRL(total)}</strong>.
            </p>

            <div className="bg-white p-4 rounded-2xl mx-auto w-64 h-64 mb-8 flex items-center justify-center shadow-lg">
              {pixData.pix_qr_code.includes("data:image") ? (
                <img src={pixData.pix_qr_code} alt="QR Code PIX" className="w-full h-full" />
              ) : (
                <img src={`data:image/png;base64,${pixData.pix_qr_code}`} alt="QR Code PIX" className="w-full h-full" />
              )}
            </div>

            <div className="bg-secondary/40 border border-border rounded-xl p-4 mb-6 break-all relative">
              <p className="text-xs text-muted-foreground font-mono text-left">{pixData.pix_code}</p>
            </div>

            <button 
              onClick={handleCopyPix}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold px-8 py-3.5 rounded-full glow-purple hover:scale-[1.02] transition"
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              {copied ? "Copiado!" : "Copiar código PIX"}
            </button>
            
            {pixData.expires_at && (
              <p className="text-xs text-muted-foreground mt-6">
                Este código expira em {new Date(pixData.expires_at).toLocaleString('pt-BR')}.
              </p>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
