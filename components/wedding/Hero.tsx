"use client";

import { motion } from "framer-motion";
import {
  containerVariants,
  itemVariants,
  lanternSwing,
} from "@/lib/animations";
import { useTranslation } from "@/hooks/use-translation";
import { COUPLE } from "@/lib/constants";
import { Monogram } from "@/components/wedding/Monogram";

const SCRIPT = { fontFamily: "var(--font-script), 'Pinyon Script', cursive" };
const SERIF = {
  fontFamily: "var(--font-soft-serif), 'Cormorant Garamond', Georgia, serif",
};
const ARABIC = { fontFamily: "var(--font-amiri), serif" };

const INK = "#5A2230";
const GOLD = "#9A7438";

function Ornament() {
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden>
      <span
        className="h-px w-14 sm:w-24"
        style={{ background: `linear-gradient(to right, transparent, ${GOLD})` }}
      />
      <span style={{ color: GOLD }} className="text-sm leading-none">
        ❖
      </span>
      <span
        className="h-px w-14 sm:w-24"
        style={{ background: `linear-gradient(to left, transparent, ${GOLD})` }}
      />
    </div>
  );
}

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero-frame">
      {/* Hanging lanterns */}
      <motion.img
        src="/images/lamp1.png"
        alt=""
        className="absolute top-0 left-[0.5%] w-[22vw] min-w-[84px] sm:w-[14vw] md:w-[9vw] lg:w-[7vw] z-10 pointer-events-none"
        style={{ transformOrigin: "top center" }}
        variants={lanternSwing}
        animate="animate"
      />
      <motion.img
        src="/images/lamp1.png"
        alt=""
        className="absolute top-0 right-[3%] w-[22vw] min-w-[84px] sm:w-[14vw] md:w-[9vw] lg:w-[7vw] z-10 pointer-events-none"
        style={{ transformOrigin: "top center" }}
        variants={lanternSwing}
        animate="animate"
        transition={{ delay: 1 }}
      />

      {/* Save the date */}
      <motion.div
        className="relative z-20 shrink-0"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="tracking-[0.3em] text-[10px] sm:text-xs md:text-sm uppercase"
          style={{ color: GOLD }}
        >
          Save The Date : 10<sup className="text-[8px] sm:text-[10px]">th</sup>{" "}
          January 2027
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="w-32 sm:w-40 h-[2px] mx-auto mt-2 bg-gradient-to-r from-transparent via-wedding-gold to-transparent"
        />
      </motion.div>

      {/* Everything else, in one frame */}
      <motion.div
        className="hero-mid relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Bismillah */}
        <motion.p
          variants={itemVariants}
          dir="rtl"
          className="hero-bismillah"
          style={{ ...ARABIC, color: GOLD }}
        >
          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </motion.p>

        {/* Grandparents invite */}
        <motion.div variants={itemVariants}>
          <p className="hero-host-names" style={{ ...SERIF, color: GOLD, fontWeight: 600 }}>
            {COUPLE.groomGrandparents}
          </p>
          <p className="hero-host-text" style={{ ...SERIF, color: INK }}>
            {t("hero.solicit")}
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Ornament />
        </motion.div>

        {/* Groom · Monogram · Bride */}
        <motion.div variants={itemVariants} className="hero-couple">
          <div>
            <h1 className="hero-name name-shimmer" style={SCRIPT}>
              {COUPLE.groom}
            </h1>
            <p className="hero-rel" style={{ ...SERIF, color: INK }}>
              {t("hero.son_of")}
            </p>
            <p className="hero-parents" style={{ ...SERIF, color: GOLD }}>
              {COUPLE.groomParents}
            </p>
          </div>

          <Monogram className="hero-mono" />

          <div>
            <h1 className="hero-name name-shimmer" style={SCRIPT}>
              {COUPLE.bride}
            </h1>
            <p className="hero-rel" style={{ ...SERIF, color: INK }}>
              {t("hero.daughter_of")}
            </p>
            <p className="hero-parents" style={{ ...SERIF, color: GOLD }}>
              {COUPLE.brideParents}
            </p>
          </div>
        </motion.div>

        {/* Closing invitation */}
        <motion.div variants={itemVariants}>
          <p className="hero-closing-lead" style={{ ...SERIF, color: INK }}>
            {t("hero.families")}
          </p>
          <p className="hero-closing" style={{ ...SERIF, color: GOLD }}>
            {t("hero.invite")}
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <div
        className="relative z-10 flex flex-col items-center shrink-0"
        style={{ color: GOLD }}
      >
        <span className="text-[10px] tracking-widest uppercase">
          {t("hero.scroll")}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-lg leading-none"
        >
          ↓
        </motion.div>
      </div>
    </section>
  );
}
