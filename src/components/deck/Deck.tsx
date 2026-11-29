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
        <div className="screen-only pointer-events-none absolute inset-0"><div className="ambient-wash absolute inset-0" /><div className="girih-field" /></div>
        <div className="screen-only flag-ribbon fixed inset-x-0 top-0 z-50" />
        <header className="screen-only fixed inset-x-0 top-1 z-30 flex flex-wrap items-center justify-between gap-2 px-4 py-3 lg:px-8">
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
              variants={{ enter: (d: number) => ({ x: reduced ? 0 : d * 24, scale: 0.985, opacity: 0 }), center: { x: 0, scale: 1, opacity: 1 }, exit: (d: number) => ({ x: reduced ? 0 : d * -24, scale: 0.985, opacity: 0 }) }}
              initial="enter" animate="center" exit="exit" transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 overflow-y-auto lg:overflow-hidden">
              <div className="deck-content mx-auto flex min-h-[100dvh] max-w-7xl flex-col px-5 lg:px-12">
                <FittedContent><SlideView s={slide} i={idx} ui={t.ui} onHome={() => go(0)} onPdf={pdf} /></FittedContent>
              </div>
            </motion.section>
          </AnimatePresence>
        </main>

        <div className="screen-only source-fixed"><Source i={idx} lang={lang} /></div>
        <nav aria-label={`${idx + 1} / ${total}`} className="screen-only fixed inset-x-0 bottom-10 z-40 flex justify-center px-4 sm:bottom-14">
          <div className="glass flex w-full max-w-3xl items-center gap-3 px-3 py-2 sm:gap-5">
            <Button asChild variant="outline" size="sm" disabled={idx === 0} aria-label={t.ui.prev} onClick={() => go(idx - 1)}><motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}><ChevronLeft className="size-4" />{t.ui.prev}</motion.button></Button>
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="h-1.5 min-w-4 flex-1 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={idx + 1}><motion.div className="mini-progress h-full rounded-full" animate={{ width: `${((idx + 1) / total) * 100}%` }} transition={{ type: "spring", stiffness: 130, damping: 22 }} /></div>
              <span aria-live="polite" className="whitespace-nowrap text-xs font-semibold tabular-nums text-muted-foreground">{pad(idx + 1)} / {pad(total)}</span>
            </div>
            <Button asChild size="sm" disabled={idx === total - 1} aria-label={t.ui.next} onClick={() => go(idx + 1)}><motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>{t.ui.next}<ChevronRight className="size-4" /></motion.button></Button>
          </div>
        </nav>

        <div className="print-stack" aria-hidden={!search.print}>
          {t.slides.map((s, k) => <div key={k} className="print-page"><SlideView s={s} i={k} ui={t.ui} print /><Source i={k} lang={lang} /></div>)}
        </div>
      </div>
    </MotionConfig>
  );
}
