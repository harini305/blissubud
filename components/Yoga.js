'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { classes } from '../lib/content';
import { book } from '../lib/book';

// Sunset Scroll: on desktop the section holds while the day runs from the 9 AM Morning Flow to the
// 5 PM Hatha class: the light warms to dusk, the photo turns to the sunset class, the sun crosses the track.
// Elsewhere (and when a class is chosen) the same two states switch by tab.
export default function Yoga() {
  const sec = useRef(null);
  const dusk = useRef(null);
  const sun = useRef(null);
  const photos = useRef([]);
  const [at, setAt] = useState(0); // 0 morning, 1 evening
  const drive = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const draw = (p) => {
      gsap.set(dusk.current, { opacity: gsap.utils.clamp(0, 1, (p - 0.15) / 0.7) });
      gsap.set(photos.current[1], { opacity: gsap.utils.clamp(0, 1, (p - 0.35) / 0.3) });
      gsap.set(sun.current, { xPercent: p * 100 });
      const k = p >= 0.5 ? 1 : 0; setAt((v) => (v === k ? v : k));
    };
    drive.current = (k) => {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const o = { p: k ? 0 : 1 };
      gsap.to(o, { p: k, duration: still ? 0 : 1.1, ease: 'sine.inOut', onUpdate: () => draw(o.p) });
    };
    draw(0);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 600px)', () => {
      const s = sec.current;
      s.classList.add('is-held'); s.style.setProperty('--hold', 1);
      const t = ScrollTrigger.create({ trigger: s, start: () => `top ${document.querySelector('.hdr').offsetHeight}px`, end: 'bottom bottom', scrub: true, onUpdate: (self) => draw(self.progress) });
      drive.current = (k) => {
        // Choosing a class scrolls to that time of day, so the scroll and the scene never disagree.
        const y = t.start + (t.end - t.start) * (k ? 0.999 : 0);
        if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1 }); else scrollTo({ top: y, behavior: 'smooth' });
      };
      ScrollTrigger.refresh();
      return () => { t.kill(); s.classList.remove('is-held'); s.style.removeProperty('--hold'); };
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="yoga sec" data-dusk={at ? '' : undefined} id="yoga" ref={sec}>
      <div className="edge" aria-hidden="true" />
      <div className="stage in">
        <div className="yg-sky" aria-hidden="true"><div className="yg-dusk" ref={dusk} /></div>
        <div className="yg-photo petal-shape">
          <img src="/img/shala.webp" alt="The bamboo yoga shala open to the valley" loading="lazy" decoding="async" />
          <div className="yg-inset">
            {classes.map((c, i) => <img key={c.id} ref={(el) => (photos.current[i] = el)} src={c.img} alt={c.alt} loading="lazy" decoding="async" className={i ? 'yg-eve' : ''} />)}
          </div>
        </div>
        <div className="yg-text">
          <h2 data-t="sides">From morning flow to sunset Hatha</h2>
          <p className="lines">Six days a week, classes fill the bamboo shala above the gardens and rice terraces. Come at nine to wake the body, or at five to slow it down as the sun drops behind the palms. Please book a day ahead.</p>
          <div className="yg-track" aria-hidden="true"><span>9:00</span><i><b ref={sun} /></i><span>17:00</span></div>
          <div className="yg-classes" role="tablist" aria-label="Classes">
            {classes.map((c, i) => (
              <div key={c.id} className={`yg-class${at === i ? ' on' : ''}`}>
                <button type="button" role="tab" aria-selected={at === i} className="yg-tab" onClick={() => { setAt(i); drive.current?.(i); }}>
                  <span className="yg-time">{c.time}</span>
                  <span className="yg-name">{c.name}</span>
                </button>
                <p>{c.days}. {c.text}</p>
                <div className="yg-foot"><b>IDR 250.000 per person</b><button type="button" className="link" onClick={() => book({ topic: 'Yoga class', message: `${c.name}, ${c.time} (${c.days}).` })}>Book a class</button></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
