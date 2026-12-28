import { ArrowRight } from "lucide-react";

// Based on https://21st.dev/@xubohuah/components/flow-button, recoloured for this site.
const styles = {
  primary: { box: "border-berry bg-berry text-white hover:border-ink", arrow: "stroke-white", fill: "bg-ink" },
  outline: { box: "border-ink/40 bg-transparent text-ink hover:border-berry hover:text-white", arrow: "stroke-ink group-hover:stroke-white", fill: "bg-berry" },
};

type Props = {
  text: string;
  href?: string;
  variant?: keyof typeof styles;
  className?: string;
  external?: boolean;
};

export function FlowButton({ text, href, variant = "primary", className = "", external }: Props) {
  const s = styles[variant];
  const cls = `group relative inline-flex min-h-12 cursor-pointer items-center justify-center overflow-hidden rounded-[24px] border px-8 py-3 text-[15px] font-medium whitespace-nowrap transition-[translate,scale,border-radius,border-color,box-shadow,color] duration-500 ease-out-soft hover:-translate-y-0.5 hover:rounded-[12px] hover:shadow-lift active:scale-[0.98] ${s.box} ${className}`;
  const arrow = `absolute z-[9] size-4 fill-none transition-[translate,stroke] duration-500 ease-out-soft ${s.arrow}`;
  const inner = (
    <>
      <ArrowRight aria-hidden className={`${arrow} left-4 -translate-x-10 group-hover:translate-x-0`} />
      <span className="relative z-[1] -translate-x-2 transition-[translate] duration-500 ease-out-soft group-hover:translate-x-2">{text}</span>
      <span aria-hidden className={`absolute top-1/2 left-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2 scale-[0.02] rounded-full opacity-0 transition-[scale,opacity] duration-500 ease-out-soft group-hover:scale-100 group-hover:opacity-100 ${s.fill}`} />
      <ArrowRight aria-hidden className={`${arrow} right-4 group-hover:translate-x-10`} />
    </>
  );
  if (!href) return <button type="submit" className={cls}>{inner}</button>;
  return <a href={href} className={cls} {...(external && { target: "_blank", rel: "noreferrer" })}>{inner}</a>;
}
