import aboutImg from "@/assets/about-room.jpg";

const cards = [
  { title: "+8 anos", sub: "de experiência clínica" },
  { title: "Online & presencial", sub: "atendimento flexível" },
  { title: "Adultos", sub: "psicoterapia individual" },
  { title: "Humanizado", sub: "escuta acolhedora e ética" },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 md:py-32">
      <div className="container-prose grid lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-5 reveal">
          <div className="rounded-[1.75rem] overflow-hidden shadow-card border border-border/50">
            <img
              src={aboutImg}
              alt="Ambiente acolhedor de consultório"
              width={1024}
              height={1024}
              loading="lazy"
              className="w-full h-[420px] md:h-[520px] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 reveal">
          <span className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Sobre
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-tight">
            Sobre a Dra. Laura Mendes
          </h2>
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            Sou psicóloga clínica e atuo com uma escuta acolhedora, ética e
            individualizada. Meu objetivo é oferecer um espaço seguro para que
            você possa compreender melhor suas emoções, fortalecer sua autoestima
            e construir relações mais saudáveis.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {cards.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-border/60 bg-card px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-sage/40"
              >
                <p className="font-serif text-xl text-foreground">{c.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{c.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
