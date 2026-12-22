"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { EVENTS, JOURNEY } from "@/lib/constants";
import { containerVariants, itemVariants } from "@/lib/animations";

// Map window: longitude 40E-76E, latitude 16N-36N
const VB_W = 800;
const VB_H = 400;
const project = (lon: number, lat: number): [number, number] => [
  ((lon - 40) * VB_W) / 36,
  ((36 - lat) * VB_H) / 20,
];

// Very rough coastline of Arabia / Iran / Pakistan / India (stylised on purpose)
const LAND_POINTS = "0.0,308.0 24.4,338.0 40.0,364.0 62.2,390.0 71.1,400.0 271.1,400.0 271.1,388.0 311.1,380.0 351.1,362.0 377.8,340.0 413.3,310.0 440.0,274.0 422.2,250.0 377.8,228.0 364.4,194.0 340.0,214.0 320.0,232.0 280.0,236.0 260.0,224.0 257.8,210.0 255.6,198.0 231.1,192.0 226.7,176.0 213.3,170.0 191.1,156.0 175.6,132.0 186.7,120.0 200.0,112.0 228.9,122.0 240.0,142.0 262.2,162.0 280.0,172.0 311.1,186.0 340.0,188.0 362.2,178.0 382.2,182.0 395.6,206.0 433.3,212.0 477.8,216.0 495.6,218.0 533.3,214.0 588.9,212.0 600.0,224.0 626.7,246.0 642.2,270.0 644.4,276.0 657.8,288.0 675.6,302.0 688.9,306.0 706.7,298.0 715.6,284.0 724.4,274.0 728.9,296.0 728.9,312.0 728.9,340.0 742.2,370.0 751.1,410.0 800.0,400.0 800.0,0.0 0.0,0.0";

const PLANE =
  "M12 0 L-2 -3 L-6 -10 L-9 -10 L-6 -2 L-12 -1 L-13 -4 L-15 -4 L-14 0 L-15 4 L-13 4 L-12 1 L-6 2 L-9 10 L-6 10 L-2 3 Z";

const DURATION = 5;
const DELAY = 0.8;

function buildArc(s: [number, number], e: [number, number]) {
  const mx = (s[0] + e[0]) / 2;
  const my = (s[1] + e[1]) / 2;
  const dx = e[0] - s[0];
  const dy = e[1] - s[1];
  const len = Math.hypot(dx, dy);
  let nx = -dy / len;
  let ny = dx / len;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const cx = mx + nx * 0.26 * len;
  const cy = my + ny * 0.26 * len;
  return `M${s[0].toFixed(1)} ${s[1].toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
}

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = !!useReducedMotion();
  const [arrived, setArrived] = useState(false);

  const from = project(JOURNEY.stops[0].lon, JOURNEY.stops[0].lat);
  const to = project(JOURNEY.stops[1].lon, JOURNEY.stops[1].lat);
  const arc = buildArc(from, to);

  useEffect(() => {
    if (!inView) return;
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!path || !plane) return;
    const total = path.getTotalLength();

    const place = (p: number) => {
      const l = total * p;
      const a = path.getPointAtLength(Math.max(0, l - 0.5));
      const b = path.getPointAtLength(Math.min(total, l + 0.5));
      const mid = path.getPointAtLength(l);
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      plane.setAttribute("transform", `translate(${mid.x} ${mid.y}) rotate(${angle})`);
    };

    if (reduce) {
      place(1);
      setArrived(true);
      return;
    }

    const controls = animate(0, 1, {
      duration: DURATION,
      delay: DELAY,
      ease: "easeInOut",
      onUpdate: place,
      onComplete: () => setArrived(true),
    });
    return () => controls.stop();
  }, [inView, reduce]);

  const stops = JOURNEY.stops.map((stop) => ({
    stop,
    event: EVENTS.find((e) => e.id === stop.eventId)!,
  }));

  const graticule: React.ReactNode[] = [];
  for (let lon = 45; lon <= 75; lon += 5) {
    const x = project(lon, 0)[0];
    graticule.push(<line key={`lon${lon}`} x1={x} y1={0} x2={x} y2={VB_H} />);
  }
  for (let lat = 20; lat <= 35; lat += 5) {
    const y = project(0, lat)[1];
    graticule.push(<line key={`lat${lat}`} x1={0} y1={y} x2={VB_W} y2={y} />);
  }

  return (
    <section className="relative px-4 py-20 overflow-hidden">
      <motion.div
        ref={ref}
        className="mx-auto max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="mb-10 text-center" variants={itemVariants}>
          <h2 className="mb-4 text-4xl font-bold tracking-wide text-wedding-burgundy md:text-5xl">
            The Journey
          </h2>
          <div className="mx-auto h-1 w-24 bg-gradient-to-r from-transparent via-wedding-gold to-transparent" />
          <p className="mx-auto mt-5 max-w-md text-base italic text-wedding-ink/80 md:text-lg">
            From Mahuva to the holy shrine of Imam Ali (a.s.), two gatherings,
            one blessed journey.
          </p>
        </motion.div>

        {/* Animated map */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-2xl border border-wedding-gold/50 bg-wedding-navy shadow-[0_14px_40px_rgba(12,24,41,0.35)]"
        >
          <div className="absolute inset-0 islamic-pattern opacity-[0.12]" />
          <div className="relative" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
            <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="absolute inset-0 h-full w-full" fill="none">
              <g stroke="#D8B97E" strokeOpacity="0.08" strokeWidth="1">
                {graticule}
              </g>
              <polygon
                points={LAND_POINTS}
                fill="#15243a"
                stroke="#D8B97E"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <text
                x={project(62, 19)[0]}
                y={project(62, 19)[1]}
                fill="#D8B97E"
                fillOpacity="0.4"
                fontSize="14"
                fontStyle="italic"
                textAnchor="middle"
              >
                Arabian Sea
              </text>

              {/* faint full route, also used to measure the plane's position */}
              <path
                ref={pathRef}
                d={arc}
                stroke="#D8B97E"
                strokeOpacity="0.35"
                strokeWidth="2"
                strokeDasharray="3 7"
              />
              {/* route that draws itself */}
              <motion.path
                d={arc}
                stroke="#D8B97E"
                strokeWidth="2.6"
                pathLength={1}
                strokeDasharray={1}
                initial={{ strokeDashoffset: reduce ? 0 : 1 }}
                animate={inView ? { strokeDashoffset: 0 } : {}}
                transition={{ duration: DURATION, delay: DELAY, ease: "easeInOut" }}
              />

              {/* pins */}
              {[from, to].map(([x, y], i) => (
                <g key={i}>
                  <motion.circle
                    cx={x}
                    cy={y}
                    fill="#D8B97E"
                    initial={{ r: 0 }}
                    animate={inView ? { r: 7 } : {}}
                    transition={{ duration: 0.6, delay: i === 0 ? 0.2 : DELAY + DURATION - 0.3 }}
                  />
                  {(i === 0 ? inView : arrived) && (
                    <motion.circle
                      cx={x}
                      cy={y}
                      fill="none"
                      stroke="#D8B97E"
                      strokeWidth="1.5"
                      animate={{ r: [8, 26], opacity: [0.7, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                </g>
              ))}

              {/* plane */}
              <g
                ref={planeRef}
                transform={`translate(${from[0]} ${from[1]}) rotate(-160)`}
                style={{ opacity: inView ? 1 : 0, transition: "opacity 0.6s" }}
              >
                <path d={PLANE} fill="#FFF9F1" stroke="#D8B97E" strokeWidth="1" />
              </g>
            </svg>

            {/* pin labels */}
            <div
              className="pointer-events-none absolute text-right leading-tight text-wedding-ivory"
              style={{
                left: `${(from[0] / VB_W) * 100}%`,
                top: `${(from[1] / VB_H) * 100}%`,
                transform: "translate(-88%, 14px)",
                width: "9rem",
              }}
            >
              <p className="text-[11px] font-semibold tracking-wide text-wedding-soft-gold sm:text-sm">
                {JOURNEY.stops[0].city}
              </p>
              <p className="text-[10px] opacity-80 sm:text-xs">{stops[0].event.name}</p>
            </div>
            <div
              className="pointer-events-none absolute leading-tight text-wedding-ivory"
              style={{
                left: `${(to[0] / VB_W) * 100}%`,
                top: `${(to[1] / VB_H) * 100}%`,
                transform: "translate(-12%, 14px)",
                width: "9rem",
              }}
            >
              <p className="text-[11px] font-semibold tracking-wide text-wedding-soft-gold sm:text-sm">
                {JOURNEY.stops[1].city}
              </p>
              <p className="text-[10px] opacity-80 sm:text-xs">{stops[1].event.name}</p>
            </div>
          </div>
        </motion.div>

        <motion.p
          className="mt-4 text-center text-sm tracking-widest text-wedding-gold-deep uppercase"
          initial={{ opacity: 0 }}
          animate={arrived ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          {JOURNEY.distance} · Mahuva to Najaf
        </motion.p>
      </motion.div>
    </section>
  );
}
