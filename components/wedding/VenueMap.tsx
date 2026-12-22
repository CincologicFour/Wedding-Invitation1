"use client";

import { motion } from "framer-motion";
import { EVENTS } from "@/lib/constants";
import { containerVariants, itemVariants } from "@/lib/animations";
import { MapPin, Clock } from "lucide-react";

export function VenueMap() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center px-4 py-24 overflow-hidden">
      <motion.div
        className="max-w-4xl w-full mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Title */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold text-wedding-burgundy  mb-4 tracking-wide">
            Venue & Location
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-wedding-gold to-transparent mx-auto" />

          <p className="text-wedding-ink/70 mt-4 text-lg">
            Tap below to open each venue in Google Maps
          </p>
        </motion.div>

        {/* Venue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {EVENTS.map((event) => (
            <motion.div
              key={event.id}
              className="bg-white/70 border border-wedding-gold/30 rounded-3xl shadow-[0_8px_30px_rgba(112,45,58,0.10)] overflow-hidden relative p-6 md:p-8"
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.03,
                boxShadow: "0 10px 40px rgba(255, 215, 0, 0.25)",
              }}
            >
              <h3 className="text-xl md:text-2xl font-bold text-wedding-burgundy mb-4">
                {event.name}
              </h3>

              <div className="space-y-3 md:space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-wedding-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-wedding-gold text-sm md:text-base">
                      {event.venue}
                    </p>
                    <p className="text-xs md:text-sm text-wedding-ink/80">
                      {event.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock className="w-4 h-4 md:w-5 md:h-5 text-wedding-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-wedding-gold text-sm md:text-base">
                      {event.dateLabel}
                    </p>
                    {event.time && (
                      <p className="text-xs md:text-sm text-wedding-ink/80">
                        {event.time}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <a href={event.mapsLink} target="_blank" rel="noopener noreferrer">
                <motion.button
                  className="w-full mt-4 md:mt-6 py-2 md:py-3 bg-wedding-burgundy text-wedding-ivory font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all text-sm md:text-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Directions
                </motion.button>
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
