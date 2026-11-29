import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { LANGS, translations } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { DECK_TITLE, sourceLabels, sourceUrls, sourcePrefixes, corporateSources } from "./data";
import { FittedContent } from "./FittedContent";
import { SlideView } from "./SlideView";

function Source({ i, lang }: { i: number; lang: keyof typeof sourceLabels }) {
  const href = sourceUrls[i];
  if (!href) return null;
  if (i === 12) return <div className="corporate-links"><span className="source-link text-muted-foreground">{sourcePrefixes[lang]}</span>{corporateSources.map((c) => <a className="source-link inline-flex items-center gap-1 text-muted-foreground hover:text-primary" key={c.label} href={c.url} target="_blank" rel="noopener noreferrer"><span>{c.label}</span><ExternalLink className="size-3 shrink-0" /></a>)}</div>;
  const label = `${sourcePrefixes[lang]} ${sourceLabels[lang][i] ?? ""}`;
  return <a className="source-link inline-flex w-fit max-w-full items-start gap-1.5 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" title={label} href={href} target="_blank" rel="noopener noreferrer"><ExternalLink className="mt-0.5 size-3 shrink-0" /><span className="source-label">{label}</span></a>;
}

const AURAS = [
  { w: 520, h: 520, color: "rgba(0,153,181,0.30)", x: ["0%", "10%", "0%"], y: ["0%", "8%", "0%"], s: [1, 1.1, 1], top: "5%", left: "3%", dur: 14 },
  { w: 480, h: 480, color: "rgba(30,181,58,0.25)", x: ["0%", "-8%", "0%"], y: ["0%", "12%", "0%"], s: [1, 1.15, 1], top: "40%", left: "55%", dur: 16 },
  { w: 380, h: 380, color: "rgba(252,211,77,0.30)", x: ["0%", "6%", "0%"], y: ["0%", "-10%", "0%"], s: [1, 1.08, 1], top: "50%", left: "10%", dur: 13 },
  { w: 260, h: 260, color: "rgba(206,17,38,0.10)", x: ["0%", "-12%", "0%"], y: ["0%", "6%", "0%"], s: [1, 1.12, 1], top: "8%", left: "65%", dur: 15 },
];

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 8.3 + 4) % 100}%`,
  color: i % 2 === 0 ? "#0099B5" : "#1EB53A",
  dur: 12 + (i % 5) * 2,
  delay: (i % 4) * 1.5,
  size: 3 + (i % 3),
}));

export function Deck() {
  const search = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const lang = search.lang;
  const t = translations[lang];
  const total = t.slides.length;
  const idx = Math.max(0, Math.min(total - 1, search.slide - 1));
  const [dir, setDir] = useState(1);
  const [hoveredPage, setHoveredPage] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const touch = useRef<{ x: number; y: number } | null>(null);
  const go = useCallback((n: number) => {
    const next = Math.max(0, Math.min(total - 1, n));
    setDir(next >= idx ? 1 : -1);
    void navigate({ to: "/", search: (prev) => ({ ...prev, slide: next + 1 }), replace: true });
  }, [total, idx, navigate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && (e.target.closest("button, a, input, textarea, select") || e.target.isContentEditable)) return;
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, go]);

  useEffect(() => { document.documentElement.lang = lang; document.title = DECK_TITLE; }, [lang, idx]);
  useEffect(() => {
    if (!search.print) return;
    let cancelled = false;
    void document.fonts.ready.then(() => {
      requestAnimationFrame(() => requestAnimationFrame(() => { if (!cancelled) window.print(); }));
    });
    return () => { cancelled = true; };
  }, [search.print]);

  const pdf = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("print", "true");
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };
  const fs = () => {
    const action = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    void action.catch(() => {});
  };
  const slide = t.slides[idx];
  if (!slide) return null;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <MotionConfig reducedMotion="user">
      <div className="deck-shell relative h-[100dvh] overflow-hidden bg-background text-foreground">
        {/* Background scene */}
        <div className="screen-only pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="ambient-wash absolute inset-0" />
          <motion.div
            className="girih-field absolute"
            animate={reduced ? undefined : { x: [0, -40, 0], y: [0, -30, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          {AURAS.map((a, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full blur-3xl"
              style={{ width: a.w, height: a.h, background: a.color, top: a.top, left: a.left }}
              animate={reduced ? undefined : { x: a.x, y: a.y, scale: a.s }}
              transition={{ duration: a.dur, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{ left: p.left, bottom: "-4%", width: p.size, height: p.size, background: p.color, boxShadow: `0 0 8px ${p.color}` }}
              animate={reduced ? undefined : { y: ["0%", "-800%"], opacity: [0, 1, 0] }}
              transition={{ duration: p.dur, repeat: Infinity, ease: "easeOut", delay: p.delay }}
            />
          ))}
        </div>

        {/* Flag ribbon */}
        <div className="screen-only flag-ribbon fixed inset-x-0 top-0 z-50" />

        <header className="screen-only fixed inset-x-0 top-3 z-30 flex flex-wrap items-center justify-between gap-2 px-4 py-3 lg:px-8">
          <Button variant="ghost" onClick={() => go(0)} className="h-auto cursor-pointer p-0 text-xs text-foreground transition-opacity hover:bg-transparent hover:opacity-80 sm:text-sm"><span className="text-primary">UZ</span> E-commerce 2030</Button>
          <div className="glass ml-auto flex items-center gap-1 p-1 shadow-none">
            {LANGS.map((l) => <Button key={l.code} variant={lang === l.code ? "default" : "ghost"} size="sm" aria-pressed={lang === l.code} onClick={() => { void navigate({ to: "/", search: (prev) => ({ ...prev, lang: l.code }), replace: true }); }}>{l.label}</Button>)}
            <span className="mx-1 h-5 w-px bg-border" />
            <Button variant="ghost" size="sm" onClick={fs} aria-label={t.ui.fullscreen} title={t.ui.fullscreen}><Maximize className="size-4" /></Button>
          </div>
        </header>

        <main className="screen-only absolute inset-0"
          onTouchStart={(e) => { const p = e.touches[0]; if (p) touch.current = { x: p.clientX, y: p.clientY }; }}
          onTouchEnd={(e) => {
            const s = touch.current; const p = e.changedTouches[0]; touch.current = null;
            if (!s || !p) return;
            const dx = p.clientX - s.x, dy = p.clientY - s.y;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(idx + (dx < 0 ? 1 : -1));
          }}>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.section key={`${idx}-${lang}`} custom={dir}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96, filter: "blur(6px)" }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.98, filter: "blur(4px)" }}
              transition={{ duration: reduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 overflow-y-auto lg:overflow-hidden">
              <div className="deck-content mx-auto flex min-h-[100dvh] max-w-7xl flex-col px-5 lg:px-12">
                <FittedContent><SlideView s={slide} i={idx} ui={t.ui} onHome={() => go(0)} onPdf={pdf} /></FittedContent>
              </div>
            </motion.section>
          </AnimatePresence>
        </main>

        <div className="screen-only source-fixed"><Source i={idx} lang={lang} /></div>

        {/* Floating page selector panel */}
        <nav className="screen-only fixed bottom-4 left-1/2 z-40 flex w-[95vw] max-w-4xl -translate-x-1/2 items-center justify-between gap-2 rounded-2xl border border-[#0099B5]/25 bg-white/90 px-3 py-2 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,153,181,0.18)]" aria-label={`${idx + 1} / ${total}`}>
          <Button variant="outline" size="sm" disabled={idx === 0} aria-label={t.ui.prev} onClick={() => go(idx - 1)} className="shrink-0">
            <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.85 }}><ChevronLeft className="size-4" /></motion.span>
          </Button>

          <div className="hidden flex-1 flex-wrap items-center justify-center gap-1 sm:flex">
            {Array.from({ length: total }, (_, i) => (
              <div key={i} className="relative" onMouseEnter={() => setHoveredPage(i)} onMouseLeave={() => setHoveredPage(null)}>
                <button
                  onClick={() => go(i)}
                  className={`page-selector-btn relative flex size-8 items-center justify-center rounded-lg text-xs font-semibold tabular-nums ${idx === i ? "text-white" : "text-foreground"}`}
                >
                  {idx === i && (
                    <motion.div layoutId="activeSlideBox" className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#0099B5] to-[#1EB53A] shadow-md" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                  )}
                  <span className="relative">{pad(i + 1)}</span>
                </button>
                <AnimatePresence>
                  {hoveredPage === i && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.9 }}
                      transition={{ duration: 0.18 }}
                      className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-popover px-3 py-1.5 text-xs font-medium text-popover-foreground shadow-lg border border-border"
                    >
                      <span className="font-bold text-primary">{pad(i + 1)}</span> — {t.slides[i].title}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Mobile select */}
          <div className="flex flex-1 sm:hidden">
            <select
              value={idx}
              onChange={(e) => go(Number(e.target.value))}
              className="w-full rounded-lg border border-border bg-transparent px-2 py-1.5 text-sm font-medium text-foreground outline-none"
            >
              {t.slides.map((s, i) => <option key={i} value={i}>{pad(i + 1)} — {s.title}</option>)}
            </select>
          </div>

          <Button size="sm" disabled={idx === total - 1} aria-label={t.ui.next} onClick={() => go(idx + 1)} className="shrink-0 bg-gradient-to-r from-[#0099B5] to-[#1EB53A] text-white hover:opacity-90">
            <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.85 }}><ChevronRight className="size-4" /></motion.span>
          </Button>
        </nav>

        <div className="print-stack" aria-hidden={!search.print}>
          {t.slides.map((s, k) => <div key={k} className="print-page"><SlideView s={s} i={k} ui={t.ui} print /><Source i={k} lang={lang} /></div>)}
        </div>
      </div>
    </MotionConfig>
  );
}
