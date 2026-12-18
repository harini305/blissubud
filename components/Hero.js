'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { heroSlides } from '../lib/content';
import { book } from '../lib/book';
import { lobes } from '../lib/bloom';

// "Golden heart bloom": the next photo opens from a warm point, like the frangipani's yellow heart
// spreading to its white petal edge. Five soft lobes, a gold rim that fades as it reaches the frame.
// Origin, lobe turn and rim warmth change on every slide; a tap on the photo blooms from that point.
const HOLD = 6200;

export default function Hero() {
  const root = useRef(null);
  const slides = useRef([]);
  const zooms = useRef([]);
  const rim = useRef(null);
  const [cur, setCur] = useState(0);
  const [ready, setReady] = useState(false); // slides after the first load once the page has finished loading
  useEffect(() => {
    const go = () => setReady(true);
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
    return () => removeEventListener('load', go);
  }, []);
  const st = useRef({ cur: 0, busy: false, turn: 0, timer: 0, visible: true });
  const [form, setForm] = useState({ arrival: '', departure: '', adults: '2', children: '0' });

  useEffect(() => {
    const s = st.current;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const zoom = (i) => {
      gsap.killTweensOf(zooms.current[i]);
      if (!still) gsap.fromTo(zooms.current[i], { scale: 1 }, { scale: 1.05, duration: 9, ease: 'sine.inOut', force3D: true });
    };
    slides.current.forEach((el, i) => { el.style.zIndex = i === 0 ? 2 : 0; el.style.opacity = i === 0 ? 1 : 0; });
    zoom(0);

    const go = (next, point) => {
      if (s.busy || next === s.cur) return;
      s.busy = true;
      const prev = s.cur, el = slides.current[next], r = rim.current, box = root.current.getBoundingClientRect();
      const [ox, oy] = point || heroSlides[next].origin;
      const w = box.width, h = box.height, x = ox * w, y = oy * h;
      const far = Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y)) * 1.18;
      s.turn += 47 + next * 23; // the lobes sit at a new angle each time
      const warm = ['#F6D04D', '#F4B63A', '#F7DB6A', '#EFA032'][next % 4];
      zoom(next);
      if (still) {
        el.style.zIndex = 3; el.style.opacity = 0;
        gsap.to(el, { opacity: 1, duration: 0.6, ease: 'sine.inOut', onComplete: done });
        return;
      }
      el.style.opacity = 1; el.style.zIndex = 3;
      r.style.background = `radial-gradient(circle at ${x}px ${y}px, #FFF6D6 0%, ${warm} 45%, #E8892A 100%)`;
      const t = { p: 0 };
      gsap.to(t, {
        p: 1, duration: 1.6, ease: 'power2.inOut',
        onUpdate: () => {
          const R = t.p * far;
          el.style.clipPath = lobes(x, y, R, s.turn, w, h);
          r.style.clipPath = lobes(x, y, R * 1.05 + 26 * (1 - t.p), s.turn - 6, w, h);
          r.style.opacity = String(Math.min(1, t.p * 6) * (1 - t.p) * 0.95);
        },
        onComplete: done,
      });
      function done() {
        el.style.clipPath = ''; r.style.opacity = 0;
        slides.current.forEach((o, i) => { o.style.zIndex = i === next ? 2 : 0; o.style.opacity = i === next ? 1 : 0; });
        gsap.killTweensOf(zooms.current[prev]);
        s.cur = next; setCur(next); s.busy = false; schedule();
      }
    };
    const schedule = () => {
      clearTimeout(s.timer);
      if (still || !s.visible || document.hidden) return;
      s.timer = setTimeout(() => go((s.cur + 1) % heroSlides.length), HOLD);
    };
    s.go = (i, p) => { clearTimeout(s.timer); go(i, p); };
    const io = new IntersectionObserver(([e]) => { s.visible = e.intersectionRatio > 0.4; if (s.visible) schedule(); else clearTimeout(s.timer); }, { threshold: [0, 0.4, 1] });
    io.observe(root.current);
    const vis = () => (document.hidden ? clearTimeout(s.timer) : schedule());
    document.addEventListener('visibilitychange', vis);
    schedule();
    return () => { clearTimeout(s.timer); io.disconnect(); document.removeEventListener('visibilitychange', vis); gsap.killTweensOf(zooms.current); };
  }, []);

  const tap = (e) => {
    if (e.target.closest('form, button, a')) return;
    const b = root.current.getBoundingClientRect();
    st.current.go?.((st.current.cur + 1) % heroSlides.length, [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]);
  };
  const today = new Date().toISOString().slice(0, 10);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section className="hero" id="top" ref={root} onClick={tap}>
      <div className="hero-media">
        {heroSlides.map((sl, i) => (
          <div className="hero-slide" key={sl.base} ref={(el) => (slides.current[i] = el)} aria-hidden={i !== cur}>
            <div className="hero-zoom" ref={(el) => (zooms.current[i] = el)}>
              {(i === 0 || ready) && <img src={`${sl.base}-1280.webp`} srcSet={`${sl.base}-760.webp 760w, ${sl.base}-1280.webp 1280w, ${sl.base}.webp 1920w`} sizes="100vw" alt={sl.alt} fetchPriority={i === 0 ? 'high' : 'low'} decoding="async" />}
            </div>
          </div>
        ))}
        <div className="hero-rim" ref={rim} aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
      </div>
      <div className="hero-copy">
        <h1 data-t="rise">Come as a guest, leave as family</h1>
        <p>A family-run spa resort among the rice fields of Sanggingan, north Ubud, with three pools, a bamboo yoga shala and our own Bliss Spa.</p>
        <form className="hero-book" onSubmit={(e) => { e.preventDefault(); book({ topic: 'Make a booking', ...form }); }}>
          <label><span>Arrival</span><input type="date" min={today} value={form.arrival} onChange={set('arrival')} /></label>
          <label><span>Departure</span><input type="date" min={form.arrival || today} value={form.departure} onChange={set('departure')} /></label>
          <label><span>Adults</span><select value={form.adults} onChange={set('adults')}>{Array.from({ length: 10 }, (_, i) => <option key={i}>{i + 1}</option>)}</select></label>
          <label><span>Children</span><select value={form.children} onChange={set('children')}>{Array.from({ length: 11 }, (_, i) => <option key={i}>{i}</option>)}</select></label>
          <button className="btn" type="submit">Check dates</button>
        </form>
      </div>
      <div className="hero-dots" role="group" aria-label="Choose a photo">
        {heroSlides.map((sl, i) => (
          <button key={sl.base} type="button" aria-label={`Photo ${i + 1}: ${sl.alt}`} aria-pressed={i === cur} onClick={(e) => { e.stopPropagation(); st.current.go?.(i); }} />
        ))}
      </div>
    </section>
  );
}
