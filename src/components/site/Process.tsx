const steps = [
  {
    n: "01",
    title: "Primeiro contato",
    desc: "Você entra em contato pelo WhatsApp para verificar disponibilidade e alinhar dúvidas iniciais.",
  },
  {
    n: "02",
    title: "Sessão inicial",
    desc: "Na primeira conversa, entendemos sua demanda, sua história e os objetivos do processo terapêutico.",
  },
  {
    n: "03",
    title: "Acompanhamento",
    desc: "As sessões acontecem de forma contínua, respeitando seu tempo, sua individualidade e suas necessidades.",
  },
];

export default function Process() {
  return (
    <section id="processo" className="py-24 md:py-32">
      <div className="container-prose">
        <div className="max-w-2xl reveal">
          <span className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Processo
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-tight">
            Como funciona o acompanhamento
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6 md:gap-8 relative">
          <div className="hidden md:block absolute top-7 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="reveal relative bg-card rounded-2xl border border-border/60 p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-background border border-gold/40 grid place-items-center font-serif text-gold">
                {s.n}
              </div>
              <h3 className="mt-5 text-xl font-serif">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
