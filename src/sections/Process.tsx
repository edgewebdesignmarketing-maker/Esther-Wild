const steps = [
  ["Termin anfragen", "Online oder telefonisch. Sagen Sie kurz dazu, worum es geht."],
  ["Bestätigung", "Sie bekommen einen Termin und hören, was Sie mitbringen sollen."],
  ["Untersuchung", "Zuerst das Gespräch, dann die Untersuchung in Ihrem Tempo."],
  ["Befund & Nachsorge", "Wir gehen die Ergebnisse durch und planen den nächsten Schritt."],
];

export function Process() {
  return (
    <section id="ablauf" className="section-y">
      <div className="wrap">
        <h2 className="title max-w-[16ch]">So läuft Ihr Besuch bei der Frauenärztin ab</h2>
        <ol className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden className="absolute top-6 bottom-24 left-6 w-px bg-berry/30 lg:right-[calc(25%-3rem)] lg:bottom-auto lg:h-px lg:w-auto" />
          {steps.map(([title, text], i) => (
            <li key={title} className="relative grid grid-cols-[3rem_1fr] gap-5 lg:block">
              <span aria-hidden className="grid size-12 place-items-center rounded-full bg-blush font-serif text-2xl text-berry-deep ring-8 ring-paper">{i + 1}</span>
              <div className="lg:mt-7">
                <h3 className="text-[1.9rem] leading-tight">{title}</h3>
                <p className="mt-2 max-w-[17rem] text-[15px] leading-relaxed text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
