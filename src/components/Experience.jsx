import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiHeart, FiMic, FiX } from "react-icons/fi";
import { content } from "../data/content.js";

const reveal = {
  hidden: { opacity: 0, y: 28, filter: "blur(5px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } }
};

function formatBirthday(options) {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "Asia/Kolkata" }).format(new Date(content.birthday));
}

function SectionHeading({ eyebrow, title, detail, id }) {
  return <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }}>
    <span className="eyebrow">{eyebrow}</span>
    <h2 id={id}>{title}</h2>
    {detail && <p>{detail}</p>}
  </motion.div>;
}

function burst(origin = { x: 0.5, y: 0.55 }) {
  confetti({ particleCount: 85, spread: 72, startVelocity: 36, gravity: 0.8, scalar: 0.85, origin, colors: ["#d4af69", "#f7e7bd", "#a7303a", "#fff4df"], disableForReducedMotion: true });
}

export function Countdown({ celebrate, celebrating }) {
  const target = new Date(content.birthday).getTime();
  const [time, setTime] = useState(() => Math.max(0, target - Date.now()));
  useEffect(() => {
    if (celebrating) return undefined;
    const update = () => {
      const remaining = Math.max(0, target - Date.now());
      setTime(remaining);
      if (!remaining) celebrate();
    };
    const timer = window.setInterval(update, 1000);
    update();
    return () => window.clearInterval(timer);
  }, [celebrate, celebrating, target]);

  const units = [
    ["Days", Math.floor(time / 86400000)],
    ["Hours", Math.floor((time / 3600000) % 24)],
    ["Minutes", Math.floor((time / 60000) % 60)],
    ["Seconds", Math.floor((time / 1000) % 60)]
  ];
  return <section className="countdown-section" id="countdown">
    <div className="countdown-glow" />
    <SectionHeading eyebrow={`19 December · ${content.herName} turns ${content.age}`} title={celebrating ? "Your day is here" : "The night is almost yours"} detail={celebrating ? "No more counting down. Hope today brings you plenty to smile about." : `Counting down to ${formatBirthday({ day: "numeric", month: "long", year: "numeric" })}`} />
    {celebrating ? <motion.div className="birthday-reveal" initial={{ opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }}><span>✦</span><p>Shubho Jonmodin</p><h3>Happy Birthday, {content.herName}</h3><span>✦</span></motion.div> :
      <div className="countdown-units">{units.map(([label, value]) => <div className="time-unit" key={label}><motion.span key={value} className="time-number" initial={{ opacity: 0.35, y: 8 }} animate={{ opacity: 1, y: 0 }}>{String(value).padStart(2, "0")}</motion.span><span className="time-label">{label}</span></div>)}</div>}
  </section>;
}

export function Hero({ celebrating }) {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const words = `Happy Birthday, ${content.herName}`.split(" ");
  let letterIndex = 0;
  return <section className="hero-section" id="top">
    <div className="hero-copy">
      <motion.span className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>{formatBirthday({ day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " · ")} &nbsp; / &nbsp; A CELEBRATION OF YOU</motion.span>
      <h1 className="hero-title" aria-label={`Happy Birthday, ${content.herName}`}>{words.map((word, wordIndex) => <React.Fragment key={word}>{wordIndex > 0 && " "}<span className="hero-word">{Array.from(word).map((letter) => {
        const index = letterIndex++;
        return <motion.span aria-hidden="true" key={`${letter}-${index}`} initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0)" }} transition={{ delay: 0.35 + index * 0.035, duration: 0.7 }}>{letter}</motion.span>;
      })}</span></React.Fragment>)}<span className="hero-heart">♡</span></h1>
      <div className="hero-age"><span />HELLO, {content.age}<span /></div>
      <p className="hero-subtitle">{celebrating ? "Hope today has good food, a long tea break, and all your favourite people." : "For the late walks, tea stops, and festival evenings I still remember."}</p>
      <a className="text-link" href="#countdown">I made a few more things for you <span>↘</span></a>
    </div>
    <motion.div className="hero-portrait" initial={{ opacity: 0, scale: 0.93, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.65 }}>
      <div className="portrait-arch">
        <video controls playsInline preload="metadata" poster={content.heroPhoto} aria-label={`A favourite Pujo night video for ${content.herName}`} onPlay={() => setVideoPlaying(true)} onPause={() => setVideoPlaying(false)} onEnded={() => setVideoPlaying(false)}>
          <source src={content.heroVideo} type="video/mp4" />
          Your browser does not support MP4 video.
        </video>
      </div>
      <span className="portrait-note" aria-live="polite" aria-atomic="true">{videoPlaying ? "Ready for biyebari" : "A favourite from Pujo night"}</span>
      <span className="portrait-star">✳</span>
    </motion.div>
    <a className="scroll-cue" href="#countdown" aria-label="Scroll to the birthday countdown"><span>THERE'S MORE BELOW</span><FiArrowDown /></a>
    <span className="hero-index">01 — 10</span>
  </section>;
}

export function WishCake() {
  const [lit, setLit] = useState(() => Array(9).fill(true));
  const [wished, setWished] = useState(false);
  const [blowing, setBlowing] = useState(false);
  const [counter, setCounter] = useState(27);
  const [micMessage, setMicMessage] = useState("");
  const audioContext = useRef(null);
  const streamRef = useRef(null);
  const frameRef = useRef(0);
  const blowTimer = useRef(null);
  const reduceMotion = useReducedMotion();
  const completeWish = (relightCandles = false) => {
    if (relightCandles) setLit(Array(9).fill(true));
    setWished(true);
    setMicMessage("");
    burst();
  };
  const extinguish = (index) => {
    if (!lit[index] || blowing) return;
    setLit((previous) => previous.map((isLit, candle) => candle === index ? false : isLit));
    if (lit.filter(Boolean).length === 1) completeWish();
  };
  const blowCandles = () => {
    if (wished || blowing) return;
    setBlowing(true);
    setLit(Array(9).fill(false));
    let number = 1;
    setCounter(number);
    blowTimer.current = window.setInterval(() => {
      if (number === 27) {
        window.clearInterval(blowTimer.current);
        blowTimer.current = null;
        setBlowing(false);
        completeWish(true);
        return;
      }
      number += 1;
      setCounter(number);
    }, reduceMotion ? 5 : 80);
  };
  const listenForBlow = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const Context = window.AudioContext || window.webkitAudioContext;
      audioContext.current = new Context();
      const source = audioContext.current.createMediaStreamSource(stream);
      const analyser = audioContext.current.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const values = new Uint8Array(analyser.frequencyBinCount);
      setMicMessage("Make a wish, then blow gently…");
      let loudFrames = 0;
      const listen = () => {
        analyser.getByteTimeDomainData(values);
        const volume = values.reduce((sum, value) => sum + Math.abs(value - 128), 0) / values.length;
        loudFrames = volume > 13 ? loudFrames + 1 : 0;
        if (loudFrames > 8) {
          blowCandles();
          setMicMessage("Your wish is on its way ✨");
          stream.getTracks().forEach((track) => track.stop());
          audioContext.current?.close();
          return;
        }
        frameRef.current = requestAnimationFrame(listen);
      };
      frameRef.current = requestAnimationFrame(listen);
    } catch {
      setMicMessage("Mic unavailable — tap a candle or use the button instead.");
    }
  };
  useEffect(() => () => {
    cancelAnimationFrame(frameRef.current);
    if (blowTimer.current) window.clearInterval(blowTimer.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    audioContext.current?.close();
  }, []);

  return <section className="wish-section section-pad" id="wish">
    <SectionHeading eyebrow="Before the candles go out" title="Make a wish" detail="Twenty-seven candles. Think of something good, then tap a flame—or let us do them all at once." />
    <motion.div className="cake-stage" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <div className="cake-halo" />
      <div className="candle-row">{lit.map((isLit, index) => <button className={`candle${isLit ? "" : " candle-out"}`} key={index} onClick={() => extinguish(index)} aria-label={isLit ? `Blow out candle ${index + 1}` : `Candle ${index + 1} is out`} disabled={!isLit || blowing}>
        {isLit && <span className="flame" />}{!isLit && <span className="smoke" />}
      </button>)}</div>
      <div className="cake-tier cake-top"><span aria-label={`Birthday count ${counter}`}>{counter}</span><i>✦</i></div><div className="cake-tier cake-bottom"><span>MADE OF MAGIC</span></div><div className="cake-plate" />
    </motion.div>
    <p className="cake-caption">A little wish, for the loveliest soul</p>
    <div className="cake-actions">
      <button className="button button-gold" onClick={blowCandles} disabled={wished || blowing}><FiHeart /> {wished ? "Wish made" : blowing ? "Making your wish…" : "Blow the candles"}</button>
      {!wished && !blowing && <button className="button button-outline" onClick={listenForBlow}><FiMic /> Try a little blow</button>}
    </div>
    {micMessage && <p className="mic-message" role="status">{micMessage}</p>}
    <AnimatePresence>{wished && <motion.p className="wish-message" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>May all your wishes come true <span>♡</span></motion.p>}</AnimatePresence>
    {reduceMotion && <span className="sr-only">Animations are reduced based on your device preference.</span>}
  </section>;
}

export function Timeline() {
  const [revealedMoments, setRevealedMoments] = useState({});
  return <section className="story-section section-pad" id="story">
    <SectionHeading eyebrow="A few good evenings" title="The moments I remember" detail="A walk, a tea stop, Pujo lights, and a photo beside Nandi. Nothing grand—just days I'm glad we had." />
    <div className="timeline">
      {content.moments.map((moment, index) => {
        const isRevealed = Boolean(revealedMoments[index]);
        return <motion.article className={`timeline-item${index % 2 ? " timeline-reverse" : ""}`} key={moment.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <div className={`timeline-image${isRevealed ? " timeline-image-open" : ""}`}>
            {moment.video ? isRevealed ? <video controls playsInline preload="metadata" aria-label={moment.alt}><source src={moment.video} type="video/mp4" /></video> : null : <img src={moment.image} alt={moment.alt} loading="lazy" decoding="async" />}
            {isRevealed ? <span className="photo-index">0{index + 1}</span> : <div className="timeline-veil" aria-hidden="true"><span>{moment.video ? "▶" : "✦"}</span><span>{moment.video ? "A CLIP FROM YOU" : `MEMORY 0${index + 1}`}</span><small>A MOMENT TO KEEP</small></div>}
          </div>
          <div className="timeline-copy"><span className="timeline-dot">✦</span>
            {isRevealed ? <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="eyebrow">{`A MEMORY · 0${index + 1}`}</span><h3>{moment.title}</h3><p className="bengali">{moment.bengali}</p><p>{moment.caption}</p>
            </motion.div> : <div className="timeline-unlock">
              <span className="eyebrow">{`${moment.video ? "A CLIP FROM YOU" : "A PHOTO FROM THAT DAY"} · 0${index + 1}`}</span>
              <button className="button button-outline memory-unlock" aria-expanded={isRevealed} onClick={() => setRevealedMoments((previous) => ({ ...previous, [index]: true }))}>Show me this one <span>✦</span></button>
            </div>}
          </div>
      </motion.article>;
      })}
    </div>
  </section>;
}

export function Lightbox({ index, setIndex, close }) {
  const touchStart = useRef(null);
  const photo = content.photos[index];
  const previous = () => setIndex((index + content.photos.length - 1) % content.photos.length);
  const next = () => setIndex((index + 1) % content.photos.length);
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => setZoomed(false), [index]);
  useEffect(() => {
    const keydown = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    document.addEventListener("keydown", keydown);
    document.body.classList.add("lightbox-open");
    return () => {
      document.removeEventListener("keydown", keydown);
      document.body.classList.remove("lightbox-open");
    };
  }, [close, index]);
  return <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
    <button className="lightbox-close" onClick={close} aria-label="Close photo viewer"><FiX /></button>
    <button className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); previous(); }} aria-label="Previous photo"><FiArrowLeft /></button>
    <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={(event) => {
      if (touchStart.current === null) return;
      const delta = event.changedTouches[0].clientX - touchStart.current;
      if (Math.abs(delta) > 48) delta > 0 ? previous() : next();
      touchStart.current = null;
    }}>
      <motion.img key={photo.image} src={photo.image} alt={photo.alt} className={zoomed ? "zoomed" : ""} onClick={() => setZoomed(!zoomed)} />
      <figcaption><span>{photo.caption}</span><small>{String(index + 1).padStart(2, "0")} / {String(content.photos.length).padStart(2, "0")} · Tap image to zoom</small></figcaption>
    </figure>
    <button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); next(); }} aria-label="Next photo"><FiArrowRight /></button>
  </motion.div>;
}

export function Gallery({ setLightbox }) {
  const [unwrapped, setUnwrapped] = useState({});
  return <section className="gallery-section section-pad" id="gallery">
    <SectionHeading eyebrow="The photo album" title="A few favourites" detail="Tap a cover to see the photo. Tap it again to open it." />
    <div className="gallery-grid">{content.photos.map((photo, index) => <motion.button className={`gallery-tile gallery-tile-${index % 5}${unwrapped[index] ? " gallery-unwrapped" : ""}`} key={`${photo.image}-${index}`} aria-label={unwrapped[index] ? `Open photo ${index + 1}: ${photo.alt}` : `Reveal photo ${index + 1}`} aria-pressed={Boolean(unwrapped[index])} onClick={() => {
      if (unwrapped[index]) setLightbox(index);
      else setUnwrapped((previous) => ({ ...previous, [index]: true }));
    }} whileHover={{ y: -6, rotate: index % 2 ? 1 : -1 }} whileTap={{ scale: 0.98 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.55, delay: (index % 4) * 0.07 }}>
      <img src={photo.image} alt={photo.alt} loading="lazy" decoding="async" style={{ objectPosition: photo.position, objectFit: photo.fit || "cover" }} />
      {unwrapped[index] ? <span className="gallery-overlay"><span>{photo.caption}</span><i>OPEN PHOTO ↗</i></span> : <motion.span className="gallery-curtain" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><i>✦ &nbsp; {String(index + 1).padStart(2, "0")} &nbsp; ✦</i><b>One of the good ones</b><small>TAP TO SEE</small></motion.span>}
    </motion.button>)}</div>
  </section>;
}

export function QuotesCarousel() {
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const touch = useRef(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => setRevealed(false), [active]);
  useEffect(() => {
    if (reduceMotion || !revealed) return undefined;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % content.quotes.length), 6500);
    return () => window.clearInterval(timer);
  }, [reduceMotion, revealed]);
  const change = (step) => setActive((index) => (index + step + content.quotes.length) % content.quotes.length);
  const quote = content.quotes[active];
  return <section className="quotes-section section-pad" id="quotes">
    <SectionHeading eyebrow="A few things I wanted to say" title="Birthday notes" detail="Pick a note. Some are from evenings I still think about." />
    <div className="quote-wrap" onTouchStart={(event) => { touch.current = event.touches[0].clientX; }} onTouchEnd={(event) => {
      if (touch.current !== null && Math.abs(event.changedTouches[0].clientX - touch.current) > 45) change(event.changedTouches[0].clientX < touch.current ? 1 : -1);
      touch.current = null;
    }}>
      <AnimatePresence mode="wait"><motion.article className="quote-card" key={active} initial={{ opacity: 0, y: 15, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0)" }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.55 }}>
        <span className="quote-index">{String(active + 1).padStart(2, "0")} / {String(content.quotes.length).padStart(2, "0")}</span>
        {revealed ? <>
          <span className="quote-mark">“</span>
          <span className="quote-card-kicker">A BIRTHDAY NOTE FOR {content.herName.toUpperCase()}</span>
          <p className={/[অ-হ]/.test(quote.text) ? "bengali" : ""}>{quote.text}</p>
          <span className="quote-attribution">{quote.by}</span>
        </> : <button className="quote-reveal" onClick={() => setRevealed(true)} aria-label={`Reveal birthday note ${active + 1}`}>
          <span className="quote-reveal-seal">✦</span>
          <span className="quote-card-kicker">A BIRTHDAY NOTE FOR {content.herName.toUpperCase()}</span>
          <span className="quote-reveal-title">Read this note</span>
          <small>NO. {String(active + 1).padStart(2, "0")}</small>
        </button>}
      </motion.article></AnimatePresence>
      <div className="quote-controls"><button onClick={() => change(-1)} aria-label="Previous quote"><FiArrowLeft /></button><div className="quote-dots">{content.quotes.map((item, index) => <button key={item.text} className={index === active ? "active" : ""} onClick={() => setActive(index)} aria-label={`Show quote ${index + 1}`} aria-current={index === active ? "true" : undefined} />)}</div><button onClick={() => change(1)} aria-label="Next quote"><FiArrowRight /></button></div>
    </div>
  </section>;
}

export function ReasonsCards() {
  const [flipped, setFlipped] = useState({});
  return <section className="reasons-section section-pad" id="reasons">
    <SectionHeading eyebrow="One for each year" title="27 things I like about you" detail="Some big, some small. Tap any card." />
    <div className="reasons-grid">{content.reasons.map((reason, index) => <motion.button className={`reason-card${flipped[index] ? " reason-flipped" : ""}`} key={index} onClick={() => setFlipped((cards) => ({ ...cards, [index]: !cards[index] }))} aria-pressed={Boolean(flipped[index])} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ delay: (index % 9) * 0.035 }}>
      <span className="reason-inner"><span className="reason-front"><i>♡</i><b>{String(index + 1).padStart(2, "0")}</b><small>tap to discover</small></span><span className="reason-back"><i>✦</i><span>{reason}</span></span></span>
    </motion.button>)}</div>
  </section>;
}

export function LoveLetter() {
  const [opened, setOpened] = useState(false);
  const [written, setWritten] = useState("");
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!opened) return undefined;
    if (reduceMotion) {
      setWritten(content.letter);
      return undefined;
    }
    let index = 0;
    const timer = window.setInterval(() => {
      index = Math.min(index + 5, content.letter.length);
      setWritten(content.letter.slice(0, index));
      if (index >= content.letter.length) window.clearInterval(timer);
    }, 28);
    return () => window.clearInterval(timer);
  }, [opened, reduceMotion]);
  return <section className="letter-section section-pad" id="letter">
    <SectionHeading eyebrow="Before the day is over" title="A note for you" detail="There were a few things I wanted to say properly." />
    <div className={`letter-scene${opened ? " letter-opened" : ""}`}>
      {!opened ? <motion.button className="envelope" onClick={() => setOpened(true)} whileHover={{ y: -5 }} aria-label="Open your birthday love letter">
        <span className="envelope-flap" /><span className="envelope-paper"><span>FOR {content.herName.toUpperCase()}</span><FiHeart /></span><span className="wax-seal"><FiHeart /></span>
        <span className="envelope-hint">tap to open</span>
      </motion.button> :
      <motion.article className="letter-paper" initial={{ opacity: 0, y: 60, rotateX: -10 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.9 }}>
        <span className="letter-topline">19 DECEMBER · A NOTE FOR {content.herName.toUpperCase()}</span><p className="typed-letter">{written}<span className="typing-cursor" /></p><span className="letter-end"><span>{content.myName}</span><FiHeart aria-hidden="true" /></span>
      </motion.article>}
    </div>
  </section>;
}

export function GiftBox() {
  const [opened, setOpened] = useState(false);
  const revealGift = () => {
    if (opened) return;
    setOpened(true);
    burst({ x: 0.5, y: 0.65 });
  };
  return <section className="gift-section section-pad" id="gift">
    <SectionHeading eyebrow="One more thing" title="Dinner, on me" detail="You pick the place. I'll take care of the rest." />
    <motion.button className={`gift-button${opened ? " gift-opened" : ""}`} onClick={revealGift} whileHover={!opened ? { y: -5, rotate: -1 } : {}} aria-label={opened ? "Your gift is open" : "Open your birthday gift"}>
      <span className="gift-glow" /><span className="gift-lid"><i /></span><span className="gift-box"><i /></span><span className="gift-bow">♡</span>
      {!opened && <span className="gift-tap">OPEN WHEN READY</span>}
    </motion.button>
    <AnimatePresence>{opened && <motion.div className="gift-reveal" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}><span>DINNER, ON ME</span><h3>{content.giftMessage}</h3><p>{content.giftFinePrint}</p></motion.div>}</AnimatePresence>
  </section>;
}

export function Finale({ celebrate }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  useEffect(() => {
    if (inView && revealed) {
      [0, 260, 680].forEach((delay) => window.setTimeout(() => burst({ x: 0.3 + Math.random() * 0.4, y: 0.32 }), delay));
    }
  }, [inView, revealed]);
  return <section className="finale-section" id="finale" ref={ref}>
    <div className="finale-stars" aria-hidden="true">✦　　·　　✧　　　　　·　　　✦</div>
    <motion.div className="finale-copy" initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1 }}>
      <AnimatePresence mode="wait" initial={false}>
        {revealed ? <motion.div className="finale-reveal" key="birthday" initial={{ opacity: 0, y: 16, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0)" }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.7 }}>
          <span className="eyebrow">19 DECEMBER · YOUR 27TH</span>
          <span className="finale-script">Happy Birthday</span><h2>{content.herName}</h2><p>Hope 27 is a good one. More evenings like the ones worth remembering.</p><span className="finale-heart">♡</span>
          <span className="signature">— {content.myName}</span>
          <button className="button button-outline replay-button" onClick={() => { celebrate(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Replay <span>✦</span></button>
        </motion.div> : <motion.div className="finale-reveal" key="teaser" initial={{ opacity: 0, y: 16, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0)" }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.7 }}>
          <span className="eyebrow">YOU MADE IT TO THE LAST PAGE</span>
          <span className="finale-script">One last thing</span>
          <p>There's something else I wanted you to see.</p>
          <button className="button button-gold finale-unlock" onClick={() => setRevealed(true)}>Show me <FiHeart /></button>
        </motion.div>}
      </AnimatePresence>
    </motion.div>
    <span className="finale-footnote">MADE WITH LOVE · FOR {content.herName.toUpperCase()} · 2026</span>
  </section>;
}
