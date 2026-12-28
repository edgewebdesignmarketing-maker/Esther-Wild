import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

// Based on https://21st.dev/@reuno-ui/components/text-scroll-animation
export function TextScroll({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const chars = text.split("");
  const center = Math.floor(chars.length / 2);
  return (
    <h2 ref={ref} className="text-center text-[clamp(3.25rem,11.5vw,11rem)] leading-none text-berry" style={{ perspective: "500px" }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="whitespace-nowrap">
        {chars.map((c, i) => <Char key={i} char={c} distance={i - center} progress={scrollYProgress} />)}
      </span>
    </h2>
  );
}

function Char({ char, distance, progress }: { char: string; distance: number; progress: MotionValue<number> }) {
  const reduced = useReducedMotion();
  const from = reduced ? 0 : distance * 50;
  const x = useTransform(progress, [0, 1], [from, 0]);
  const rotateX = useTransform(progress, [0, 1], [from, 0]);
  return <motion.span className={`inline-block ${char === " " ? "w-[0.22em]" : ""}`} style={{ x, rotateX }}>{char}</motion.span>;
}
