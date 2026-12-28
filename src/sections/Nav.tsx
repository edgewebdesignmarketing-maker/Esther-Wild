import { Menu, X } from "lucide-react";
import { useState } from "react";
import { FlowButton } from "../components/FlowButton";
import { links, practice } from "../content";

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto max-w-[1000px] rounded-[32px] bg-white/85 shadow-lift backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between pr-2 pl-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <a href="#start" className="font-serif text-2xl tracking-tight">{practice.name}</a>
          <nav aria-label="Hauptmenü" className="hidden gap-7 text-[15px] lg:flex">
            {links.map(([label, href]) => <a key={href} href={href} className="py-2 transition-colors hover:text-berry">{label}</a>)}
          </nav>
          <div className="hidden justify-self-end lg:block"><FlowButton text="Termin anfragen" href="#termin" variant="outline" /></div>
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Menü schließen" : "Menü öffnen"} onClick={() => setOpen(!open)} className="grid size-12 cursor-pointer place-items-center rounded-full lg:hidden">
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobiles Menü" className="flex flex-col px-6 pb-6 lg:hidden" onClick={() => setOpen(false)}>
            {links.map(([label, href]) => <a key={href} href={href} className="py-3 font-serif text-3xl">{label}</a>)}
            <FlowButton text="Termin anfragen" href="#termin" className="mt-4 w-full" />
          </nav>
        )}
      </div>
    </header>
  );
}
