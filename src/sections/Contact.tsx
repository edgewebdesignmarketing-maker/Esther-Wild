import { useState } from "react";
import { FlowButton } from "../components/FlowButton";
import { TextScroll } from "../components/TextScroll";
import { practice } from "../content";

const field = "mt-2 block min-h-12 w-full rounded-2xl bg-paper px-4 py-3 text-base text-ink ring-1 ring-ink/15 focus:ring-2 focus:ring-berry focus:outline-none";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="section-y overflow-x-clip">
      <div className="wrap">
        <TextScroll text="Gut aufgehoben." />
        <div id="termin" className="mt-16 grid gap-12 rounded-[40px] bg-berry p-6 text-white sm:p-10 lg:mt-24 lg:grid-cols-2 lg:gap-20 lg:p-14">
          <div className="flex flex-col">
            <h2 className="title">Termin bei Ihrer Frauenärztin in 1030 Wien</h2>
            <a href={practice.phoneHref} className="mt-8 self-start font-serif text-4xl underline decoration-white/40 decoration-1 underline-offset-8 transition-colors hover:decoration-white">{practice.phone}</a>
            <dl className="mt-10 grid gap-8 text-[15px] leading-relaxed sm:grid-cols-2 lg:mt-auto lg:max-xl:grid-cols-1 lg:pt-12">
              <div>
                <dt className="font-semibold">Adresse</dt>
                <dd className="mt-2">{practice.street}<br />{practice.city}<br /><a href={practice.maps} target="_blank" rel="noreferrer" className="underline underline-offset-4">Route planen</a></dd>
              </div>
              <div>
                <dt className="font-semibold">Ordinationszeiten</dt>
                {practice.hours.map(([d, h]) => <dd key={d} className="mt-2 flex justify-between gap-4"><span>{d}</span><span className="whitespace-nowrap tabular-nums">{h}</span></dd>)}
              </div>
            </dl>
          </div>
          {/* Demo: Das Formular sendet nichts. */}
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-card bg-white p-6 text-ink sm:p-8">
            <h3 className="text-3xl">Termin anfragen</h3>
            <div className="mt-6 space-y-5 text-sm font-medium">
              <label className="block">Name<input required autoComplete="name" className={field} /></label>
              <label className="block">Telefon<input required type="tel" autoComplete="tel" className={field} /></label>
              <label className="block">Worum geht es?
                <select className={field}><option>Vorsorge & Kontrolle</option><option>Schwangerschaft</option><option>Beratung & Behandlung</option></select>
              </label>
            </div>
            <div className="mt-7 grid"><FlowButton text="Termin anfragen" /></div>
            <p role="status" className="mt-4 min-h-10 text-sm text-ink-soft">{sent ? "Das ist eine Design-Demo. Es wurde nichts gesendet." : "Im Notfall rufen Sie bitte die Rettung unter 144."}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
