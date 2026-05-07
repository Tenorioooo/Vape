import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { Products } from "@/components/Products";
import { Lifestyle } from "@/components/Lifestyle";
import { Benefits } from "@/components/Benefits";
import { Footer } from "@/components/Footer";
import { AgeGate } from "@/components/AgeGate";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VAUR · Cigarros Eletrônicos Premium · Pods, Essências e Kits Vape" },
      { name: "description", content: "Loja premium de cigarros eletrônicos, pods descartáveis, essências e acessórios vape. Tecnologia, sabor e estilo. Frete rápido e compra discreta. +18." },
      { property: "og:title", content: "VAUR · O futuro do vape chegou" },
      { property: "og:description", content: "Pods premium, essências exclusivas e dispositivos que redefinem a experiência vape." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <AgeGate />
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Categories />
        <Products />
        <Lifestyle />
      </main>
      <Footer />
    </div>
  );
}
