import { Check } from "lucide-react";

const items = [
  "Escuta sem julgamentos",
  "Sigilo e ética profissional",
  "Atendimento humanizado",
  "Clareza sobre seus padrões emocionais",
  "Apoio para decisões e relações",
  "Mais consciência sobre si",
];

export default function Benefits() {
  return (
    <section className="py-24 md:py-32 bg-sand/40">
      <div className="container-prose grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 reveal">
          <span className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Benefícios
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-tight">
            O que você encontra nesse espaço
          </h2>
          <p className="mt-5 text-muted-foreground max-w-md">
            Um ambiente seguro, ético e cuidadoso para que cada passo do seu
            processo aconteça no seu tempo.
          </p>
        </div>

        <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
          {items.map((it, i) => (
            <li
              key={it}
              className="reveal flex items-start gap-3 rounded-xl bg-card border border-border/60 px-5 py-4 transition-all duration-300 hover:border-sage/40 hover:-translate-y-0.5"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <span className="mt-0.5 w-6 h-6 rounded-full bg-sage/15 grid place-items-center text-sage shrink-0">
                <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
              </span>
              <span className="text-sm md:text-[15px] text-foreground/85">
                {it}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
