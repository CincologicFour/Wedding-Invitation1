"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, MapPin, RotateCw } from "lucide-react";
import { EVENTS, googleCalendarUrl } from "@/lib/constants";
import { containerVariants, itemVariants } from "@/lib/animations";
import { ArchFrame } from "@/components/wedding/ArchFrame";

type EventItem = (typeof EVENTS)[number];

const LABEL = "uppercase tracking-[0.2em] font-semibold";

function FlipCard({ event }: { event: EventItem }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  const face: React.CSSProperties = {
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  };

  return (
    <div
      className="mx-auto [container-type:inline-size]"
      style={{
        width: "min(84vw, 330px)",
        aspectRatio: "400 / 560",
        perspective: 1400,
      }}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-label={`${event.name} - tap to flip`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="relative h-full w-full cursor-pointer outline-none"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* FRONT */}
        <div className="absolute inset-0" style={face}>
          <ArchFrame fill="rgba(255,253,248,0.95)" />
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
            style={{ padding: "22cqw 13cqw 12cqw" }}
          >
            <div
              className="overflow-hidden rounded-full border-2 border-wedding-gold/60 bg-white shadow-md"
              style={{ width: "28cqw", height: "28cqw" }}
            >
              <img
                src={event.image}
                alt={event.name}
                className={
                  event.id === "mehfil"
                    ? "h-full w-full object-contain p-2"
                    : "h-full w-full object-cover scale-110"
                }
              />
            </div>

            <h3
              className="font-bold text-wedding-burgundy"
              style={{ fontSize: "7.2cqw", marginTop: "3.5cqw", lineHeight: 1.15 }}
            >
              {event.name}
            </h3>

            <div className="my-[2.6cqw] h-px w-[22cqw] bg-gradient-to-r from-transparent via-wedding-gold to-transparent" />

            <p className={`${LABEL} text-wedding-gold-deep`} style={{ fontSize: "3.2cqw" }}>
              Date
            </p>
            <p className="font-semibold text-wedding-burgundy" style={{ fontSize: "5.8cqw" }}>
              {event.dateLabel}
            </p>

            {event.time && (
              <>
                <p
                  className={`${LABEL} text-wedding-gold-deep`}
                  style={{ fontSize: "3.2cqw", marginTop: "2.4cqw" }}
                >
                  Time
                </p>
                <p className="font-semibold text-wedding-burgundy" style={{ fontSize: "5.4cqw" }}>
                  {event.time}
                </p>
              </>
              
            )}
            {event.note && (
  <p
    className="font-bold italic text-wedding-burgundy"
    style={{
      fontSize: "3.5cqw",
      marginTop: "2.5cqw",
      lineHeight: 1.4,
      maxWidth: "90%",
    }}
  >
    {event.note}
  </p>
)}

            <p
              className="absolute flex items-center gap-1 text-wedding-gold-deep/80"
              style={{ bottom: "6.5cqw", fontSize: "3.3cqw" }}
            >
              <RotateCw style={{ width: "3.6cqw", height: "3.6cqw" }} />
              Tap to see venue
            </p>
          </div>
        </div>

        {/* BACK */}
        <div className="absolute inset-0" style={{ ...face, transform: "rotateY(180deg)" }}>
          <ArchFrame fill="#702D3A" stroke="#D8B97E" />
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center text-wedding-ivory"
            style={{ padding: "22cqw 13cqw 12cqw" }}
          >
            <p className={`${LABEL} text-wedding-soft-gold`} style={{ fontSize: "3.2cqw" }}>
              Venue
            </p>
            <h3
              className="font-bold"
              style={{ fontSize: "6.6cqw", marginTop: "1.6cqw", lineHeight: 1.2 }}
            >
              {event.venue}
            </h3>
            <p
              className="text-wedding-champagne/85"
              style={{ fontSize: "4.2cqw", marginTop: "1.6cqw" }}
            >
              {event.address}
            </p>

            <div className="my-[3.2cqw] h-px w-[22cqw] bg-gradient-to-r from-transparent via-wedding-soft-gold to-transparent" />

            <div className="flex w-full flex-col items-center" style={{ gap: "2.6cqw" }}>
              <a
                href={event.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2 rounded-full border border-wedding-soft-gold text-wedding-soft-gold transition-colors hover:bg-wedding-soft-gold hover:text-wedding-burgundy"
                style={{ fontSize: "3.8cqw", padding: "2.4cqw 6cqw", width: "100%" }}
              >
                <MapPin style={{ width: "4.2cqw", height: "4.2cqw" }} />
                Open in Maps
              </a>
              <a
                href={googleCalendarUrl(event)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2 rounded-full bg-wedding-soft-gold text-wedding-burgundy transition-colors hover:bg-wedding-ivory"
                style={{ fontSize: "3.8cqw", padding: "2.4cqw 6cqw", width: "100%" }}
              >
                <CalendarPlus style={{ width: "4.2cqw", height: "4.2cqw" }} />
                Add to Calendar
              </a>
            </div>

            <p
              className="absolute flex items-center gap-1 text-wedding-champagne/70"
              style={{ bottom: "6.5cqw", fontSize: "3.3cqw" }}
            >
              <RotateCw style={{ width: "3.6cqw", height: "3.6cqw" }} />
              Tap to flip back
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function EventsTimeline() {
  return (
    <section className="relative flex items-center justify-center px-4 py-20 overflow-hidden">
      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="text-center mb-14" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-wedding-burgundy mb-4 tracking-wide">
            Wedding Events
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-wedding-gold to-transparent mx-auto" />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[420px] w-[700px] max-w-full rounded-full bg-wedding-gold/10 blur-3xl" />
        </div>

        <div className="relative flex flex-col items-center gap-12 md:flex-row md:justify-center md:gap-14">
          {EVENTS.map((event) => (
            <motion.div key={event.id} variants={itemVariants}>
              <FlipCard event={event} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
