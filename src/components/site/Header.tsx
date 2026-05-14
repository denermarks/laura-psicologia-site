import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#processo", label: "Processo" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

const WHATSAPP_URL =
  "https://wa.me/5511999999999?text=" +
  encodeURIComponent(
    "Olá, Dra. Laura. Gostaria de saber mais sobre os atendimentos e disponibilidade de horários."
  );

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="container-prose flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-serif text-xl md:text-2xl tracking-tight">
            Laura Mendes
          </span>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Psicologia
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-foreground/75 hover:text-foreground transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
        >
          Agendar conversa
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
          className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 border-t border-border/60" : "max-h-0"
        } bg-background/95 backdrop-blur-md`}
      >
        <div className="container-prose py-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base text-foreground/80 py-1"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex justify-center items-center px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium"
          >
            Agendar conversa
          </a>
        </div>
      </div>
    </header>
  );
}

export { WHATSAPP_URL };
