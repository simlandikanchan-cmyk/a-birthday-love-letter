import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Countdown, Finale, Gallery, GiftBox, Hero, Lightbox, LoveLetter,
  QuotesCarousel, ReasonsCards, Timeline, WishCake
} from "./components/Experience.jsx";
import { CustomCursor, IntroGate, Loader, MusicToggle, Navbar, Particles } from "./components/Atmosphere.jsx";
import { content } from "./data/content.js";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [celebrating, setCelebrating] = useState(() => new URLSearchParams(window.location.search).get("birthday") === "1" || Date.now() >= new Date(content.birthday).getTime());
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const animationFrame = useRef(0);
  const celebrationFired = useRef(false);

  const celebrate = useCallback(() => setCelebrating(true), []);

  useEffect(() => {
    if (!entered || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1, autoRaf: false });
    const raf = (time) => {
      lenis.raf(time);
      animationFrame.current = window.requestAnimationFrame(raf);
    };
    animationFrame.current = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(animationFrame.current);
      lenis.destroy();
    };
  }, [entered]);

  useEffect(() => {
    document.title = `Happy Birthday ❤️ ${content.herName}`;
  }, []);

  useEffect(() => {
    if (!celebrating || celebrationFired.current) return;
    celebrationFired.current = true;
    [0, 240, 560].forEach((delay) => window.setTimeout(() => confetti({
      particleCount: 65,
      spread: 78,
      startVelocity: 34,
      gravity: 0.82,
      scalar: 0.85,
      origin: { x: 0.3 + Math.random() * 0.4, y: 0.46 },
      colors: ["#d4af69", "#f7e7bd", "#a7303a", "#fff4df"],
      disableForReducedMotion: true
    }), delay));
  }, [celebrating]);

  return <MotionConfig reducedMotion="user"><>
    <Loader />
    <MusicToggle />
    {entered && <motion.div className="site-shell" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}>
      <Particles />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero celebrating={celebrating} />
        <Countdown celebrate={celebrate} celebrating={celebrating} />
        <WishCake />
        <Timeline />
        <Gallery setLightbox={setLightboxIndex} />
        <QuotesCarousel />
        <ReasonsCards />
        <LoveLetter />
        <GiftBox />
        <Finale celebrate={celebrate} />
      </main>
      <footer className="site-footer"><span>MADE FOR {content.herName.toUpperCase()}, WITH CARE</span><FiHeartMark /><span>19 DECEMBER 2026</span></footer>
    </motion.div>}
    {!entered && <IntroGate onOpen={() => setEntered(true)} />}
    <AnimatePresence>{lightboxIndex !== null && <Lightbox index={lightboxIndex} setIndex={setLightboxIndex} close={() => setLightboxIndex(null)} />}</AnimatePresence>
  </></MotionConfig>;
}

function FiHeartMark() {
  return <span aria-hidden="true">♡</span>;
}
