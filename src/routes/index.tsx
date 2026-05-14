import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Specialties from "@/components/site/Specialties";
import Process from "@/components/site/Process";
import Benefits from "@/components/site/Benefits";
import Testimonials from "@/components/site/Testimonials";
import Faq from "@/components/site/Faq";
import { FinalCta, Footer } from "@/components/site/CtaFooter";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dra. Laura Mendes — Psicóloga Clínica | Psicoterapia para adultos" },
      {
        name: "description",
        content:
          "Psicoterapia humanizada para adultos: ansiedade, autoestima, relacionamentos e autoconhecimento. Atendimento online e presencial em São Paulo.",
      },
      { property: "og:title", content: "Dra. Laura Mendes — Psicóloga Clínica" },
      {
        property: "og:description",
        content:
          "Um espaço seguro para cuidar da sua mente e reencontrar equilíbrio.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <main className="bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Specialties />
      <Process />
      <Benefits />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}
