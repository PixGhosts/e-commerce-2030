import { motion } from "framer-motion";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { FileDown, RotateCcw, Phone, Mail } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Dict, Slide } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { growth, forecast, AUTHOR } from "./data";
import { CountUp, Glass, itemV, listV } from "./parts";

function Header({ s }: { s: Slide }) {
  return (
    <motion.div variants={itemV} className="slide-heading mb-6 lg:mb-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{s.kicker}</p>
      <h2 className="text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl xl:text-5xl">{s.title}</h2>
      {s.subtitle && <p className="mt-3 text-base text-muted-foreground lg:text-lg">{s.subtitle}</p>}
    </motion.div>
  );
}

function StatCards({ s, cols, print = false }: { s: Slide; cols: string; print?: boolean }) {
  return (
    <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${cols}`}>
      {s.cards.map((c, i) => (
        <Glass key={i} className="stat-card">
          {c.value && <div className="stat-value text-gradient text-3xl font-bold lg:text-4xl"><CountUp value={c.value} staticValue={print} /></div>}
          <h3 className="mt-2 text-base font-semibold lg:text-lg">{c.title}</h3>
          {c.text && <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:text-base">{c.text}</p>}
        </Glass>
      ))}
    </div>
  );
}

function Chart({ kind, print = false }: { kind: "growth" | "forecast"; print?: boolean }) {
  const mobile = useIsMobile();
  const h = print ? 240 : mobile ? 220 : 300;
  const axis = { stroke: "var(--muted-foreground)", fontSize: mobile ? 10 : 12, tickLine: false, axisLine: false };
  return (
    <ResponsiveContainer width="100%" height={h}>
      {kind === "growth" ? (
        <AreaChart data={growth} margin={{ top: 24, right: 12, left: -16, bottom: 0 }}>
          <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.6} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0} /></linearGradient></defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="y" {...axis} /><YAxis {...axis} width={40} />
          <Area type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={3} fill="url(#ga)" isAnimationActive={!print} animationDuration={1200}>
            <LabelList dataKey="v" position="top" fill="var(--foreground)" fontSize={mobile ? 10 : 12} />
          </Area>
        </AreaChart>
      ) : (
        <BarChart data={forecast} margin={{ top: 24, right: 12, left: -16, bottom: 0 }}>
          <defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" /><stop offset="100%" stopColor="var(--secondary)" /></linearGradient></defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="y" {...axis} /><YAxis {...axis} width={40} domain={[0, 3.2]} />
          <Bar dataKey="v" fill="url(#gb)" radius={[6, 6, 0, 0]} isAnimationActive={!print} animationDuration={1200}>
            <LabelList dataKey="l" position="top" fill="var(--foreground)" fontSize={mobile ? 10 : 13} />
          </Bar>
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}

function Chain({ steps }: { steps: string[] }) {
  return (
    <motion.div variants={itemV} className="logistics-chain mb-6 flex flex-col items-stretch lg:flex-row lg:items-center">
      {steps.map((st, i) => (
        <div key={i} className="chain-step flex flex-col items-center lg:flex-1 lg:flex-row">
          <div className="glass w-full px-4 py-3 text-center text-sm font-semibold lg:text-base">{st}</div>
          {i < steps.length - 1 && (
            <div className="chain-connector relative h-8 w-px bg-border lg:h-px lg:w-12 lg:shrink-0">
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

export function SlideView({ s, i, ui, onHome, onPdf, print = false }: { s: Slide; i: number; ui: Dict["ui"]; onHome?: () => void; onPdf?: () => void; print?: boolean }) {
  if (i === 15) return (
    <motion.div variants={listV} initial="hidden" animate="show" className="slide-content">
      <motion.div variants={itemV} className="glass national-cover contact-card">
        <motion.p variants={itemV} className="mb-5 text-sm font-semibold text-primary">{s.kicker}</motion.p>
        <motion.h2 variants={itemV} className="contact-name text-foreground">{AUTHOR.name}</motion.h2>
        <motion.div variants={itemV} className="mt-8 flex flex-col items-center gap-4">
          <a href={AUTHOR.phoneUrl} className="inline-flex items-center gap-3 text-base text-muted-foreground transition-colors hover:text-primary"><Phone className="size-5 text-primary" />{AUTHOR.phone}</a>
          <a href={AUTHOR.emailUrl} className="inline-flex max-w-full items-center gap-3 break-all text-base text-muted-foreground transition-colors hover:text-primary"><Mail className="size-5 shrink-0 text-primary" />{AUTHOR.email}</a>
        </motion.div>
        {!print && <motion.div variants={itemV} className="slide-actions mt-10 flex flex-wrap justify-center gap-3">
          <Button variant="outline" onClick={onHome}><RotateCcw className="size-4" />{s.cta}</Button>
          <Button onClick={onPdf}><FileDown className="size-4" />{s.cta2}</Button>
        </motion.div>}
      </motion.div>
    </motion.div>
  );
  if (i === 0)
    return (
      <motion.div variants={listV} initial="hidden" animate="show" className="slide-content national-cover flex flex-col items-center justify-center">
        <motion.p variants={itemV} className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-primary">{s.kicker}</motion.p>
        <motion.h1 variants={itemV} className="max-w-5xl text-3xl font-bold leading-[1.1] sm:text-5xl xl:text-6xl">
          <span className="text-gradient">{s.title}</span>
        </motion.h1>
        <motion.p variants={itemV} className="mt-6 max-w-3xl text-base text-muted-foreground sm:text-lg lg:text-xl">{s.subtitle}</motion.p>

      </motion.div>
    );

  return (
    <motion.div variants={listV} initial="hidden" animate="show" className="slide-content flex flex-col lg:justify-center">
      <Header s={s} />
      {(i === 1 || i === 11) && (
        <div className="chart-grid grid grid-cols-1 gap-4 lg:grid-cols-5">
          <Glass className="lg:col-span-3">
            <p className="mb-2 text-sm text-muted-foreground">{s.chartTitle}</p>
            <Chart kind={i === 1 ? "growth" : "forecast"} print={print} />
          </Glass>
          <div className="lg:col-span-2"><StatCards s={s} print={print} cols="lg:grid-cols-2" /></div>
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
                <tr key={k} className="border-t border-border">{r.map((c, n) => <td key={n} className={`p-3 ${n === 0 ? "sticky left-0 bg-popover font-semibold" : "text-muted-foreground"}`}>{c}</td>)}</tr>
              ))}</tbody>
            </table>
          </motion.div>
          <div className="mobile-country-cards grid grid-cols-1 gap-3 sm:hidden">
            {s.table.rows.map((row, k) => <Glass key={k}><h3 className="font-semibold text-primary">{row[0]}</h3><dl className="mt-3 space-y-2">{row.slice(1).map((value, j) => <div key={j} className="flex justify-between gap-4 text-sm"><dt className="text-muted-foreground">{s.table?.headers[j + 1]}</dt><dd className="max-w-[60%] text-right font-medium">{value}</dd></div>)}</dl></Glass>)}
          </div>
          <Glass className="mt-4"><p className="text-base font-semibold lg:text-lg"><span className="text-gradient">→ </span>{s.conclusion}</p></Glass>
        </>
      )}
      {i === 9 && (
        <div className="swot-grid grid grid-cols-1 gap-4 sm:grid-cols-2">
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
