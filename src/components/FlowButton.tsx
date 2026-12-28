import { ArrowRight } from "lucide-react";

// Based on https://21st.dev/@xubohuah/components/flow-button, recoloured for this site.
const styles = {
  primary: { box: "border-berry bg-berry text-white", arrow: "stroke-white", fill: "bg-ink" },
  outline: { box: "border-ink/40 bg-transparent text-ink hover:text-white", arrow: "stroke-ink group-hover:stroke-white", fill: "bg-berry" },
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
  const cls = `group relative inline-flex min-h-12 cursor-pointer items-center justify-center overflow-hidden rounded-[100px] border-[1.5px] px-8 py-3 text-[15px] font-medium whitespace-nowrap transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:rounded-[12px] hover:border-transparent hover:shadow-lift active:scale-[0.95] ${s.box} ${className}`;
  const arrow = `absolute z-[9] size-4 fill-none transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${s.arrow}`;
  const inner = (
    <>
      <ArrowRight aria-hidden className={`${arrow} left-[-25%] group-hover:left-4`} />
      <span className="relative z-[1] -translate-x-2 transition-all duration-[800ms] ease-out group-hover:translate-x-2">{text}</span>
      <span aria-hidden className={`absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:size-[640px] group-hover:opacity-100 ${s.fill}`} />
      <ArrowRight aria-hidden className={`${arrow} right-4 group-hover:right-[-25%]`} />
    </>
  );
  if (!href) return <button type="submit" className={cls}>{inner}</button>;
  return <a href={href} className={cls} {...(external && { target: "_blank", rel: "noreferrer" })}>{inner}</a>;
}
