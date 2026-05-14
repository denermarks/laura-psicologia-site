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
  {
    quote: "A Dra. Laura é extremamente profissional e empática. Recomendo muito!",
    name: "J. P.",
  },
  {
    quote: "Minha vida mudou completamente depois que comecei as sessões.",
    name: "R. T.",
  },
  {
    quote: "O ambiente é calmo e acolhedor, me sinto muito à vontade.",
    name: "S. M.",
  },
  {
    quote: "Profissional incrível, me ajudou a passar por um momento difícil.",
    name: "G. B.",
  },
  {
    quote: "Encontrei paz e clareza nas sessões. Gratidão eterna!",
    name: "F. L.",
  },
];

export default function Testimonials() {
  // Double the items for seamless loop
  const displayItems = [...items, ...items];

  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <div className="container-prose mb-14">
        <div className="max-w-2xl reveal">
          <span className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Depoimentos
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-tight">
            Quem viveu o processo
          </h2>
        </div>
      </div>

      <div className="relative">
        {/* Gradient overlays for smooth fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee pause-on-hover flex gap-6 px-6">
          {displayItems.map((t, i) => (
            <figure
              key={`${t.name}-${i}`}
              className="flex-shrink-0 w-[300px] md:w-[400px] rounded-2xl border border-border/60 bg-card p-7 md:p-8 transition-all duration-300 hover:shadow-card"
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
