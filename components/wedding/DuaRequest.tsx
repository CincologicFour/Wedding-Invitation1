"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { containerVariants, itemVariants } from "@/lib/animations";
import { useTranslation } from "@/hooks/use-translation";
import { CONTACT } from "@/lib/constants";

export function DuaRequest() {
  const { t } = useTranslation();
  const [guest, setGuest] = useState("");
  const [sent, setSent] = useState(false);

  // Personal links (?guest=Name) add the guest's name to the message
  useEffect(() => {
    const name = new URLSearchParams(window.location.search).get("guest");
    if (name) setGuest(name);
  }, []);

  const message = `Mubarak! Duas for Ali & Saniya 🤲${guest ? `\n- ${guest}` : ""}`;
  const href = `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

  const handleClick = () => {
    setSent(true);
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.75 },
      colors: ["#B08A50", "#D8B97E", "#702D3A", "#D9B4AE"],
    });
  };

  return (
    <section className="relative flex items-center justify-center px-4 py-20 overflow-hidden">
      <motion.div
        className="relative z-10 w-full max-w-xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={itemVariants} className="invite-card rounded-[2rem] p-1.5">
          <div className="relative rounded-[1.6rem] border border-wedding-gold/40 px-6 py-10 text-center md:px-10">
            <span className="absolute left-3 top-3 text-wedding-gold">✦</span>
            <span className="absolute right-3 top-3 text-wedding-gold">✦</span>
            <span className="absolute bottom-3 left-3 text-wedding-gold">✦</span>
            <span className="absolute bottom-3 right-3 text-wedding-gold">✦</span>

            <p dir="rtl" className="font-arabic text-xl text-wedding-gold-deep md:text-2xl">
              اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-wide text-wedding-burgundy md:text-4xl">
              {t("dua_request.title")}
            </h2>
            <div className="mx-auto mt-3 h-1 w-24 bg-gradient-to-r from-transparent via-wedding-gold to-transparent" />

            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-wedding-ink/80 md:text-lg">
              {t("dua_request.subtitle")}
            </p>

            <motion.a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-wedding-burgundy px-10 py-4 text-lg font-semibold tracking-wide text-wedding-ivory shadow-[0_8px_24px_rgba(112,45,58,0.25)]"
            >
              {t("dua_request.send")}
            </motion.a>

            {sent && (
              <p className="mt-5 text-sm leading-relaxed text-wedding-gold-deep md:text-base">
                {t("dua_request.sent")}
              </p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
