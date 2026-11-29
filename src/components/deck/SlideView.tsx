import { motion, useReducedMotion } from "framer-motion";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ArrowRight, FileDown, RotateCcw, Phone, Mail } from "lucide-react";
import { Flag } from "./Flags";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Dict, Slide } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { growth, forecast, AUTHOR } from "./data";
import { CountUp, Glass, itemV, listV } from "./parts";

const COUNTRY_FLAGS = ["uz", "kz", "kg", "tj"];

function Header({ s }: { s: Slide }) {
  return (
    <motion.div variants={itemV} className="slide-heading mb-6 lg:mb-8">
      <h2 className="text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">{s.title}</h2>
      {s.subtitle && <p className="mt-3 text-base text-muted-foreground lg:text-lg">{s.subtitle}</p>}
    </motion.div>
  );
}

function StatCards({ s, cols, print = false }: { s: Slide; cols: string; print?: boolean }) {
  const compact = cols.includes("grid-cols-3");
  return (
    <div className={`grid grid-cols-1 auto-rows-fr items-stretch gap-5 md:grid-cols-2 ${cols}`}>
      {s.cards.map((c, i) => (
        <Glass key={i} className="stat-card justify-start!">
          {c.value && <div className={`stat-value text-gradient font-extrabold ${compact ? "stat-compact text-2xl lg:text-[28px] whitespace-nowrap" : "text-3xl md:text-4xl lg:text-5xl"}`}><CountUp value={c.value} staticValue={print} /></div>}
          <h3 className={`mt-2 text-lg font-semibold md:text-xl ${compact ? "min-h-[3.25rem]" : ""}`}>{c.title}</h3>
          {c.text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{c.text}</p>}
        </Glass>
      ))}
    </div>
  );
}

function Chart({ kind, print = false }: { kind: "growth" | "forecast"; print?: boolean }) {
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const h = print ? 240 : mobile ? 220 : 300;
  const axis = { stroke: "var(--muted-foreground)", fontSize: mobile ? 10 : 12, tickLine: false, axisLine: false };
  return (
    <ResponsiveContainer width="100%" height={h}>
      {kind === "growth" ? (
        <AreaChart data={growth} margin={{ top: 24, right: 12, left: -16, bottom: 0 }}>
          <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.6} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0} /></linearGradient></defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="y" {...axis} interval={0} /><YAxis {...axis} width={40} />
          <Area type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={3} fill="url(#ga)" isAnimationActive={!print && !reduced} animationDuration={1200}>
            <LabelList dataKey="v" position="top" fill="var(--foreground)" fontSize={mobile ? 10 : 12} />
          </Area>
        </AreaChart>
      ) : (
        <BarChart data={forecast} margin={{ top: 24, right: 12, left: -16, bottom: 0 }}>
          <defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" /><stop offset="100%" stopColor="var(--secondary)" /></linearGradient></defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="y" {...axis} interval={0} /><YAxis {...axis} width={40} domain={[0, 3.2]} />
          <Bar dataKey="v" fill="url(#gb)" radius={[6, 6, 0, 0]} isAnimationActive={!print && !reduced} animationDuration={1200}>
            <LabelList dataKey="l" position="top" fill="var(--foreground)" fontSize={mobile ? 10 : 13} />
          </Bar>
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}

function Chain({ steps }: { steps: string[] }) {
  return (
    <motion.div variants={itemV} className="logistics-chain mb-6 flex flex-col items-stretch sm:flex-row sm:items-center">
      {steps.map((st, i) => (
        <div key={i} className="contents">
          <div className="chain-block flex h-16 min-w-0 flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 text-center text-sm font-semibold shadow-sm md:text-base">{st}</div>
          {i < steps.length - 1 && <span aria-hidden="true" className="chain-connector mx-auto my-2 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#0099B5]/10 text-[#0099B5] sm:mx-2 sm:my-0"><ArrowRight className="size-4 rotate-90 sm:rotate-0" /></span>}
        </div>
      ))}
    </motion.div>
  );
}

export function SlideView({ s, i, ui, onHome, onPdf, print = false }: { s: Slide; i: number; ui: Dict["ui"]; onHome?: () => void; onPdf?: () => void; print?: boolean }) {
  if (i === 15) return (
    <motion.div variants={listV} initial="hidden" animate="show" className="slide-content">
      <motion.div variants={itemV} className="contact-card relative mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-white/95 p-8 text-center shadow-xl">
        <div className="flag-band absolute inset-x-0 top-0 h-1.5" />
        <motion.h2 variants={itemV} className="contact-name text-foreground">{AUTHOR.name}</motion.h2>
        <motion.div variants={itemV} className="mt-6 flex flex-col gap-3">
          <a href={AUTHOR.phoneUrl} className="contact-tile flex w-full items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-left text-base text-foreground"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#0099B5]/10 text-[#0099B5]"><Phone className="size-4" /></span>{AUTHOR.phone}</a>
          <a href={AUTHOR.emailUrl} className="contact-tile flex w-full min-w-0 items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-left text-base text-foreground"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1EB53A]/10 text-[#1EB53A]"><Mail className="size-4" /></span><span className="min-w-0 break-all">{AUTHOR.email}</span></a>
        </motion.div>
        {!print && <motion.div variants={itemV} className="slide-actions mt-6 grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={onHome} className="w-full"><RotateCcw className="size-4" />{s.cta}</Button>
          <Button onClick={onPdf} className="w-full"><FileDown className="size-4" />{s.cta2}</Button>
        </motion.div>}
      </motion.div>
    </motion.div>
  );
  if (i === 0)
    return (
      <motion.div variants={listV} initial="hidden" animate="show" className="slide-content national-cover flex flex-col items-center justify-center">
        <motion.h1 variants={itemV} className="max-w-5xl text-3xl font-bold leading-[1.1] sm:text-5xl xl:text-6xl">
          <span className="text-gradient">{s.title}</span>
        </motion.h1>
        <motion.div variants={itemV} className="mt-6 flex flex-col items-center gap-2.5">
          {(s.subtitle ?? "").split("•").map((part) => part.trim()).filter(Boolean).map((part) => <span key={part} className="cover-pill rounded-full border border-slate-200/80 bg-white/85 px-4 py-1.5 text-sm font-medium text-slate-700 backdrop-blur-md md:text-base">{part}</span>)}
        </motion.div>

      </motion.div>
    );

  return (
    <motion.div variants={listV} initial="hidden" animate="show" className="slide-content flex flex-col lg:justify-center">
      <Header s={s} />
      {(i === 1 || i === 11) && (
        <div className="chart-grid grid grid-cols-1 items-stretch gap-5 lg:grid-cols-5">
          <Glass className="lg:col-span-3">
            <p className="mb-2 text-sm text-muted-foreground">{s.chartTitle}</p>
            <Chart kind={i === 1 ? "growth" : "forecast"} print={print} />
          </Glass>
          <div className="chart-stats h-full lg:col-span-2"><StatCards s={s} print={print} cols="lg:grid-cols-2" /></div>
        </div>
      )}
      {[2, 5, 6].includes(i) && <StatCards s={s} print={print} cols="lg:grid-cols-4" />}
      {[3, 7, 13].includes(i) && <StatCards s={s} print={print} cols="lg:grid-cols-3" />}
      {i === 4 && (<><Chain steps={s.chain ?? []} /><StatCards s={s} print={print} cols="lg:grid-cols-3" /></>)}
      {i === 10 && <StatCards s={s} print={print} cols="lg:grid-cols-3" />}
      {i === 8 && s.table && (
        <>
          <motion.div variants={itemV} className="country-table glass hidden overflow-x-auto p-2 sm:block">
            <table className="w-full min-w-[720px] text-left text-sm lg:text-base">
              <thead><tr>{s.table.headers.map((h, k) => <th key={k} className={`p-3 font-semibold text-primary ${k === 0 ? "sticky left-0 bg-popover" : ""}`}>{h}</th>)}</tr></thead>
              <tbody>{s.table.rows.map((r, k) => (
                <tr key={k} className={`border-t border-border ${r[0] === ui.uzbekistan ? "country-highlight" : ""}`}>{r.map((c, n) => <td key={n} className={`p-3 ${n === 0 ? "sticky left-0 country-name font-semibold" : "text-muted-foreground"}`}>{n === 0 ? <span className="inline-flex items-center"><Flag code={COUNTRY_FLAGS[k] ?? ""} className="mr-2.5 h-4 w-6 rounded-[3px]" />{c}</span> : c}</td>)}</tr>
              ))}</tbody>
            </table>
          </motion.div>
          <div className="mobile-country-cards grid grid-cols-1 auto-rows-fr items-stretch gap-5 sm:hidden">
            {s.table.rows.map((row, k) => <Glass key={k} className={row[0] === ui.uzbekistan ? "country-highlight" : ""}><h3 className="flex items-center font-semibold text-primary"><Flag code={COUNTRY_FLAGS[k] ?? ""} className="mr-2.5 h-4 w-6 rounded-[3px]" />{row[0]}</h3><dl className="mt-3 space-y-2">{row.slice(1).map((value, j) => <div key={j} className="flex justify-between gap-4 text-sm"><dt className="text-muted-foreground">{s.table?.headers[j + 1]}</dt><dd className="max-w-[60%] text-right font-medium">{value}</dd></div>)}</dl></Glass>)}
          </div>
          <Glass className="mt-4"><p className="text-lg font-semibold md:text-xl"><span className="text-gradient">→ </span>{s.conclusion}</p></Glass>
        </>
      )}
      {i === 9 && (
        <div className="swot-grid grid grid-cols-1 auto-rows-fr items-stretch gap-5 md:grid-cols-2">
          {s.cards.map((c, k) => (
            <Glass key={k} className={["swot-s", "swot-w", "swot-o", "swot-t"][k] ?? ""}>
              <h3 className="flex items-center gap-3 text-lg font-semibold"><span className="swot-letter font-display text-2xl">{"SWOT"[k]}</span>{c.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground lg:text-base">{c.items?.map((t, n) => <motion.li variants={itemV} key={n}>• {t}</motion.li>)}</ul>
            </Glass>
          ))}
        </div>
      )}
      {i === 14 && (
        <>
          <StatCards s={s} print={print} cols="lg:grid-cols-3" />
          <motion.div variants={itemV} className="glass mt-5 border-primary/40 p-6 lg:p-8">
            <p className="text-lg font-semibold leading-snug sm:text-xl lg:text-2xl"><span className="text-gradient">“</span>{s.conclusion}<span className="text-gradient">”</span></p>
          </motion.div>

        </>
      )}
      {i === 12 && (
        <div className="grid grid-cols-1 auto-rows-fr items-stretch gap-5 lg:grid-cols-3">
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
