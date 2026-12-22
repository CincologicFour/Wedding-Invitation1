"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ARCH_OUTER, ARCH_INNER } from "@/components/wedding/ArchFrame";

interface WelcomeScreenProps {
  /** Called the moment the guest taps (start music, mount the invitation). */
  onEnter: () => void;
  /** Called once the doors have finished opening. */
  onOpened: () => void;
}

// Optional: drop a Najaf shrine photo at /public/images/najaf.jpg and it
// appears automatically inside the arch. If the file is missing nothing shows.
const NAJAF_PHOTO = "/images/najaf.jpg";

// Width of the full arch (both door halves together)
const ARCH_W = "min(92vw, 430px, calc(88vh * 0.714))";

const particleConfig = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: (i * 61 + 37) % 100,
  duration: 12 + ((i * 13) % 7),
  delay: (i * 0.45) % 7,
  size: 2 + (i % 3),
}));

function ArchHalf({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  const clipId = `arch-clip-${side}`;
  const fadeId = `arch-fade-${side}`;
  return (
    <div
      className="absolute top-1/2"
      style={{
        [isLeft ? "right" : "left"]: 0,
        width: `calc(${ARCH_W} / 2)`,
        aspectRatio: "200 / 564",
        transform: "translateY(-50%)",
      }}
    >
      <svg
        viewBox={isLeft ? "0 -4 200 564" : "200 -4 200 564"}
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={ARCH_OUTER} />
          </clipPath>
          <linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#080F1A" stopOpacity="0.55" />
            <stop offset="1" stopColor="#080F1A" stopOpacity="0.88" />
          </linearGradient>
        </defs>
        <path d={ARCH_OUTER} fill="rgba(8,15,26,0.92)" />
        <image
          href={NAJAF_PHOTO}
          x="0"
          y="0"
          width="400"
          height="560"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
          opacity="0.5"
        />
        <path d={ARCH_OUTER} fill={`url(#${fadeId})`} />
        <path d={ARCH_OUTER} stroke="#D8B97E" strokeWidth="2" />
        <path d={ARCH_INNER} stroke="#B08A50" strokeWidth="1" />
        <polygon
          points={isLeft ? "200,-2 192,8 200,18" : "200,-2 208,8 200,18"}
          fill="#D8B97E"
        />
        {/* seam where the two doors meet */}
        <line x1="200" y1="8" x2="200" y2="556" stroke="#B08A50" strokeWidth="1" opacity="0.6" />
      </svg>
    </div>
  );
}

function Door({
  side,
  opening,
  reduce,
  onDone,
}: {
  side: "left" | "right";
  opening: boolean;
  reduce: boolean;
  onDone?: () => void;
}) {
  const isLeft = side === "left";
  return (
    <motion.div
      className="absolute top-0 h-full w-1/2 overflow-hidden bg-wedding-navy"
      style={{
        [isLeft ? "left" : "right"]: 0,
        transformOrigin: isLeft ? "left center" : "right center",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
      animate={
        opening
          ? reduce
            ? { opacity: 0 }
            : { rotateY: isLeft ? 108 : -108 }
          : {}
      }
      transition={{
        duration: reduce ? 0.6 : 1.9,
        delay: reduce ? 0 : 0.45,
        ease: [0.65, 0, 0.35, 1],
      }}
      onAnimationComplete={() => {
        if (opening) onDone?.();
      }}
    >
      {/* pattern + vignette are anchored to the screen so both doors line up */}
      <div
        className="absolute top-0 islamic-pattern opacity-45"
        style={{ width: "100vw", height: "100%", left: isLeft ? 0 : "-50vw" }}
      />
      <div
        className="absolute top-0"
        style={{
          width: "100vw",
          height: "100%",
          left: isLeft ? 0 : "-50vw",
          background:
            "radial-gradient(ellipse at center, rgba(12,24,41,0) 10%, rgba(5,10,18,0.9) 85%)",
        }}
      />
      <ArchHalf side={side} />
    </motion.div>
  );
}

export function WelcomeScreen({ onEnter, onOpened }: WelcomeScreenProps) {
  const [guest, setGuest] = useState("Honored Guest");
  const [opening, setOpening] = useState(false);
  const reduce = !!useReducedMotion();

  useEffect(() => {
    const name = new URLSearchParams(window.location.search).get("guest");
    if (name) setGuest(name);
  }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    onEnter();
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden"
      style={{ perspective: 1800 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      onClick={open}
    >
      <Door side="left" opening={opening} reduce={reduce} />
      <Door side="right" opening={opening} reduce={reduce} onDone={onOpened} />

      {/* Text layer: fades away as soon as the doors start to open */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        animate={opening ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Rising gold dust */}
        <div className="absolute inset-0" aria-hidden="true">
          {particleConfig.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-wedding-soft-gold/70"
              style={{ left: `${p.left}%`, bottom: -10, width: p.size, height: p.size }}
              animate={{ y: [0, -900], opacity: [0, 0.9, 0] }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "linear",
              }}
            />
          ))}
        </div>

        <motion.div
          className="relative [container-type:inline-size]"
          style={{ width: ARCH_W, aspectRatio: "400 / 560" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.25, 1, 0.5, 1] }}
        >
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
            style={{ padding: "20cqw 14cqw 9cqw" }}
          >
            <p
              dir="rtl"
              className="font-arabic text-wedding-soft-gold"
              style={{ fontSize: "7.2cqw", lineHeight: 1.8 }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <div className="my-[3cqw] h-px w-[26cqw] bg-gradient-to-r from-transparent via-wedding-soft-gold to-transparent" />

            <p className="text-wedding-ivory/80" style={{ fontSize: "4.4cqw" }}>
              Dear{" "}
              <span className="font-semibold text-wedding-soft-gold">{guest}</span>
            </p>

            <p
              className="mt-[2.5cqw] italic leading-relaxed text-wedding-ivory/70"
              style={{ fontSize: "4.2cqw" }}
            >
              With the blessings of Allah, we invite you to celebrate a union of
              love, faith, and forever.
            </p>

            <div
              className="my-[3.5cqw] text-wedding-ivory"
              style={{ fontFamily: "var(--font-script), cursive", lineHeight: 1.15 }}
            >
              <div style={{ fontSize: "10.5cqw" }}>Ali Jawad</div>
              <div className="text-wedding-soft-gold" style={{ fontSize: "4cqw" }}>
                ◆
              </div>
              <div style={{ fontSize: "10.5cqw" }}>Saniya Fatema</div>
            </div>

            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                open();
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="pointer-events-auto rounded-full border border-wedding-soft-gold uppercase tracking-[0.28em] text-wedding-soft-gold transition-colors duration-300 hover:bg-wedding-soft-gold hover:text-wedding-navy"
              style={{ fontSize: "3.3cqw", padding: "2.6cqw 8cqw" }}
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              Tap to Open
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
