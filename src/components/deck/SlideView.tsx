import { motion } from "framer-motion";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ArrowRight, FileDown, RotateCcw } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Dict, Slide } from "@/i18n/translations";
import { CountUp, Glass, itemV, listV } from "./parts";

const growth = [["2020", 1.0], ["2021", 3.2], ["2022", 7.5], ["2023", 13.4], ["2024", 18.1], ["2025", 22.6]].map(([y, v]) => ({ y, v }));
const forecast = [{ y: "2025", v: 1.8, l: "$1.8" }, { y: "2027", v: 2.2, l: "$2.2" }, { y: "2030", v: 2.75, l: "$2.5–3.0+" }];

function Header({ s }: { s: Slide }) {
  return (
    <motion.div variants={itemV} className="mb-6 lg:mb-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{s.kicker}</p>
      <h2 className="text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl xl:text-5xl">{s.title}</h2>
      {s.subtitle && <p className="mt-3 text-base text-muted-foreground lg:text-lg">{s.subtitle}</p>}
    </motion.div>
  );
}

function StatCards({ s, cols }: { s: Slide; cols: string }) {
  return (
    <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${cols}`}>
      {s.cards.map((c, i) => (
        <Glass key={i}>
          {c.value && <div className="text-gradient font-display text-3xl font-bold lg:text-4xl"><CountUp value={c.value} /></div>}
          <h3 className="mt-2 text-base font-semibold lg:text-lg">{c.title}</h3>
          {c.text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:text-base">{c.text}</p>}
        </Glass>
      ))}
    </div>
  );
}

function Chart({ kind }: { kind: "growth" | "forecast" }) {
  const mobile = useIsMobile();
  const h = mobile ? 220 : 300;
  const axis = { stroke: "var(--muted-foreground)", fontSize: mobile ? 10 : 12, tickLine: false, axisLine: false };
  return (
    <ResponsiveContainer width="100%" height={h}>
      {kind === "growth" ? (
        <AreaChart data={growth} margin={{ top: 24, right: 12, left: -16, bottom: 0 }}>
          <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.6} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0} /></linearGradient></defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="y" {...axis} /><YAxis {...axis} width={40} />
          <Area type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={3} fill="url(#ga)" animationDuration={1600}>
            <LabelList dataKey="v" position="top" fill="var(--foreground)" fontSize={mobile ? 10 : 12} />
          </Area>
        </AreaChart>
      ) : (
        <BarChart data={forecast} margin={{ top: 24, right: 12, left: -16, bottom: 0 }}>
          <defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" /><stop offset="100%" stopColor="var(--secondary)" /></linearGradient></defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="y" {...axis} /><YAxis {...axis} width={40} domain={[0, 3.2]} />
          <Bar dataKey="v" fill="url(#gb)" radius={[10, 10, 0, 0]} animationDuration={1600}>
            <LabelList dataKey="l" position="top" fill="var(--foreground)" fontSize={mobile ? 10 : 13} />
          </Bar>
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}

function Chain({ steps }: { steps: string[] }) {
  return (
    <motion.div variants={itemV} className="mb-6 flex flex-col items-stretch lg:flex-row lg:items-center">
      {steps.map((st, i) => (
        <div key={i} className="flex flex-col items-center lg:flex-1 lg:flex-row">
          <div className="glass w-full px-4 py-3 text-center text-sm font-semibold lg:text-base">{st}</div>
          {i < steps.length - 1 && (
            <div className="relative h-8 w-px bg-border lg:h-px lg:w-12 lg:shrink-0">
              <motion.span className="absolute left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary shadow-[var(--shadow-glow)] lg:hidden"
                animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.3 }} />
              <motion.span className="absolute top-1/2 hidden size-2 -translate-y-1/2 rounded-full bg-primary lg:block"
                animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.3 }} />
            </div>
          )}
        </div>
      ))}
    </motion.div>
  );
}

export function SlideView({ s, i, ui, onStart, onHome, onPdf }: { s: Slide; i: number; ui: Dict["ui"]; onStart?: () => void; onHome?: () => void; onPdf?: () => void }) {
  if (i === 0)
    return (
      <motion.div variants={listV} initial="hidden" animate="show" className="flex min-h-[70vh] flex-col justify-center lg:h-full">
        <motion.p variants={itemV} className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-primary">{s.kicker}</motion.p>
        <motion.h1 variants={itemV} className="max-w-5xl text-3xl font-bold leading-[1.1] sm:text-5xl xl:text-6xl">
          <span className="text-gradient">{s.title}</span>
        </motion.h1>
        <motion.p variants={itemV} className="mt-6 max-w-3xl text-base text-muted-foreground sm:text-lg lg:text-xl">{s.subtitle}</motion.p>
        <motion.button variants={itemV} whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={onStart}
          className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-[var(--shadow-glow)]">
          {s.cta} <ArrowRight className="size-5" />
        </motion.button>
      </motion.div>
    );

  return (
    <motion.div variants={listV} initial="hidden" animate="show" className="flex flex-col lg:h-full lg:justify-center">
      <Header s={s} />
      {(i === 1 || i === 11) && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          <Glass className="lg:col-span-3">
            <p className="mb-2 text-sm text-muted-foreground">{s.chartTitle}</p>
            <Chart kind={i === 1 ? "growth" : "forecast"} />
          </Glass>
          <div className="lg:col-span-2"><StatCards s={s} cols="lg:grid-cols-2" /></div>
        </div>
      )}
      {[2, 5, 6].includes(i) && <StatCards s={s} cols="lg:grid-cols-4" />}
      {[3, 7, 13].includes(i) && <StatCards s={s} cols="lg:grid-cols-3" />}
      {i === 4 && (<><Chain steps={s.chain ?? []} /><StatCards s={s} cols="lg:grid-cols-3" /></>)}
      {i === 10 && <StatCards s={s} cols="lg:grid-cols-3" />}
      {i === 8 && s.table && (
        <>
          <motion.div variants={itemV} className="glass overflow-x-auto p-2">
            <table className="w-full min-w-[720px] text-left text-sm lg:text-base">
              <thead><tr>{s.table.headers.map((h, k) => <th key={k} className={`p-3 font-semibold text-primary ${k === 0 ? "sticky left-0 bg-popover" : ""}`}>{h}</th>)}</tr></thead>
              <tbody>{s.table.rows.map((r, k) => (
                <tr key={k} className="border-t border-border">{r.map((c, n) => <td key={n} className={`p-3 ${n === 0 ? "sticky left-0 bg-popover font-semibold" : "text-muted-foreground"}`}>{c}</td>)}</tr>
              ))}</tbody>
            </table>
          </motion.div>
          <Glass className="mt-4"><p className="text-base font-semibold lg:text-lg"><span className="text-gradient">→ </span>{s.conclusion}</p></Glass>
        </>
      )}
      {i === 9 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {s.cards.map((c, k) => (
            <Glass key={k}>
              <h3 className="flex items-center gap-3 text-lg font-semibold"><span className="text-gradient font-display text-2xl">{"SWOT"[k]}</span>{c.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground lg:text-base">{c.items?.map((t, n) => <li key={n}>• {t}</li>)}</ul>
            </Glass>
          ))}
        </div>
      )}
      {i === 14 && (
        <>
          <StatCards s={s} cols="lg:grid-cols-3" />
          <motion.div variants={itemV} className="glass mt-5 border-primary/40 p-6 lg:p-8">
            <p className="text-lg font-semibold leading-snug sm:text-xl lg:text-2xl"><span className="text-gradient">“</span>{s.conclusion}<span className="text-gradient">”</span></p>
          </motion.div>
          {onHome && (
            <motion.div variants={itemV} className="mt-6 flex flex-wrap gap-3">
              <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} onClick={onHome} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold"><RotateCcw className="size-4" />{s.cta}</motion.button>
              <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} onClick={onPdf} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"><FileDown className="size-4" />{s.cta2}</motion.button>
            </motion.div>
          )}
        </>
      )}
      {i === 12 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {s.cards.map((c, k) => (
            <Glass key={k}>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-secondary">{ui.korea}</p>
              <p className="mt-1 text-sm text-muted-foreground lg:text-base">{c.from}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-primary">→ {ui.uzbekistan}</p>
              <p className="mt-1 text-sm lg:text-base">{c.to}</p>
            </Glass>
          ))}
        </div>
      )}
    </motion.div>
  );
}
