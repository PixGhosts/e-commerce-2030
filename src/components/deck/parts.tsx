import { animate, motion, useMotionValue, type Variants } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

export const listV: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } };
export const itemV: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 140, damping: 18 } },
};

export function Glass({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={itemV} whileHover={{ y: -6, scale: 1.02 }} whileTap={{ y: -6, scale: 1.02 }} className={`glass p-5 lg:p-6 ${className}`}>
      {children}
    </motion.div>
  );
}

export function CountUp({ value }: { value: string }) {
  const m = value.match(/\d[\d\s.,]*\d|\d/);
  const mv = useMotionValue(0);
  const [txt, setTxt] = useState(m ? value.replace(m[0], "0") : value);
  useEffect(() => {
    if (!m) return;
    const raw = m[0];
    const dec = raw.match(/[.,](\d{1,2})$/);
    const decSep = dec ? raw[raw.length - dec[1]!.length - 1]! : "";
    const intPart = dec ? raw.slice(0, raw.length - dec[1]!.length - 1) : raw;
    const group = intPart.match(/[\s.,]/)?.[0] ?? "";
    const target = parseFloat(intPart.replace(/[\s.,]/g, "") + (dec ? "." + dec[1] : ""));
    const decimals = dec ? dec[1]!.length : 0;
    const fmt = (n: number) => {
      const [i, d] = n.toFixed(decimals).split(".");
      const ig = group ? i!.replace(/\B(?=(\d{3})+(?!\d))/g, group) : i!;
      return d ? ig + decSep + d : ig;
    };
    const unsub = mv.on("change", (n) => setTxt(value.replace(raw, fmt(n))));
    const c = animate(mv, target, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
    return () => { c.stop(); unsub(); };
  }, [value]);
  return <span className="tabular-nums">{txt}</span>;
}
