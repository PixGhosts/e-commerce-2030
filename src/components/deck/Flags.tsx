import type { ReactNode } from "react";

const Star = ({ x, y, r = 1.4 }: { x: number; y: number; r?: number }) => {
  const pts = Array.from({ length: 10 }, (_, k) => {
    const a = (Math.PI / 5) * k - Math.PI / 2;
    const rr = k % 2 ? r * 0.45 : r;
    return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`;
  }).join(" ");
  return <polygon points={pts} fill="#fff" />;
};

const FLAGS: Record<string, ReactNode> = {
  uz: <><rect width="30" height="20" fill="#fff" /><rect width="30" height="6.4" fill="#0099B5" /><rect y="13.6" width="30" height="6.4" fill="#1EB53A" /><rect y="6.4" width="30" height="0.6" fill="#CE1126" /><rect y="13" width="30" height="0.6" fill="#CE1126" /><circle cx="4.6" cy="3.2" r="2.2" fill="#fff" /><circle cx="5.5" cy="3.2" r="2.2" fill="#0099B5" /><Star x={9} y={2} r={0.6} /><Star x={11} y={2} r={0.6} /><Star x={9} y={4.2} r={0.6} /><Star x={11} y={4.2} r={0.6} /></>,
  ru: <><rect width="30" height="20" fill="#fff" /><rect y="6.67" width="30" height="6.67" fill="#0039A6" /><rect y="13.33" width="30" height="6.67" fill="#D52B1E" /></>,
  en: <><rect width="30" height="20" fill="#012169" /><path d="M0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="4" /><path d="M0 0 30 20M30 0 0 20" stroke="#C8102E" strokeWidth="1.5" /><path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" /><path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3.5" /></>,
  kaa: <><rect width="30" height="20" fill="#fff" /><rect width="30" height="7" fill="#0099B5" /><rect y="13" width="30" height="7" fill="#1EB53A" /><rect y="7" width="30" height="6" fill="#F4C430" /><rect y="7" width="30" height="0.6" fill="#CE1126" /><rect y="12.4" width="30" height="0.6" fill="#CE1126" /><circle cx="4" cy="16.5" r="2" fill="#fff" /><circle cx="4.8" cy="16.5" r="2" fill="#1EB53A" />{[7.5, 9.6, 11.7, 13.8, 15.9].map((x) => <Star key={x} x={x} y={16.5} r={0.75} />)}</>,
  ko: <><rect width="30" height="20" fill="#fff" /><circle cx="15" cy="10" r="5" fill="#CD2E3A" /><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 0-5 0a2.5 2.5 0 0 1-5 0Z" fill="#0047A0" /><g stroke="#000" strokeWidth="0.9"><path d="m4 5.5 3-4M5 6.2l3-4M6 7l3-4M21 3l3 4M22 2.2l3 4M23 1.5l3 4M4 14.5l3 4M5 13.8l3 4M6 13l3 4M21 17l3-4M22 17.8l3-4M23 18.5l3-4" /></g></>,
  kz: <><rect width="30" height="20" fill="#00AFCA" /><circle cx="15" cy="9" r="3.4" fill="#FEC50C" /><path d="M10 15q5 3 10 0" stroke="#FEC50C" strokeWidth="1" fill="none" /><rect x="2" y="2" width="1.4" height="16" fill="#FEC50C" /></>,
  kg: <><rect width="30" height="20" fill="#E8112D" /><circle cx="15" cy="10" r="5.2" fill="#FFEF00" /><circle cx="15" cy="10" r="3" fill="#E8112D" /><path d="M12.5 9h5M12.5 11h5M14 8v4M16 8v4" stroke="#FFEF00" strokeWidth="0.6" /></>,
  tj: <><rect width="30" height="20" fill="#fff" /><rect width="30" height="5.7" fill="#CC0000" /><rect y="14.3" width="30" height="5.7" fill="#006600" /><path d="M13 11.3h4l-.5-1.4h-3Z" fill="#F8C300" />{[11.5, 13, 15, 17, 18.5].map((x, k) => <circle key={x} cx={x} cy={k === 2 ? 7.4 : 8} r="0.5" fill="#F8C300" />)}</>,
};

export function Flag({ code, className = "w-6 h-4 rounded-[4px]" }: { code: keyof typeof FLAGS | string; className?: string }) {
  return <svg viewBox="0 0 30 20" aria-hidden="true" className={`inline-block shrink-0 overflow-hidden shadow-xs ${className}`} preserveAspectRatio="xMidYMid slice">{FLAGS[code]}</svg>;
}
