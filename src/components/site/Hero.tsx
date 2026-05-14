import { WHATSAPP_URL } from "./Header";

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-40 pb-20 md:pb-32 overflow-hidden">
      {/* soft background ornaments */}
      <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-sage/15 blur-3xl pointer-events-none" />
      <div className="absolute top-40 -left-40 w-[360px] h-[360px] rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <div className="container-prose relative z-10 text-center animate-[fade-up_0.9s_cubic-bezier(0.22,1,0.36,1)_both]">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-muted-foreground justify-center">
          <span className="w-6 h-px bg-gold" />
          Psicologia Clínica & Bem-estar
          <span className="w-6 h-px bg-gold" />
        </span>

        <h1 className="mt-8 text-4xl md:text-6xl lg:text-7xl leading-[1.08] text-foreground max-w-4xl mx-auto">
          Um espaço seguro para cuidar da sua{" "}
          <em className="not-italic text-sage">mente</em> e reencontrar
          equilíbrio.
        </h1>

        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Atendimento psicológico humanizado para adultos que desejam lidar
          melhor com ansiedade, emoções, autoestima e relacionamentos.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
          >
            Agendar conversa
          </a>
          <a
            href="#sobre"
            className="inline-flex items-center px-8 py-4 rounded-full border border-border text-foreground/85 text-sm font-medium transition-all duration-300 hover:border-sage hover:text-sage"
          >
            Conhecer a Dra. Laura
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground/80">
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" />
            CRP ativo: 06/000000
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Atendimento online e presencial
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sage/60" />
            Público adulto
          </span>
        </div>
      </div>
    </section>
  );
}
