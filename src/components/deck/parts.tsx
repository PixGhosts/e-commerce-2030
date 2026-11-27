import { animate, motion, useMotionValue, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

export const listV: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
export const itemV: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 140, damping: 20 } } };

export function Glass({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div variants={itemV} whileHover={{ y: -3 }} className={`glass p-5 lg:p-6 ${className}`}>{children}</motion.div>;
}

export function CountUp({ value }: { value: string }) {
  const mv = useMotionValue(0);
  const reduced = useReducedMotion();
  const [txt, setTxt] = useState(value);
  useEffect(() => {
    const raw = value.match(/\d[\d\s.,]*\d|\d/)?.[0];
    if (!raw || reduced) { setTxt(value); return; }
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
  }, [value, mv, reduced]);
  return <span className="tabular-nums"><span className="screen-only">{txt}</span><span className="print-number">{value}</span></span>;
}
