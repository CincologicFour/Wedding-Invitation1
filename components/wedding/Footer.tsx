"use client";

import { motion } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/animations";
import { CONTACT, COUPLE } from "@/lib/constants";
import { Heart, Mail, Phone } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
  FaPinterestP,
} from "react-icons/fa6";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-wedding-burgundy text-wedding-ivory border-t-4 border-wedding-gold py-24 px-4 overflow-hidden">
      <motion.div
        className="max-w-5xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Contact Info */}
          <motion.div className="text-center" variants={itemVariants}>
            <h3 className="text-base md:text-2xl font-bold text-wedding-soft-gold mb-3 md:mb-4">
              Contact Us
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-wedding-soft-gold transition-colors text-sm md:text-base"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-wedding-soft-gold transition-colors text-sm md:text-base"
                >
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div className="text-center" variants={itemVariants}>
            <h3 className="text-base md:text-2xl font-bold text-wedding-soft-gold mb-3 md:mb-4">
              Quick Links
            </h3>
            <div className="space-y-2 text-sm md:text-base">
              <p className="block hover:text-wedding-soft-gold transition-colors">
                Events
              </p>
              <p className="block hover:text-wedding-soft-gold transition-colors">
                Dua Request
              </p>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            className="text-center sm:col-span-2 md:col-span-1"
            variants={itemVariants}
          >
            <h3 className="text-base md:text-2xl font-bold text-wedding-soft-gold mb-3 md:mb-4">
              Share Your Love
            </h3>
            <div className="flex justify-center gap-4">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-wedding-soft-gold transition-colors text-xl md:text-2xl"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-wedding-soft-gold transition-colors text-xl md:text-2xl"
              >
                <FaXTwitter />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-wedding-soft-gold transition-colors text-xl md:text-2xl"
              >
                <FaYoutube />
              </a>
            </div>
          </motion.div>
        </div>

        {/* With best compliments */}
        <motion.div className="mb-10 text-center" variants={itemVariants}>
          <p
            className="text-3xl text-wedding-soft-gold md:text-4xl"
            style={{ fontFamily: "var(--font-script), cursive" }}
          >
            With Best Compliments
          </p>
          <p className="mt-2 text-lg font-semibold tracking-wide md:text-2xl">
            {COUPLE.closingFrom}
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="w-full h-1 bg-gradient-to-r from-transparent via-wedding-soft-gold to-transparent mb-8"
          variants={itemVariants}
        />

        {/* Bottom content */}
        <motion.div
          className="text-center space-y-3 md:space-y-4"
          variants={itemVariants}
        >
          <div className="flex justify-center gap-2">
            <Heart className="w-4 h-4 md:w-5 md:h-5 text-wedding-soft-gold" />
            <p className="text-sm md:text-base">
              Thank you for celebrating with us
            </p>
            <Heart className="w-4 h-4 md:w-5 md:h-5 text-wedding-soft-gold" />
          </div>

          <p className="text-xs md:text-sm text-wedding-champagne/75">
            © {currentYear} {COUPLE.groom} & {COUPLE.bride}. All moments are precious.
          </p>

          <p className="text-xs md:text-sm text-wedding-champagne/75 px-4">
            "And of His signs is that He created for you mates from among
            yourselves..."
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
