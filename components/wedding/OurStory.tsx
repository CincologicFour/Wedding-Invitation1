"use client";

import { motion } from "framer-motion";
import { STORY_PHOTOS } from "@/lib/constants";
import { containerVariants, itemVariants } from "@/lib/animations";

export function OurStory() {
  // Stays hidden until you add photos to STORY_PHOTOS in lib/constants.ts
  if (STORY_PHOTOS.length === 0) return null;

  return (
    <section className="relative px-4 py-20 overflow-hidden">
      <motion.div
        className="mx-auto max-w-5xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="mb-14 text-center" variants={itemVariants}>
          <h2 className="mb-4 text-4xl font-bold tracking-wide text-wedding-burgundy md:text-5xl">
            Our Story
          </h2>
          <div className="mx-auto h-1 w-24 bg-gradient-to-r from-transparent via-wedding-gold to-transparent" />
        </motion.div>

        <div className="flex flex-wrap items-start justify-center gap-8 md:gap-10">
          {STORY_PHOTOS.map((photo, i) => (
            <motion.figure
              key={photo.src}
              variants={itemVariants}
              className={`text-center ${i % 2 === 1 ? "md:mt-10" : ""}`}
            >
              {/* arch-shaped photo frame */}
              <div
                className="mx-auto overflow-hidden border-[3px] border-wedding-gold/70 bg-white shadow-[0_10px_30px_rgba(112,45,58,0.15)]"
                style={{
                  width: "min(70vw, 240px)",
                  aspectRatio: "3 / 4",
                  borderRadius: "999px 999px 14px 14px",
                  outline: "1px solid rgba(176,138,80,0.45)",
                  outlineOffset: "5px",
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption ?? "Our story"}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              {photo.caption && (
                <figcaption className="mt-5 text-lg italic text-wedding-burgundy">
                  {photo.caption}
                </figcaption>
              )}
            </motion.figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
