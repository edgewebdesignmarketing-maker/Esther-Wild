import { ArrowUpRight } from "lucide-react";

const services = [
  { title: "Vorsorge & Kontrolle", items: ["Jährliche Kontrolluntersuchung", "Krebsabstrich (PAP) und HPV-Test", "Brustuntersuchung", "Ultraschall"], card: "bg-white", dot: "bg-berry", num: "text-berry" },
  { title: "Schwangerschaft & Geburt", items: ["Eltern-Kind-Pass-Untersuchungen", "Ultraschall in der Schwangerschaft", "Vorbereitung auf die Geburt", "Kontrolle nach der Geburt"], card: "bg-berry text-white", dot: "bg-white", num: "" },
  { title: "Beratung & Behandlung", items: ["Verhütung und Kinderwunsch", "Zyklus- und Regelbeschwerden", "Wechseljahre und Hormone", "Infektionen und akute Beschwerden"], card: "bg-ink text-white", dot: "bg-white", num: "" },
];

export function Services() {
  return (
    <section id="leistungen" className="section-y lg:pt-56">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="title max-w-[13ch]">Frauenheilkunde & Geburtshilfe in 1030 Wien</h2>
            <p className="mt-5 max-w-[30rem] text-[17px] leading-relaxed text-ink-soft">Von der ersten Kontrolle bis zu den Wechseljahren bleibt eine Ärztin für Sie zuständig.</p>
          </div>
          <a href="#termin" className="group inline-flex items-center gap-2 self-start font-serif text-3xl transition-colors hover:text-berry lg:self-auto">
            Termin anfragen
            <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-7 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
        <ol className="mt-14 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {services.map((s, i) => (
            <li key={s.title} className={`flex min-h-[27rem] flex-col rounded-card p-8 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift lg:min-h-[32rem] ${s.card}`}>
              <span aria-hidden className={`font-serif text-7xl leading-none ${s.num}`}>{i + 1}</span>
              <h3 className="mt-10 max-w-[10ch] text-[clamp(2.4rem,3.4vw,3.1rem)] leading-none">{s.title}</h3>
              <ul className="mt-auto space-y-2 pt-10 text-[15px]">
                {s.items.map((t) => <li key={t} className="flex gap-3"><span aria-hidden className={`mt-2 size-1.5 shrink-0 rounded-full ${s.dot}`} />{t}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
