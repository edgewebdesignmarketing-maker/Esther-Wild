import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

// Based on https://21st.dev/@dillionverma/components/text-reveal
export function TextReveal({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.35", "end end"] });
  const words = text.split(" ");
  return (
    <div ref={ref} className="h-[170vh] motion-reduce:h-auto">
      <div className="sticky top-0 flex h-screen items-center motion-reduce:static motion-reduce:h-auto motion-reduce:py-24">
        <h2 className="wrap max-w-[1120px] text-center text-[clamp(2.3rem,5.2vw,4.75rem)] leading-[1.08]">
          <span className="sr-only">{text}</span>
          <span aria-hidden>
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[(i / words.length) * 0.8, ((i + 1) / words.length) * 0.8]}>{w}</Word>
            ))}
          </span>
        </h2>
      </div>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const reduced = useReducedMotion();
  return <><motion.span style={{ opacity: reduced ? 1 : opacity }}>{children}</motion.span>{" "}</>;
}
