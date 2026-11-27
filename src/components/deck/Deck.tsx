import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, FileDown, Maximize } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LANGS, translations, type Lang } from "@/i18n/translations";
import { SlideView } from "./SlideView";

const orbs = [
  { c: "bg-primary/30", s: "size-[28rem]" },
  { c: "bg-secondary/30", s: "size-[34rem]" },
  { c: "bg-primary/20", s: "size-[22rem]" },
];

export function Deck() {
  const [lang, setLang] = useState<Lang>("uz");
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [printing, setPrinting] = useState(false);
  const t = translations[lang];
  const total = t.slides.length;
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((n: number) => {
    setIdx((cur) => {
      const next = Math.max(0, Math.min(total - 1, n));
      setDir(next >= cur ? 1 : -1);
      return next;
    });
  }, [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(idx + 1); }
      if (e.key === "ArrowLeft") go(idx - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, go]);

  useEffect(() => {
    document.documentElement.lang = lang === "kaa" ? "kaa" : lang;
    document.title = `${idx + 1}/${total} — ${t.slides[idx]?.title ?? ""}`;
  }, [idx, lang, total, t]);

  useEffect(() => {
    if (!printing) return;
    const done = () => setPrinting(false);
    window.addEventListener("afterprint", done);
    const tm = setTimeout(() => window.print(), 2000);
    return () => { clearTimeout(tm); window.removeEventListener("afterprint", done); };
  }, [printing]);

  const fs = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
  const slide = t.slides[idx]!;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="relative h-[100dvh] overflow-hidden bg-background text-foreground">
      <div className="screen-only pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        {orbs.map((o, k) => (
          <motion.div key={k} className={`absolute rounded-full blur-3xl ${o.c} ${o.s}`}
            animate={{ left: `${((idx * 37 + k * 31) % 80)}%`, top: `${((idx * 23 + k * 41) % 70)}%`, scale: [1, 1.15, 1] }}
            transition={{ left: { duration: 2.4, ease: "easeInOut" }, top: { duration: 2.4, ease: "easeInOut" }, scale: { duration: 9, repeat: Infinity } }}
            style={{ x: "-50%", y: "-50%" }} />
        ))}
      </div>

      <header className="screen-only fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-4 py-3 lg:px-8">
        <span className="hidden font-display text-sm font-semibold sm:block"><span className="text-gradient">UZ</span> E-commerce 2030</span>
        <div className="glass ml-auto flex items-center gap-1 p-1 !shadow-none">
          {LANGS.map((l) => (
            <button key={l.code} onClick={() => setLang(l.code)}
              className={`rounded-lg px-2 py-1.5 text-xs font-bold transition-colors sm:px-2.5 ${lang === l.code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {l.label}
            </button>
          ))}
          <span className="mx-1 h-5 w-px bg-border" />
          <button onClick={fs} aria-label={t.ui.fullscreen} title={t.ui.fullscreen} className="rounded-lg p-1.5 text-muted-foreground hover:text-foreground"><Maximize className="size-4" /></button>
          <button onClick={() => setPrinting(true)} aria-label={t.ui.pdf} title={t.ui.pdf} className="rounded-lg p-1.5 text-muted-foreground hover:text-foreground"><FileDown className="size-4" /></button>
        </div>
      </header>

      <main className="screen-only absolute inset-0 [perspective:1600px]"
        onTouchStart={(e) => { const p = e.touches[0]!; touch.current = { x: p.clientX, y: p.clientY }; }}
        onTouchEnd={(e) => {
          const s = touch.current; const p = e.changedTouches[0]!; if (!s) return;
          const dx = p.clientX - s.x, dy = p.clientY - s.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(idx + (dx < 0 ? 1 : -1));
          touch.current = null;
        }}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.section key={`${idx}-${lang}`} custom={dir}
            variants={{
              enter: (d: number) => ({ x: d * 120, scale: 0.94, rotateY: d * -8, filter: "blur(12px)", opacity: 0 }),
              center: { x: 0, scale: 1, rotateY: 0, filter: "blur(0px)", opacity: 1 },
              exit: (d: number) => ({ x: d * -120, scale: 0.94, rotateY: d * 8, filter: "blur(12px)", opacity: 0 }),
            }}
            initial="enter" animate="center" exit="exit" transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 overflow-y-auto lg:overflow-hidden">
            <div className="mx-auto min-h-[100dvh] max-w-7xl px-5 pb-28 pt-20 lg:h-full lg:min-h-0 lg:px-12 lg:pb-24 lg:pt-20">
              <SlideView s={slide} i={idx} ui={t.ui} onStart={() => go(1)} onHome={() => go(0)} onPdf={() => setPrinting(true)} />
            </div>
          </motion.section>
        </AnimatePresence>
      </main>

      <nav className="screen-only fixed inset-x-0 bottom-0 z-30 px-4 pb-4 lg:px-8">
        <div className="glass mx-auto flex max-w-3xl items-center gap-3 px-3 py-2 !shadow-none">
          <button onClick={() => go(idx - 1)} disabled={idx === 0} className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-semibold disabled:opacity-30">
            <ChevronLeft className="size-4" /><span className="hidden sm:inline">{t.ui.prev}</span>
          </button>
          <div className="flex flex-1 items-center gap-3">
            <span className="font-display text-xs tabular-nums text-muted-foreground">{pad(idx + 1)} / {pad(total)}</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <motion.div className="h-full rounded-full bg-primary" animate={{ width: `${((idx + 1) / total) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
            </div>
          </div>
          <button onClick={() => go(idx + 1)} disabled={idx === total - 1} className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-semibold disabled:opacity-30">
            <span className="hidden sm:inline">{t.ui.next}</span><ChevronRight className="size-4" />
          </button>
        </div>
      </nav>

      {printing && (
        <div className="print-stack">
          {t.slides.map((s, k) => (
            <div key={k} className="print-page bg-background px-12 py-10">
              <SlideView s={s} i={k} ui={t.ui} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
