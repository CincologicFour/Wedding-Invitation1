"use client";

import { useState, useRef } from "react";
import { WeddingProvider } from "@/contexts/WeddingContext";
import { WelcomeScreen } from "@/components/wedding/WelcomeScreen";
import { Hero } from "@/components/wedding/Hero";
import { QuranVerse } from "@/components/wedding/QuranVerse";
import { Countdown } from "@/components/wedding/Countdown";
import { Journey } from "@/components/wedding/Journey";
import { EventsTimeline } from "@/components/wedding/EventsTimeline";
import { VenueMap } from "@/components/wedding/VenueMap";
import { OurStory } from "@/components/wedding/OurStory";
import { DuaRequest } from "@/components/wedding/DuaRequest";
import { DuaSection } from "@/components/wedding/DuaSection";
import { GeoDivider } from "@/components/wedding/GeoDivider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Footer } from "@/components/wedding/Footer";
import { Play, Pause } from "lucide-react";

export default function Home() {
  // entered: the invitation is mounted (starts the moment the doors begin to open)
  // showWelcome: the doors are still on screen
  const [entered, setEntered] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleEnterInvitation = () => {
    setEntered(true);
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <WeddingProvider>
      <main>
        <audio ref={audioRef} loop>
          <source src="/music/Mai-Pottu.mp3" type="audio/mpeg" />
        </audio>
        <LanguageSwitcher />
        {entered && (
          <button
            onClick={toggleMusic}
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 text-wedding-burgundy bg-white/85 border border-wedding-gold/40 rounded-full shadow-[0_6px_20px_rgba(112,45,58,0.18)] hover:bg-white transition-all duration-300"
            aria-label={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </button>
        )}

        {entered && (
          <div>
            <Hero />
            <GeoDivider />
            <QuranVerse />
            <GeoDivider />
            <Countdown />
            <GeoDivider />
            <Journey />
            <GeoDivider />
            <EventsTimeline />
            <GeoDivider />
            <VenueMap />
            <OurStory />
            <GeoDivider />
            <DuaRequest />
            <GeoDivider />
            <DuaSection />
            <Footer />
          </div>
        )}

        {showWelcome && (
          <WelcomeScreen
            onEnter={handleEnterInvitation}
            onOpened={() => setShowWelcome(false)}
          />
        )}
      </main>
    </WeddingProvider>
  );
}
