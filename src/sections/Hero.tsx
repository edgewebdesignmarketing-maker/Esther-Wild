import woman from "../assets/schwangere-frau.webp";
import door from "../assets/ordination-tuer.webp";
import { FlowButton } from "../components/FlowButton";
import { GoogleG, Stars } from "../components/Google";
import { practice } from "../content";

const stats = [
  ["25+", "Jahre Erfahrung"],
  ["1.200+", "begleitete Geburten"],
  ["24 h", "bis zur Antwort"],
];

export function Hero() {
  return (
    <section id="start" className="relative bg-blush">
      <div className="relative mx-auto max-w-[1600px] lg:flex lg:flex-col lg:justify-center lg:min-h-[min(56vw,900px)]">
        <div className="relative z-10 px-5 pt-32 lg:mx-auto lg:flex lg:w-[42%] lg:max-w-[660px] lg:flex-col lg:items-center lg:px-0 lg:pt-28 lg:pb-12 lg:text-center">
          <a href="#bewertungen" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm">
            <GoogleG className="size-4" />
            <span className="font-semibold">4,4</span>
            <Stars value={4.4} className="size-3.5" />
            <span className="text-ink-soft">16 Bewertungen</span>
          </a>
          <h1 className="mt-5 text-[clamp(3.1rem,13.5vw,5.5rem)] leading-[0.95] lg:text-[clamp(3.4rem,5.9vw,6rem)]">
            Ihre Frauenärztin in <span className="whitespace-nowrap">Wien<span className="-mx-[0.06em]">-</span>Landstraße</span>
          </h1>
          <p className="mt-6 max-w-[27rem] text-lg leading-relaxed text-ink-soft">
            Vorsorge, Schwangerschaft und gynäkologische Behandlung. In Ruhe erklärt, im 3. Bezirk.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
            <FlowButton text="Termin anfragen" href="#termin" />
            <FlowButton text={`Anrufen: ${practice.phone}`} href={practice.phoneHref} variant="outline" />
          </div>
          <dl className="mt-12 grid w-full max-w-[34rem] grid-cols-3 lg:max-xl:max-w-[21rem]">
            {stats.map(([value, label], i) => (
              <div key={label} className={`flex flex-col-reverse justify-end gap-2 px-2 text-center ${i ? "border-l border-dotted border-ink/40" : ""}`}>
                <dt className="text-sm leading-snug text-ink-soft">{label}</dt>
                <dd className="font-serif text-[2rem] leading-none">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mt-10 flex items-end px-5 lg:static lg:mt-0 lg:block lg:p-0">
          <img src={door} width={556} height={810} alt="Eingang zur Ordination in der Hintzerstraße 10 mit dem Schild von Dr. Esther Wild"
            className="relative z-10 -mb-5 w-[36%] rounded-card object-cover sm:w-[30%] lg:absolute lg:-bottom-5 lg:left-[3%] lg:mb-0 lg:w-[21%]" />
          <img src={woman} width={627} height={872} alt="Schwangere Frau sitzt lächelnd im Schneidersitz und hält ihren Bauch"
            className="-mr-5 ml-auto w-[66%] max-w-[400px] lg:absolute lg:right-[0.5%] lg:bottom-0 lg:mr-0 lg:w-[31%] lg:max-w-none" />
        </div>
      </div>
    </section>
  );
}
