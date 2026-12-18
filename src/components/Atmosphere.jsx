import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiHeart, FiMenu, FiVolume2, FiVolumeX, FiX } from "react-icons/fi";
import { content } from "../data/content.js";

const links = [
  ["countdown", "The countdown"],
  ["story", "Our moments"],
  ["gallery", "Photos"],
  ["reasons", "27 reasons"],
  ["letter", "A note"],
  ["finale", "One last thing"]
];

function sampleRoseCurve(points, samples = 24) {
  const [start, controlOne, controlTwo, end] = points;
  return Array.from({ length: samples }, (_, dot) => {
    const t = dot / (samples - 1);
    const inverse = 1 - t;
    return {
      x: inverse ** 3 * start[0] + 3 * inverse ** 2 * t * controlOne[0] + 3 * inverse * t ** 2 * controlTwo[0] + t ** 3 * end[0],
      y: inverse ** 3 * start[1] + 3 * inverse ** 2 * t * controlOne[1] + 3 * inverse * t ** 2 * controlTwo[1] + t ** 3 * end[1],
      radius: dot % 5 === 0 ? 1.25 : 0.9
    };
  });
}

const rosePetals = [
  [[72, 105], [51, 110], [34, 94], [37, 77]],
  [[37, 77], [30, 60], [37, 50], [49, 45]],
  [[49, 45], [40, 29], [51, 17], [66, 20]],
  [[66, 20], [72, 7], [88, 13], [93, 28]],
  [[93, 28], [112, 29], [117, 47], [106, 59]],
  [[106, 59], [117, 78], [100, 101], [82, 105]],
  [[82, 105], [78, 108], [75, 108], [72, 105]],
  [[49, 45], [58, 42], [67, 48], [73, 58]],
  [[73, 58], [91, 63], [96, 79], [83, 89]],
  [[83, 89], [73, 98], [61, 88], [61, 76]],
  [[61, 76], [55, 64], [66, 56], [78, 58]],
  [[78, 58], [92, 61], [92, 76], [80, 81]],
  [[80, 81], [72, 86], [66, 78], [72, 71]],
  [[72, 71], [73, 66], [79, 67], [77, 73]]
].map((curve) => sampleRoseCurve(curve));

const roseCore = Array.from({ length: 56 }, (_, dot) => {
  const angle = (dot / 55) * Math.PI * 5;
  const radius = 1 + (dot / 55) * 11;
  return {
    x: 72 + radius * Math.cos(angle),
    y: 70 + radius * Math.sin(angle),
    radius: dot % 5 === 0 ? 1.2 : 0.8
  };
});

export function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1550);
    return () => window.clearTimeout(timer);
  }, []);
  return <AnimatePresence>{visible && <motion.div className="loader" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55 }}>
    <motion.svg className="loader-rose" viewBox="0 0 144 190" role="img" aria-label="A dotted rose with curling petals, stem, and leaves" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      <defs>
        <linearGradient id="rose-dot-petal" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f4d6bd" /><stop offset=".48" stopColor="#d98578" /><stop offset="1" stopColor="#922d3b" /></linearGradient>
        <linearGradient id="rose-dot-gold" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f4e3b7" /><stop offset=".55" stopColor="#d4af69" /><stop offset="1" stopColor="#a96858" /></linearGradient>
      </defs>
      <motion.circle cx="72" cy="70" r="52" fill="none" stroke="rgba(212,175,105,.24)" strokeWidth=".7" strokeDasharray="1 5" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 0.15, duration: 1 }} />
      {rosePetals.map((petal, index) => <motion.g key={index} fill="url(#rose-dot-petal)" style={{ transformBox: "fill-box", transformOrigin: "center" }} initial={{ opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12 + index * 0.055, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}>
        {petal.map((dot, dotIndex) => <circle key={dotIndex} cx={dot.x} cy={dot.y} r={dot.radius} />)}
      </motion.g>)}
      <motion.g fill="#f3d9a1" initial={{ opacity: 0, scale: 0.45 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.62, duration: 0.65 }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        {roseCore.map((dot, index) => <circle key={index} cx={dot.x} cy={dot.y} r={dot.radius} />)}
      </motion.g>
      <motion.path d="M72 104c-1 22 2 43-1 68M70 133c-10-15-23-18-35-12 5 13 19 20 35 16m1-19c11-15 24-17 36-10-6 13-19 18-36 14" fill="none" stroke="url(#rose-dot-gold)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1 4" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }} transition={{ delay: 0.5, duration: 0.9 }} />
      <motion.circle cx="72" cy="70" r="2" fill="#fff1ce" animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.2, 0.9] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
    </motion.svg>
    <span className="loader-kicker">19 DECEMBER · {content.herName.toUpperCase()}'S BIRTHDAY</span>
    <span className="loader-title">A little rose for you</span>
    <span className="loader-line" />
  </motion.div>}</AnimatePresence>;
}

export function IntroGate({ onOpen }) {
  const [opening, setOpening] = useState(false);
  const open = () => {
    setOpening(true);
    window.dispatchEvent(new Event("birthday:music"));
    window.setTimeout(onOpen, 2600);
  };
  return (
    <AnimatePresence>
      {!opening && <motion.div className="intro-gate" role="dialog" aria-modal="true" aria-label="Birthday surprise" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.8 }}>
        <div className="intro-orbit"><FiHeart aria-hidden="true" /></div>
        <p className="eyebrow">A little something, just for you</p>
        <h1 className="intro-title">Tomar jonno ekta<br /><em>chhoto surprise</em> <span>✦</span></h1>
        <button className="button button-gold intro-button" onClick={open}>Tap to open <span aria-hidden="true">🤍</span></button>
        <span className="intro-foot">{`19 DECEMBER · ${content.herName.toUpperCase()}'S 27TH`}</span>
      </motion.div>}
      {opening && <motion.div className="curtain-transition" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
        <motion.div className="intro-reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.8 }}>
          <motion.img src={content.introRevealPhoto} alt={content.introRevealAlt} initial={{ opacity: 0, scale: 0.82, y: 22, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.55, duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }} />
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7 }}>FOR YOUR 27TH, {content.herName.toUpperCase()}</motion.span>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }}>A little wish, just for you</motion.p>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  );
}

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState("");
  const trackRequested = useRef(false);
  const [audio] = useState(() => {
    const instance = new Audio("/music.mp3");
    instance.loop = true;
    instance.volume = 0.35;
    return instance;
  });
  useEffect(() => {
    const failed = () => {
      setPlaying(false);
      if (trackRequested.current) {
        setNotice("No music track was added, but your surprise is ready.");
        window.setTimeout(() => setNotice(""), 3800);
      }
    };
    const startForIntro = () => { toggle(false); };
    audio.addEventListener("error", failed);
    window.addEventListener("birthday:music", startForIntro);
    return () => {
      audio.pause();
      audio.removeEventListener("error", failed);
      window.removeEventListener("birthday:music", startForIntro);
    };
  }, [audio]);

  const toggle = async (showNotice = true) => {
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    trackRequested.current = showNotice;
    try {
      await audio.play();
      setPlaying(true);
      setNotice("");
      trackRequested.current = true;
    } catch {
      if (showNotice) {
        setNotice("No music track was added, but your surprise is ready.");
        window.setTimeout(() => setNotice(""), 3800);
      }
    }
  };
  return <>
    <button className="music-toggle" onClick={() => toggle()} aria-label={playing ? "Mute background music" : "Play background music"} title={playing ? "Mute music" : "Play music"}>
      {playing ? <FiVolume2 /> : <FiVolumeX />}<span>{playing ? "Sound on" : "Sound off"}</span>
    </button>
    <AnimatePresence>{notice && <motion.div className="music-notice" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{notice}</motion.div>}</AnimatePresence>
  </>;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="floating-nav" aria-label="Page sections">
      <a className="nav-brand" href="#top" aria-label="Back to beginning"><FiHeart /></a>
      <button className="nav-menu-toggle" aria-expanded={open} aria-label={open ? "Close section menu" : "Open section menu"} onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
      <div className={`nav-links${open ? " nav-links-open" : ""}`}>
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
    </nav>
  );
}

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -40, y: -40 });
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    setEnabled(true);
    let frame = 0;
    let nextX = -40;
    let nextY = -40;
    const move = (event) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (!frame) frame = requestAnimationFrame(() => {
        setPosition({ x: nextX, y: nextY });
        frame = 0;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return enabled ? <span className="custom-cursor" style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }} aria-hidden="true" /> : null;
}

export function Particles() {
  const particles = useMemo(() => Array.from({ length: 22 }, (_, index) => ({
    id: index,
    left: `${(index * 47 + 13) % 100}%`,
    delay: `${(index % 9) * -1.7}s`,
    duration: `${12 + (index % 8) * 2}s`,
    size: `${2 + (index % 3)}px`
  })), []);
  return <div className="atmosphere" aria-hidden="true">
    {particles.map((particle) => <i className={`dust dust-${particle.id % 4}`} key={particle.id} style={{ left: particle.left, animationDelay: particle.delay, animationDuration: particle.duration, width: particle.size, height: particle.size }} />)}
    {particles.slice(0, 7).map((particle, index) => <i className="petal" key={`petal-${particle.id}`} style={{ left: `${(index * 17 + 5) % 100}%`, animationDelay: `${index * -4}s`, animationDuration: `${21 + index * 2}s` }} />)}
  </div>;
}
