import { motion, useReducedMotion } from "framer-motion";

/** Four matching lobes and islimi tendrils around an eight-point star. */
export function Medallion() {
  const reduced = useReducedMotion();
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <motion.svg
        className="background-medallion"
        viewBox="0 0 800 800"
        fill="none"
        stroke="var(--medallion-outline)"
        strokeWidth={1}
        opacity={0.16}
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={reduced ? {} : { scale: [1, 1.03, 1], rotate: [-0.6, 0.6, -0.6] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        {[0, 90, 180, 270].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 400 400)`}>
            <path d="M400 48 C420 95 453 111 449 142 C476 140 498 165 489 192 C524 188 547 212 534 243 C571 242 591 270 570 301 C597 312 613 337 599 360 C635 363 697 380 752 400" />
            <path d="M400 73 C414 109 437 125 429 153 C461 149 480 173 468 205 C503 197 527 220 513 255 C548 250 568 276 548 307 C580 318 591 342 575 374 C627 380 676 386 727 400" />
            <path d="M400 120 C365 164 368 205 400 235 C432 205 435 164 400 120 Z M400 144 C386 175 387 198 400 216 C413 198 414 175 400 144 Z" />
            <path d="M400 236 C347 266 306 235 324 208 C343 180 373 217 352 229 C333 235 329 219 340 213 M400 236 C453 266 494 235 476 208 C457 180 427 217 448 229 C467 235 471 219 460 213" />
            <path d="M400 300 C362 290 351 264 369 249 C382 242 398 254 389 266 C381 276 373 267 378 262 M400 300 C438 290 449 264 431 249 C418 242 402 254 411 266 C419 276 427 267 422 262" />
            <path d="M460 340 C475 306 501 296 518 318 C530 337 508 360 492 345 C481 333 497 321 502 333 M518 318 C537 320 558 344 551 365 C532 361 518 341 518 318 Z" />
            <path d="M452 282 C431 296 426 313 439 326 C457 321 461 302 452 282 Z M296 296 C322 292 344 308 340 331 C317 334 299 320 296 296 Z" />
          </g>
        ))}
        <path d="M400 300 422 347 471 329 453 378 500 400 453 422 471 471 422 453 400 500 378 453 329 471 347 422 300 400 347 378 329 329 378 347 Z" />
        <path d="M400 323 417 360 454 346 440 383 477 400 440 417 454 454 417 440 400 477 383 440 346 454 360 417 323 400 360 383 346 346 383 360 Z" />
        <path d="M400 370 Q414 386 430 400 Q414 414 400 430 Q386 414 370 400 Q386 386 400 370 Z" />
      </motion.svg>
    </div>
  );
}