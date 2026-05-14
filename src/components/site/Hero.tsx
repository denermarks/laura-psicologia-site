import heroImg from "@/assets/hero-laura.jpg";
import { WHATSAPP_URL } from "./Header";

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden">
      {/* soft background ornaments */}
      <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-sage/15 blur-3xl pointer-events-none" />
      <div className="absolute top-40 -left-40 w-[360px] h-[360px] rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <div className="container-prose grid lg:grid-cols-12 gap-12 lg:gap-16 items-center relative">
        <div className="lg:col-span-6 animate-[fade-up_0.9s_cubic-bezier(0.22,1,0.36,1)_both]">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            <span className="w-6 h-px bg-gold" />
            Psicologia Clínica & Bem-estar
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-foreground">
            Um espaço seguro para cuidar da sua{" "}
            <em className="not-italic text-sage">mente</em> e reencontrar
            equilíbrio.
          </h1>

          <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Atendimento psicológico humanizado para adultos que desejam lidar
            melhor com ansiedade, emoções, autoestima e relacionamentos.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
            >
              Agendar conversa
            </a>
            <a
              href="#processo"
              className="inline-flex items-center px-7 py-3.5 rounded-full border border-border text-foreground/85 text-sm font-medium transition-all duration-300 hover:border-sage hover:text-sage"
            >
              Conhecer abordagem
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sage" />
              CRP ativo: 06/000000
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              Atendimento online e presencial
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 relative animate-[scale-in_1s_ease-out_both]">
          <div className="absolute -inset-4 md:-inset-6 rounded-[2rem] bg-gradient-to-br from-sage/25 via-transparent to-gold/15 blur-2xl" />
          <div className="relative rounded-[1.75rem] overflow-hidden shadow-soft border border-border/60 bg-card">
            <img
              src={heroImg}
              alt="Dra. Laura Mendes em consultório"
              width={1024}
              height={1280}
              className="w-full h-[460px] md:h-[600px] object-cover"
            />
          </div>
          <div className="hidden md:flex absolute -bottom-6 -left-6 bg-card border border-border/60 rounded-2xl px-5 py-4 shadow-card items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sage/20 grid place-items-center">
              <span className="font-serif text-sage text-lg">+8</span>
            </div>
            <div>
              <p className="text-sm font-medium leading-tight">Anos de experiência</p>
              <p className="text-xs text-muted-foreground">Psicoterapia para adultos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
