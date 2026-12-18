'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { stays } from '../lib/content';
import { book } from '../lib/book';

// Signature "Grow your bliss": the logo's frangipani, one petal per night. Tap, click, arrow keys,
// or (desktop) scroll through the held section to open petals; the real package or offer for that
// many nights opens out of the flower's heart beside it.
const PETAL = 'M0 0 C -16 -22 -44 -58 -36 -86 C -29 -110 10 -118 29 -100 C 44 -84 33 -42 0 0 Z';
const SCROLL_STEPS = [2, 3, 5];

export default function Bloom() {
  const [n, setN] = useState(2);
  const petals = useRef([]);
  const heart = useRef(null);
  const photo = useRef(null);
  const sec = useRef(null);
  const took = useRef(false);
  const first = useRef(true);

  // Open petals up to n; the rest fold back into a bud.
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const d = first.current || still ? 0 : 0.7;
    petals.current.forEach((g, i) => {
      const open = i < n;
      gsap.to(g, { scale: open ? 1 : 0.66, rotation: i * 72 + (open ? 0 : 22), svgOrigin: '0 0', duration: d, delay: d ? Math.abs(i - (n - 1)) * 0.05 : 0, ease: open ? 'back.out(1.5)' : 'power2.inOut' });
      g.querySelector('.p-fill').style.opacity = open ? 1 : 0;
    });
    gsap.to(heart.current, { attr: { r: 9 + n * 3.2 }, duration: d || 0, ease: 'back.out(2)' });
    if (!first.current && !still && photo.current) {
      gsap.fromTo(photo.current, { clipPath: 'circle(0% at 0% 50%)' }, { clipPath: 'circle(150% at 0% 50%)', duration: 0.9, ease: 'power2.inOut', clearProps: 'clipPath' });
      gsap.fromTo('.pk-text > *', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' });
    }
    first.current = false;
  }, [n]);

  // Decode every package photo shortly before the section arrives, so a petal tap never waits on an image.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      Object.values(stays).forEach((x) => { const i = new Image(); i.src = x.img; i.decode?.().catch(() => {}); });
    }, { rootMargin: '150% 0px' });
    io.observe(sec.current); return () => io.disconnect();
  }, []);

  // Desktop: the section holds while scrolling opens 2, 3, then 5 petals, until the visitor picks for themselves.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)', () => {
      const s = sec.current;
      s.classList.add('is-held'); s.style.setProperty('--hold', 1.4);
      const t = ScrollTrigger.create({
        trigger: s, start: () => `top ${document.querySelector('.hdr').offsetHeight}px`, end: 'bottom bottom',
        onUpdate: (self) => { if (took.current) return; const k = SCROLL_STEPS[Math.min(2, Math.floor(self.progress * 3))]; setN((v) => (v === k ? v : k)); },
      });
      ScrollTrigger.refresh();
      return () => { t.kill(); s.classList.remove('is-held'); s.style.removeProperty('--hold'); };
    });
    return () => mm.revert();
  }, []);

  const pick = (k) => { took.current = true; setN(Math.max(1, Math.min(5, k))); };
  const keys = (e) => {
    if (['ArrowRight', 'ArrowUp'].includes(e.key)) { e.preventDefault(); pick(n + 1); petals.current[Math.min(4, n)]?.focus(); }
    if (['ArrowLeft', 'ArrowDown'].includes(e.key)) { e.preventDefault(); pick(n - 1); petals.current[Math.max(0, n - 2)]?.focus(); }
  };
  const s = stays[n];

  return (
    <section className="packages sec dark" id="packages" ref={sec}>
      <div className="edge" aria-hidden="true" />
      <div className="stage in">
        <div className="pk-flower">
          <h2 data-t="chars">Grow your bliss</h2>
          <p className="lines">Every petal is a night. Open as many as you like, and the flower shows the stay that fits.</p>
          <p className="pk-hint">Tap a petal, or keep scrolling</p>
          <div className="flower-wrap">
            <svg viewBox="-122 -122 244 244" className="flower" role="radiogroup" aria-label="Nights" onKeyDown={keys}>
              <defs>
                <linearGradient id="petal" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-112">
                  <stop offset="0" stopColor="#EFA032" />
                  <stop offset="0.3" stopColor="#F6D04D" />
                  <stop offset="0.75" stopColor="#FBF1C4" />
                  <stop offset="1" stopColor="#FFFDF5" />
                </linearGradient>
                <radialGradient id="heart"><stop offset="0" stopColor="#FFF3C8" /><stop offset="1" stopColor="#E8892A" /></radialGradient>
              </defs>
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i} ref={(el) => (petals.current[i] = el)} className="petal" role="radio" aria-checked={i < n} aria-label={`${i + 1} ${i ? 'nights' : 'night'}`}
                  tabIndex={i === n - 1 ? 0 : -1} onClick={() => pick(i + 1)} transform={`rotate(${i * 72})`}>
                  <path d={PETAL} className="p-ghost" />
                  <path d={PETAL} className="p-fill" fill="url(#petal)" />
                </g>
              ))}
              <circle ref={heart} r="15" fill="url(#heart)" className="heart" />
            </svg>
            <p className="nights" aria-live="polite"><b>{n}</b> {n === 1 ? 'night' : 'nights'}</p>
          </div>
        </div>
        <div className="pk-panel">
          <div className="pk-photo petal-shape" ref={photo}><img src={s.img} alt={s.alt} loading="lazy" decoding="async" /></div>
          <div className="pk-text" key={n}>
            <h3>{s.name}</h3>
            <dl className="pk-price">{s.price.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <ul className="pk-items">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
            <button type="button" className="btn gold" onClick={() => book({ topic: 'Package', message: `I'd like the ${s.topic}.` })}>Reserve this stay</button>
          </div>
        </div>
      </div>
    </section>
  );
}
