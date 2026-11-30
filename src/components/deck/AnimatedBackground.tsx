import { motion, useReducedMotion } from "framer-motion";

const AURAS = [
  { className: "aura-sky", x: [-220, 220], y: [-120, 160] },
  { className: "aura-green", x: [220, -220], y: [140, -140] },
  { className: "aura-gold", x: [-160, 220], y: [180, -200] },
  { className: "aura-red", x: [100, -140], y: [-80, 160] },
];
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37 + 7) % 100,
  duration: 6 + (i * 7) % 6,
  delay: (i * 0.53) % 6,
  green: i % 2 === 1,
}));

export function AnimatedBackground() {
  const reduced = useReducedMotion();
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <motion.svg
        className="girih-field absolute"
        width="100%"
        height="100%"
        animate={reduced ? {} : { x: [0, -80], y: [0, -80] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <pattern id="background-girih" width="80" height="80" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="var(--background-azure)" strokeWidth={1.4}>
              <path d="m40 5 10 20 20 10-20 10-10 20-10-20-20-10 20-10Z" />
              <path d="m40 15 14 6 6 14-6 14-14 6-14-6-6-14 6-14Z" />
              <path d="M0 0 20 10 10 30 0 40m80-40-20 10 10 20 10 10M0 80l20-10-10-20L0 40m80 40-20-10 10-20 10-10M40 0v5m0 60v15M0 40h10m60 0h10" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#background-girih)" opacity={0.16} />
      </motion.svg>
      {AURAS.map((aura) => (
        <motion.div
          key={aura.className}
          className={`ambient-aura absolute rounded-full blur-3xl ${aura.className}`}
          animate={reduced ? {} : { x: aura.x, y: aura.y }}
          transition={{ duration: 9, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        />
      ))}
      {!reduced && PARTICLES.map((particle, i) => (
        <motion.span
          key={i}
          className={`background-particle absolute bottom-0 size-1.5 rounded-full ${particle.green ? "particle-green" : "particle-sky"}`}
          style={{ left: `${particle.left}%` }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: "-105vh", opacity: [0, 1, 1, 0] }}
          transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}