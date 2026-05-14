import { useState } from "react";
import { Plus } from "lucide-react";

const items = [
  {
    q: "Como funciona a primeira sessão?",
    a: "É um momento de escuta inicial. Conversamos sobre o que te trouxe à terapia, sua história e o que você gostaria de cuidar nesse processo.",
  },
  {
    q: "O atendimento pode ser online?",
    a: "Sim. Os atendimentos podem ser realizados de forma online, com a mesma seriedade e cuidado do formato presencial.",
  },
  {
    q: "Qual a duração das sessões?",
    a: "Cada sessão tem cerca de 50 minutos, com frequência geralmente semanal — adaptada à sua demanda.",
  },
  {
    q: "Você atende convênio?",
    a: "No momento o atendimento é particular. É possível emitir recibo para reembolso conforme as regras do seu plano.",
  },
  {
    q: "Como faço para agendar?",
    a: "O contato pode ser feito pelo WhatsApp. Respondo pessoalmente para alinhar disponibilidade e dúvidas iniciais.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="duvidas" className="py-24 md:py-32 bg-sand/40">
      <div className="container-prose grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 reveal">
          <span className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Dúvidas
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl leading-tight">
            Perguntas frequentes
          </h2>
          <p className="mt-5 text-muted-foreground">
            Algumas respostas para te ajudar antes do primeiro contato.
          </p>
        </div>

        <div className="lg:col-span-8 reveal">
          <ul className="divide-y divide-border/70 border-y border-border/70">
            {items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={it.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                  >
                    <span className="font-serif text-lg md:text-xl text-foreground">
                      {it.q}
                    </span>
                    <Plus
                      className={`w-5 h-5 text-sage transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-6"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden text-muted-foreground leading-relaxed max-w-2xl">
                      {it.a}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
