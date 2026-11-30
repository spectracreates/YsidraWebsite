"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/L";
import { img, srcSet } from "@/lib/util";

// Scroll progress of an element through the viewport, 0 at start to 1 at end.
// Written to CSS as --p so all motion is transform/opacity driven by one variable.
function useScrollProgress(ref, { start = "top", vh = 1 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const H = window.innerHeight;
      const total = start === "top" ? r.height - H : r.height + H * vh;
      const done = start === "top" ? -r.top : H * vh - r.top;
      const p = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [ref, start, vh]);
}

/* 1. The cover opens: a real photo grows from an object to the whole screen while the headline parts. */
export function HeroCover({ image = "hc-stack", alt = "Hand-stitched YSIDRA journals" }) {
  const ref = useRef(null);
  useScrollProgress(ref);
  return (
    <section className="hx" ref={ref} aria-label="YSIDRA">
      <div className="hx-sticky">
        <div className="hx-photo">
          <img src={img(image, 1280)} srcSet={srcSet(image)} sizes="100vw" alt={alt} fetchPriority="high" decoding="async" />
        </div>
        <h1 className="hx-title">
          <span className="hx-l1"><span>Brands that work.</span></span>
          <span className="hx-l2"><span>Anywhere in the world.</span></span>
        </h1>
        <div className="hx-foot">
          <p>Strategy, design and books from Lagos, for organisations everywhere. We position brands, design how they show up, and put something in people’s hands they keep. Over two million notebooks made since 2017.</p>
          <div className="btn-row">
            <Link href="/quote" className="btn btn-o">Start a project</Link>
            <Link href="/work" className="btn btn-ghost">See the work</Link>
          </div>
        </div>
        <span className="hx-cue" aria-hidden="true"><i /></span>
      </div>
    </section>
  );
}

/* 2. Manifesto: words light up as you read. */
export function Manifesto({ text }) {
  const ref = useRef(null);
  useScrollProgress(ref, { start: "enter", vh: 0.6 });
  const words = text.split(" ");
  return (
    <section className="mf" ref={ref} aria-label="What we believe">
      <p className="mf-text">
        {words.map((w, i) => (
          <span key={i} style={{ "--i": i / words.length }}>{w} </span>
        ))}
      </p>
    </section>
  );
}

/* 3. Disciplines: giant rows, a real photo follows the cursor. */
export function Disciplines({ items }) {
  const [hover, setHover] = useState(-1);
  const pv = useRef(null);
  const move = (e) => {
    if (!pv.current) return;
    pv.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
  };
  return (
    <section className="dx" onPointerMove={move} onPointerLeave={() => setHover(-1)} aria-label="What we do">
      <div className="wrap">
        <h2 className="dx-h">One studio. Three disciplines. No handovers.</h2>
        <ul className="dx-list">
          {items.map((d, i) => (
            <li key={d.name} onPointerEnter={() => setHover(i)}>
              <Link href={d.href} className="dx-row">
                <span className="dx-name">{d.name}</span>
                <span className="dx-text">{d.text}</span>
                <span className="dx-tags">{d.tags.join(", ")}</span>
              </Link>
              <img className="dx-mobile" src={img(d.image, 800)} alt="" loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
      <div className={`dx-float${hover >= 0 ? " on" : ""}`} ref={pv} aria-hidden="true">
        {items.map((d, i) => (
          <img key={d.name} src={img(d.image, 800)} alt="" className={i === hover ? "cur" : ""} loading="lazy" decoding="async" />
        ))}
      </div>
    </section>
  );
}

/* 4. Selected work: a pinned horizontal reel on desktop, a swipe row on phones. */
export function WorkReel({ items }) {
  const ref = useRef(null);
  const track = useRef(null);
  useScrollProgress(ref);
  useEffect(() => {
    const set = () => {
      if (!track.current || !ref.current) return;
      const dist = Math.max(0, track.current.scrollWidth - window.innerWidth);
      ref.current.style.setProperty("--dist", `${dist}px`);
      ref.current.style.height = window.innerWidth > 900 ? `${window.innerHeight + dist}px` : "auto";
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  return (
    <section className="wr" ref={ref} aria-labelledby="wr-h">
      <div className="wr-sticky">
        <div className="wr-head wrap">
          <h2 id="wr-h">Selected work</h2>
          <Link href="/work" className="btn btn-ghost">All projects</Link>
        </div>
        <div className="wr-track" ref={track}>
          {items.map((w) => (
            <Link key={w.slug} href={`/work/${w.slug}`} className="wr-card">
              <div className="wr-ph"><img src={img(w.images[0], 800)} srcSet={srcSet(w.images[0])} sizes="(max-width: 900px) 80vw, 34vw" alt={`${w.title} for ${w.client}`} loading="lazy" decoding="async" /></div>
              <span className="wr-client">{w.client}</span>
              <span className="wr-title">{w.title}</span>
            </Link>
          ))}
        </div>
        <div className="wr-bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}

/* 5. Scale: one number, counted once. */
export function Scale() {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(2000000); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 2400);
        setN(Math.round(2000000 * (1 - Math.pow(1 - k, 4))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="sc" ref={ref} aria-label="Over two million notebooks">
      <div className="sc-num" aria-hidden="true">{n.toLocaleString("en-GB")}{n >= 2000000 ? "+" : ""}</div>
      <p className="sc-cap">notebooks made in Lagos since 2017, on desks in boardrooms, summits and homes. Five percent of every sale supports children in our community.</p>
    </section>
  );
}

/* 6. Studio clocks: one studio, working to your hours. */
const ZONES = [["Lagos", "Africa/Lagos", "Studio"], ["London", "Europe/London", ""], ["Dubai", "Asia/Dubai", ""], ["New York", "America/New_York", ""]];
export function Clocks() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const fmt = (tz) => (now ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }) : "--:--");
  return (
    <section className="ck" aria-labelledby="ck-h">
      <div className="wrap ck-in">
        <div>
          <h2 id="ck-h">Made in Lagos. Made for the world.</h2>
          <p>We brief, design and proof remotely, and ship finished work wherever your teams and guests are. Tell us your deadline and your time zone. We work to both.</p>
          <div className="btn-row" style={{ marginTop: 28 }}><Link href="/quote" className="btn btn-o">Brief us</Link><Link href="/worldwide" className="btn btn-ghost">Working with us from abroad</Link></div>
        </div>
        <ul className="ck-zones">
          {ZONES.map(([city, tz, tag]) => (
            <li key={city}><span className="ck-city">{city}{tag && <em>{tag}</em>}</span><span className="ck-time" suppressHydrationWarning>{fmt(tz)}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
