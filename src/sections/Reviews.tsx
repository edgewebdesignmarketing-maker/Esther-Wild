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

export function Reviews() {
  const [start, setStart] = useState(0);
  const move = (d: number) => setStart((s) => (s + d + reviews.length) % reviews.length);
  const pair = [reviews[start], reviews[(start + 1) % reviews.length]];
  const arrow = "grid size-12 cursor-pointer place-items-center rounded-full bg-berry text-white transition hover:bg-berry-deep hover:shadow-lift lg:absolute lg:top-1/2 lg:-translate-y-1/2";
  return (
    <section id="bewertungen" className="section-y bg-blush">
      <div className="wrap">
        <div className="relative rounded-[40px] bg-white px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
          <div className="flex flex-col items-center text-center">
            <h2 className="title">Was Patientinnen sagen</h2>
            <div className="mt-7 flex items-center gap-3.5">
              <GoogleG className="size-9" />
              <span className="font-serif text-4xl leading-none">4,4</span>
              <span className="text-left"><Stars value={4.4} /><span className="block text-sm text-ink-soft">16 Google-Bewertungen</span></span>
            </div>
          </div>
          <div aria-live="polite" className="mt-16 lg:min-h-[19rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={start} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="grid lg:grid-cols-2">
                {pair.map((r, i) => (
                  <figure key={r.name} className={i ? "hidden border-l border-ink/15 pl-16 lg:flex lg:flex-col" : "flex flex-col lg:pr-16"}>
                    <blockquote>
                      <p className="font-serif text-[clamp(2rem,3vw,2.6rem)] leading-tight tracking-tight">„{r.lead}“</p>
                      {r.text !== r.lead && <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{r.text}</p>}
                    </blockquote>
                    <figcaption className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="font-semibold">{r.name}</span>
                      <span aria-hidden className="h-4 w-px bg-ink/30" />
                      <Stars value={5} />
                      <span className="flex items-center gap-1.5 text-sm text-ink-soft">{r.source === "Google" && <GoogleG className="size-4" />}{r.source}</span>
                    </figcaption>
                  </figure>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex justify-center gap-3 lg:mt-0">
            <button type="button" aria-label="Vorherige Bewertung" onClick={() => move(-1)} className={`${arrow} lg:-left-6`}><ArrowLeft className="size-5" /></button>
            <button type="button" aria-label="Nächste Bewertung" onClick={() => move(1)} className={`${arrow} lg:-right-6`}><ArrowRight className="size-5" /></button>
          </div>
          <div className="mt-10 flex justify-center"><FlowButton text="Alle Bewertungen lesen" href={practice.maps} variant="outline" external /></div>
        </div>
      </div>
    </section>
  );
}
