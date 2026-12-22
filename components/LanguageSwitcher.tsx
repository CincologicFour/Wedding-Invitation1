"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useWedding } from "@/contexts/WeddingContext";
import { Language } from "@/lib/translations";

const languages: { code: Language; name: string }[] = [
  { code: "en", name: "English" },
  { code: "ur", name: "اردو" },
  { code: "hi", name: "हिन्दी" },
];

export function LanguageSwitcher() {
  const { language, setLanguage } = useWedding();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = languages.find((l) => l.code === language);

  return (
    <div ref={ref} className="fixed top-4 right-4 md:top-6 md:right-6 z-50">
      {/* 🌐 Main Button */}
      <motion.button
        onClick={() => setOpen((prev) => !prev)}
        whileTap={{ scale: 0.95 }}
        className="
          flex items-center justify-center
          
          /* 📱 Mobile (circle) */
          w-10 h-10 text-xs font-semibold rounded-full
          
          /* 💻 Desktop */
          md:w-auto md:h-auto md:px-4 md:py-2 md:rounded-full md:text-sm
          
          bg-white/70 border border-wedding-gold/30
          text-wedding-burgundy tracking-wide
          shadow-[0_6px_20px_rgba(112,45,58,0.18)]
        "
      >
        {/* 📱 Mobile → show code */}
        <span className="md:hidden uppercase">{current?.code}</span>

        {/* 💻 Desktop → show full name */}
        <span className="hidden md:inline">{current?.name}</span>
      </motion.button>

      {/* ✨ Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="
              absolute right-0 top-full mt-2 w-36
              rounded-xl
              bg-white/70 border border-wedding-gold/30
              shadow-[0_14px_34px_rgba(112,45,58,0.2)]
              overflow-hidden
            "
          >
            {languages.map((lang) => {
              const isActive = language === lang.code;

              return (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setOpen(false);
                  }}
                  className={`
                    w-full text-left px-4 py-2 text-sm transition-all
                    ${
                      isActive
                        ? "text-wedding-burgundy bg-wedding-blush/40"
                        : "text-wedding-ink/80 hover:bg-wedding-blush/20"
                    }
                  `}
                >
                  {lang.name}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
