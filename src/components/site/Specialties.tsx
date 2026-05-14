import { Heart, Sparkles, Users, Compass, Wind, Sunrise } from "lucide-react";

const items = [
  {
    icon: Wind,
    title: "Ansiedade",
    desc: "Apoio para compreender gatilhos, reduzir sobrecarga emocional e desenvolver estratégias mais saudáveis para lidar com a rotina.",
  },
  {
    icon: Heart,
    title: "Autoestima",
    desc: "Um caminho para fortalecer sua autoimagem, reconhecer seu valor e cultivar uma relação mais gentil consigo.",
  },
  {
    icon: Users,
    title: "Relacionamentos",
    desc: "Acolhimento para revisitar padrões afetivos, melhorar a comunicação e construir vínculos mais conscientes.",
  },
  {
    icon: Compass,
    title: "Autoconhecimento",
    desc: "Espaço para explorar sua história, ressignificar experiências e ampliar a clareza sobre quem você é.",
  },
  {
    icon: Sparkles,
    title: "Estresse emocional",
    desc: "Ferramentas para regular o esgotamento, reorganizar prioridades e recuperar leveza no dia a dia.",
  },
  {
    icon: Sunrise,
    title: "Transições de vida",
    desc: "Suporte em momentos de mudança — carreira, maternidade, perdas — para atravessar com mais consciência.",
  },
];

export default function Specialties() {
  return (
    <section id="especialidades" className="py-24 md:py-32 bg-sand/40">
      <div className="container-prose">
        <div className="max-w-2xl reveal">
          <span className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Especialidades
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-tight">
            Áreas de atuação
          </h2>
          <p className="mt-5 text-muted-foreground">
            Cada processo é único. Conheça algumas das demandas mais frequentes
            no consultório.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <article
              key={it.title}
              className="reveal group rounded-2xl border border-border/60 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-sage/40"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="w-11 h-11 rounded-xl bg-sage/15 grid place-items-center text-sage transition-colors group-hover:bg-sage group-hover:text-primary-foreground">
                <it.icon className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <h3 className="mt-5 text-xl font-serif">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {it.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
