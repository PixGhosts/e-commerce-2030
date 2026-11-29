import { animate, motion, useMotionValue, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

export const listV: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
export const itemV: Variants = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 18 } } };

export function Glass({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div variants={itemV} whileHover={{ y: -3 }} className={`glass deck-card h-full w-full flex flex-col p-6 md:p-8 ${className}`}>{children}</motion.div>;
}

export function CountUp({ value, staticValue = false }: { value: string; staticValue?: boolean }) {
  const mv = useMotionValue(0);
  const reduced = useReducedMotion();
  const [txt, setTxt] = useState(value);
  useEffect(() => {
    const raw = value.match(/\d[\d\s.,]*\d|\d/)?.[0];
    if (!raw || reduced || staticValue) { setTxt(value); return; }
    const fraction = raw.match(/[.,](\d{1,2})$/)?.[1];
    const decimals = fraction?.length ?? 0;
    const sep = decimals ? raw.charAt(raw.length - decimals - 1) : "";
    const integer = decimals ? raw.slice(0, raw.length - decimals - 1) : raw;
    const group = integer.match(/[\s.,]/)?.[0] ?? "";
    const target = Number(integer.replace(/[\s.,]/g, "") + (fraction ? "." + fraction : ""));
    mv.set(0);
    const unsub = mv.on("change", (n) => {
      const [i = "0", d] = n.toFixed(decimals).split(".");
      const grouped = group ? i.replace(/\B(?=(\d{3})+(?!\d))/g, group) : i;
      setTxt(value.replace(raw, grouped + (d ? sep + d : "")));
    });
    const animation = animate(mv, target, { duration: 1.1, ease: [0.16, 1, 0.3, 1] });
    return () => { animation.stop(); unsub(); };
  }, [value, mv, reduced, staticValue]);
  return <span className="tabular-nums">{staticValue ? value : txt}</span>;
}
