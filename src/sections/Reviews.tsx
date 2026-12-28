import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { FlowButton } from "../components/FlowButton";
import { GoogleG, Stars } from "../components/Google";
import { practice } from "../content";

// Echte Bewertungen aus dem Google-Profil und von DocFinder.
const reviews = [
  { lead: "Kompetent und herzlich", text: "Ich bin sehr, sehr zufrieden gewesen. Dr. Wild ist kompetent und herzlich.", name: "Theater Direktion", source: "Google" },
  { lead: "Keine Fragen unbeantwortet", text: "Frau Dr. Wild ist eine sehr sympathische, sehr kompetente und sehr einfühlsame Ärztin. Sie nimmt sich viel Zeit und erklärt in einer klaren und verständlichen Sprache! Es bleiben keine Fragen unbeantwortet, daher sehr zu empfehlen!", name: "Anonym", source: "DocFinder" },
  { lead: "Super", text: "Super", name: "Murat Coskun", source: "Google" },
];

// Lange Bewertungen stehen zu zweit, eine sehr kurze bekommt die Seite für sich.
const pages = [reviews.slice(0, 2), reviews.slice(2)];

export function Reviews() {
  const [page, setPage] = useState(0);
  const move = (d: number) => setPage((p) => (p + d + pages.length) % pages.length);
  const shown = pages[page];
  const single = shown.length === 1;
  const arrow = "grid size-12 cursor-pointer place-items-center rounded-full bg-berry text-white transition hover:bg-berry-deep hover:shadow-lift absolute top-1/2 -translate-y-1/2";
  return (
    <section id="bewertungen" className="section-y bg-blush">
      <div className="wrap">
        <div className="relative rounded-[40px] bg-white px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
          <div className="flex flex-col items-center text-center">
            <h2 className="title">Was Patientinnen sagen</h2>
            <div className="mt-7 flex items-center gap-3">
              <GoogleG className="size-9" />
              <span className="font-serif text-4xl leading-none">4,4</span>
              <span className="text-left"><Stars value={4.4} /><span className="block text-sm text-ink-soft">16 Google-Bewertungen</span></span>
            </div>
          </div>
          {/* Phones and tablets list every review, desktop pages through them. */}
          <div className="mt-16 divide-y divide-ink/15 lg:hidden">
            {reviews.map((r) => <Review key={r.name} {...r} className="py-12 first:pt-0 last:pb-0" />)}
          </div>
          <div aria-live="polite" className="mt-16 hidden min-h-[19rem] lg:block">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={page} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }} className={single ? "flex min-h-[19rem] items-center justify-center" : "grid grid-cols-2"}>
                {shown.map((r, i) => <Review key={r.name} {...r} large={single} className={single ? "items-center text-center" : i ? "border-l border-ink/15 pl-16" : "pr-16"} />)}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="hidden lg:block">
            <button type="button" aria-label="Vorherige Bewertung" onClick={() => move(-1)} className={`${arrow} -left-6`}><ArrowLeft className="size-5" /></button>
            <button type="button" aria-label="Nächste Bewertung" onClick={() => move(1)} className={`${arrow} -right-6`}><ArrowRight className="size-5" /></button>
          </div>
          <div className="mt-10 flex justify-center"><FlowButton text="Alle Bewertungen lesen" href={practice.maps} variant="outline" external /></div>
        </div>
      </div>
    </section>
  );
}

type ReviewProps = (typeof reviews)[number] & { large?: boolean; className?: string };

function Review({ lead, text, name, source, large, className = "" }: ReviewProps) {
  return (
    <figure className={`flex flex-col ${className}`}>
      <blockquote>
        <p className={`font-serif leading-tight tracking-tight ${large ? "text-[clamp(4rem,8vw,7rem)]" : "text-[clamp(2rem,3vw,2.6rem)]"}`}>„{lead}“</p>
        {text !== lead && <p className="mt-5 text-lg leading-relaxed text-ink-soft">{text}</p>}
      </blockquote>
      <figcaption className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-[15px] font-semibold">{name}</span>
        <span aria-hidden className="h-4 w-px bg-ink/30" />
        <Stars value={5} />
        <span className="flex items-center gap-2 text-sm text-ink-soft">{source === "Google" && <GoogleG className="size-4" />}{source}</span>
      </figcaption>
    </figure>
  );
}
