import { useEffect, useRef, type ReactNode } from "react";

// Only scale an overfull desktop slide; mobile keeps a natural, readable scrolling layout.
export function FittedContent({ children, fixedTypography = false }: { children: ReactNode; fixedTypography?: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outer = frame.current;
    const inner = content.current;
    if (!outer || !inner || fixedTypography) return;
    const fit = () => {
      const scale = Math.min(1, outer.clientHeight / Math.max(1, inner.scrollHeight), outer.clientWidth / Math.max(1, inner.scrollWidth));
      inner.style.setProperty("--fit-scale", String(scale));
    };
    const observer = new ResizeObserver(fit);
    observer.observe(outer);
    observer.observe(inner);
    void document.fonts.ready.then(fit);
    fit();
    return () => observer.disconnect();
  }, [fixedTypography]);
  return <div ref={frame} className={`fit-frame ${fixedTypography ? "fit-frame-fixed" : ""}`}><div ref={content} className="fit-content">{children}</div></div>;
}