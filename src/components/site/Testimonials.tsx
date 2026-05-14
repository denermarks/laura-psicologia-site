const items = [
  {
    quote: "Me senti acolhida desde o primeiro contato.",
    name: "M. A.",
  },
  {
    quote: "O processo me ajudou a compreender melhor minhas emoções.",
    name: "C. R.",
  },
  {
    quote: "Encontrei um espaço seguro para falar sobre questões difíceis.",
    name: "L. S.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-prose">
        <div className="max-w-2xl reveal">
          <span className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Depoimentos
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-tight">
            Quem viveu o processo
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <figure
              key={t.name}
              className="reveal rounded-2xl border border-border/60 bg-card p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="font-serif text-4xl text-gold leading-none">
                “
              </span>
              <blockquote className="mt-2 text-foreground/85 leading-relaxed">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.22em] text-muted-foreground">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
