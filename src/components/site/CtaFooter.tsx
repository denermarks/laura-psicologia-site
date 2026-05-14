import { WHATSAPP_URL } from "./Header";

export function FinalCta() {
  return (
    <section id="contato" className="py-24 md:py-32">
      <div className="container-prose">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-primary text-primary-foreground px-8 md:px-16 py-16 md:py-24 text-center">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sage/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative">
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold">
              Próximo passo
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl lg:text-6xl leading-[1.08] max-w-3xl mx-auto">
              Comece sua jornada de cuidado emocional.
            </h2>
            <p className="mt-6 text-primary-foreground/75 max-w-xl mx-auto">
              Dê o primeiro passo para cuidar da sua saúde emocional com
              acolhimento, ética e profissionalismo.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center px-8 py-4 rounded-full bg-gold text-primary text-sm font-medium shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
            >
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-14">
      <div className="container-prose grid md:grid-cols-3 gap-10 text-sm">
        <div>
          <p className="font-serif text-xl">Dra. Laura Mendes</p>
          <p className="mt-2 text-muted-foreground">Psicologia Clínica</p>
          <p className="mt-1 text-muted-foreground">CRP 06/000000</p>
          <p className="mt-1 text-muted-foreground">
            Atendimento online e presencial — São Paulo, SP
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Navegação
          </p>
          <ul className="mt-4 space-y-2 text-foreground/80">
            <li><a href="#sobre" className="hover:text-sage transition-colors">Sobre</a></li>
            <li><a href="#especialidades" className="hover:text-sage transition-colors">Especialidades</a></li>
            <li><a href="#duvidas" className="hover:text-sage transition-colors">Dúvidas</a></li>
            <li><a href="#contato" className="hover:text-sage transition-colors">Contato</a></li>
            <li><a href="#" className="hover:text-sage transition-colors">Política de Privacidade</a></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-sage">
            Contato
          </p>
          <ul className="mt-4 space-y-2 text-foreground/80">
            <li>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="hover:text-sage transition-colors">
                WhatsApp
              </a>
            </li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-sage transition-colors">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-prose mt-12 pt-6 border-t border-border/60 text-xs text-muted-foreground flex flex-wrap justify-between gap-4">
        <span>© {new Date().getFullYear()} Dra. Laura Mendes. Todos os direitos reservados.</span>
        <span>Feito com cuidado.</span>
      </div>
    </footer>
  );
}
