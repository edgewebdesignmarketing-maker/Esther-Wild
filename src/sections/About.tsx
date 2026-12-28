import belly from "../assets/babybauch.webp";
import { TextReveal } from "../components/TextReveal";

const facts = [
  ["Fachgebiet", "Frauenheilkunde und Geburtshilfe"],
  ["Sprachen", "Deutsch und Englisch"],
  ["Ordination", "Parterre, Tür 7, nur mit Termin"],
];

export function About() {
  return (
    <section id="ueber-mich" className="bg-white">
      <TextReveal text="Ich nehme mir Zeit, höre zu und erkläre jeden Befund so, dass keine Frage offen bleibt." />
      <div className="wrap grid items-center gap-12 pb-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24 lg:pb-36">
        <img src={belly} width={420} height={500} loading="lazy" alt="Hand auf einem Babybauch, Schwarz-Weiß-Aufnahme" className="aspect-[5/6] w-full max-w-[420px] rounded-t-[200px] rounded-b-card object-cover md:justify-self-end" />
        <div className="max-w-[34rem]">
          <h3 className="text-[clamp(2.2rem,3.6vw,3.25rem)] leading-none">Dr. Esther Wild, Frauenärztin im 3. Bezirk</h3>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-soft">
            <p>Viele Patientinnen kommen seit Jahren in meine Ordination in der Hintzerstraße. Manche habe ich durch zwei oder drei Schwangerschaften begleitet.</p>
            <p>Ein Besuch bei der Frauenärztin ist für viele unangenehm. Deshalb sage ich vor jedem Schritt, was ich mache und warum. Sie bestimmen das Tempo.</p>
          </div>
          <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4 text-[15px]"><dt className="text-ink-soft">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
