import { links, practice } from "../content";

export function Footer() {
  return (
    <footer className="bg-blush-soft py-12">
      <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-serif text-3xl">{practice.name}</p>
          <p className="mt-1 text-[15px] text-ink-soft">Fachärztin für Frauenheilkunde und Geburtshilfe, 1030 Wien</p>
        </div>
        <nav aria-label="Fußzeile" className="flex flex-wrap gap-x-7 gap-y-1 text-[15px]">
          {links.map(([l, h]) => <a key={h} href={h} className="py-2 hover:text-berry">{l}</a>)}
        </nav>
      </div>
      <p className="wrap mt-8 text-sm text-ink-soft">Design-Demo mit Beispielinhalten. Keine offizielle Website der Ordination.</p>
    </footer>
  );
}
