import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, FileDown, Maximize } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { LANGS, translations } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { DECK_TITLE, sourceLabels, sourceUrls } from "./data";
import { SlideView } from "./SlideView";

function Source({ i, lang }: { i: number; lang: keyof typeof sourceLabels }) {
  const href = sourceUrls[i];
  if (!href) return null;
  return <a className="source-link inline-flex w-fit max-w-full items-start gap-1.5 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={href} target="_blank" rel="noopener noreferrer"><ExternalLink className="mt-0.5 size-3 shrink-0" /><span>{sourceLabels[lang][i]}</span></a>;
}

export function Deck() {
  const search = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const lang = search.lang;
  const t = translations[lang];
  const total = t.slides.length;
  const idx = Math.max(0, Math.min(total - 1, search.slide - 1));
  const [dir, setDir] = useState(1);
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
        <div className="screen-only ambient-wash pointer-events-none absolute inset-0" />
        <header className="screen-only fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-4 py-3 lg:px-8">
          <span className="hidden text-sm font-semibold sm:block"><span className="text-gradient">UZ</span> E-commerce 2030</span>
          <div className="glass ml-auto flex items-center gap-1 p-1 shadow-none">
            {LANGS.map((l) => <Button key={l.code} variant={lang === l.code ? "default" : "ghost"} size="sm" aria-pressed={lang === l.code} onClick={() => { void navigate({ to: "/", search: (prev) => ({ ...prev, lang: l.code }), replace: true }); }}>{l.label}</Button>)}
            <span className="mx-1 h-5 w-px bg-border" />
            <Button variant="ghost" size="sm" onClick={fs} aria-label={t.ui.fullscreen} title={t.ui.fullscreen}><Maximize className="size-4" /></Button>
            <Button variant="ghost" size="sm" onClick={pdf} aria-label={t.ui.pdf} title={t.ui.pdf}><FileDown className="size-4" /></Button>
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
              variants={{ enter: (d: number) => ({ x: reduced ? 0 : d * 45, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: (d: number) => ({ x: reduced ? 0 : d * -45, opacity: 0 }) }}
              initial="enter" animate="center" exit="exit" transition={{ duration: reduced ? 0 : 0.24 }}
              className="absolute inset-0 overflow-y-auto">
              <div className="mx-auto flex min-h-[100dvh] max-w-7xl flex-col px-5 pb-28 pt-24 lg:px-12">
                <div className="flex flex-1 flex-col justify-center py-4"><SlideView s={slide} i={idx} ui={t.ui} onStart={() => go(1)} onHome={() => go(0)} onPdf={pdf} /></div>
                <div className="mt-6"><Source i={idx} lang={lang} /></div>
              </div>
            </motion.section>
          </AnimatePresence>
        </main>

        <nav aria-label={`${idx + 1} / ${total}`} className="screen-only fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-5">
          <div className="glass dock flex items-center gap-2 px-3 py-2 sm:gap-3">
            <Button asChild size="icon" variant="ghost" disabled={idx === 0} aria-label={t.ui.prev} title={t.ui.prev} onClick={() => go(idx - 1)}><motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}><ChevronLeft className="size-5" /></motion.button></Button>
            <div className="hidden items-center gap-0.5 sm:flex">
              {t.slides.map((s, k) => <div key={k} className="group relative">
                <Button size="dot" variant="ghost" aria-label={`${pad(k + 1)} — ${s.title}`} aria-current={k === idx ? "step" : undefined} onClick={() => go(k)} className={k === idx ? "w-8" : ""}>
                  {k === idx ? <motion.span layoutId="activeSlidePill" transition={{ type: "spring", stiffness: 420, damping: 32 }} className="dock-pill h-2 w-7 rounded-full" /> : <span className="slide-dot size-1.5 rounded-full" />}
                </Button>
                <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 mb-4 hidden w-64 -translate-x-1/2 rounded-lg border border-border bg-popover px-3 py-2 text-center text-xs leading-relaxed text-foreground shadow-[var(--shadow-card)] group-hover:block group-focus-within:block">{pad(k + 1)} — {s.title}</span>
              </div>)}
            </div>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted sm:hidden"><motion.div className="mini-progress h-full rounded-full" animate={{ width: `${((idx + 1) / total) * 100}%` }} /></div>
            <span aria-live="polite" className="min-w-14 whitespace-nowrap text-xs font-semibold tabular-nums text-muted-foreground">{pad(idx + 1)} / {pad(total)}</span>
            <Button asChild size="icon" variant="accent" disabled={idx === total - 1} aria-label={t.ui.next} title={t.ui.next} onClick={() => go(idx + 1)}><motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}><ChevronRight className="size-5" /></motion.button></Button>
          </div>
        </nav>

        <div className="print-stack" aria-hidden={!search.print}>
          {t.slides.map((s, k) => <div key={k} className="print-page"><SlideView s={s} i={k} ui={t.ui} print /><Source i={k} lang={lang} /></div>)}
        </div>
      </div>
    </MotionConfig>
  );
}
