'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

// "Down the terraces": Lenis smooth scroll (mouse/trackpad only); every section rises over the last behind
// a stepped rice-terrace edge that flattens as it lands; each section enters its own way and sinks on exit.
// Every entrance ends exactly when the section lands under the header (where the nav stops).
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!location.hash) scrollTo(0, 0);
    const mm = gsap.matchMedia(), $ = (s) => document.querySelector(s), root = document.documentElement;
    let lenis = null, dead = false, built = false;

    const click = (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const el = document.getElementById(a.hash.slice(1)); if (!el) return;
      e.preventDefault(); history.replaceState(null, '', a.hash);
      if (lenis) lenis.scrollTo(el, { duration: 1.3 }); else el.scrollIntoView({ block: 'start' });
    };
    document.addEventListener('click', click);

    mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const l = new Lenis({ lerp: 0.1 }), tick = (t) => l.raf(t * 1000);
      lenis = window.__lenis = l; l.on('scroll', ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null; delete window.__lenis; };
    });

    // Header state on <html>: glass after the hero; hidden (with the WhatsApp button) once Book takes the screen.
    const bookEl = $('#book');
    let raf = 0;
    const bar = () => {
      raf = 0;
      root.toggleAttribute('data-solid', scrollY > innerHeight * 0.55);
      root.toggleAttribute('data-away', bookEl.getBoundingClientRect().top < innerHeight * 0.45);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(bar); };
    addEventListener('scroll', onScroll, { passive: true }); bar();

    const build = () => {
      if (dead) return; built = true;
      mm.add({ ok: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)' }, (ctx) => {
        const { ok, wide } = ctx.conditions;
        if (!ok) return;
        const hdr = () => $('.hdr').offsetHeight;
        const land = () => `top ${hdr()}px`;
        const sc = (trigger, start, end, scrub = 0.5) => ({ trigger, start, end, scrub, invalidateOnRefresh: true });
        const vh = (n) => () => innerHeight * n;
        const sp = [];

        // HERO exit: the photo draws back and settles under Stay as it rises; the copy lifts away. Transform and opacity only.
        gsap.to('.hero-media', { scale: 0.9, yPercent: 10, borderRadius: 0, ease: 'none', scrollTrigger: sc('.hero', 'top top', 'bottom top', true) });
        gsap.to('.hero-shade', { opacity: 0.4, ease: 'none', scrollTrigger: sc('.hero', 'top top', 'bottom top', true) });
        gsap.to('.hero-copy', { y: vh(-0.16), opacity: 0, ease: 'none', scrollTrigger: sc('.hero', '10% top', '70% top', true) });

        // EDGES: a stepped terrace edge leads each section up, then flattens as it lands.
        gsap.utils.toArray('.edge').forEach((e) => {
          gsap.timeline({ scrollTrigger: sc(e.parentElement, 'top bottom', land) })
            .fromTo(e, { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: 'sine.out' })
            .to(e, { scaleY: 0, duration: 0.6, ease: 'sine.in' });
        });

        // EXITS: content sinks and dims as the next section climbs over it.
        if (wide) ['.stay', '.packages', '.yoga', '.grounds', '.around'].forEach((s) => {
          gsap.to(`${s} > .in`, { y: vh(0.18), scale: 0.95, opacity: 0.4, ease: 'none', scrollTrigger: sc(s, 'bottom bottom', 'bottom top') });
        });

        // STAY: the photo opens out of a narrow petal; rooms rise, each from its own depth.
        if (wide) gsap.fromTo('.stay-photo', { clipPath: 'inset(30% 34% 30% 34% round 200px 24px 200px 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'power1.inOut', scrollTrigger: sc('.stay', 'top 92%', land) });
        if (wide) gsap.fromTo('.stay-photo img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: sc('.stay', 'top bottom', land) });
        if (wide) gsap.utils.toArray('.rooms li').forEach((li, i) => gsap.fromTo(li, { y: vh(0.12 + i * 0.05), opacity: 0 }, { y: 0, opacity: 1, ease: 'power1.out', scrollTrigger: sc('.stay', 'top 85%', land) }));

        // PACKAGES: the flower turns in from a bud; the panel swings across from the right.
        gsap.fromTo('.flower', { rotation: -110, scale: 0.55 }, { rotation: 0, scale: 1, ease: 'none', scrollTrigger: sc('.packages', 'top bottom', land) });
        if (wide) gsap.fromTo('.pk-panel', { x: vh(0.5), rotation: 4 }, { x: 0, rotation: 0, ease: 'none', scrollTrigger: sc('.packages', 'top bottom', land) });

        // YOGA: the photo rises from deep below and settles; the text drifts in from the right.
        gsap.fromTo('.yg-photo', { y: vh(0.4), scale: 0.86 }, { y: 0, scale: 1, ease: 'none', scrollTrigger: sc('.yoga', 'top bottom', land) });
        if (wide) gsap.fromTo('.yg-text', { x: vh(0.2), opacity: 0 }, { x: 0, opacity: 1, ease: 'none', scrollTrigger: sc('.yoga', 'top 80%', land) });

        // GROUNDS: the photo slides open like a shutter from the right; the tabs rise one after another.
        if (wide) gsap.fromTo('.gr-photo', { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power1.inOut', scrollTrigger: sc('.grounds', 'top 90%', land) });
        if (wide) gsap.fromTo('.gr-photo img', { xPercent: -10, scale: 1.2 }, { xPercent: 0, scale: 1, ease: 'none', scrollTrigger: sc('.grounds', 'top bottom', land) });
        gsap.utils.toArray('.gr-tabs button').forEach((b, i) => gsap.fromTo(b, { y: vh(0.1 + i * 0.05), opacity: 0 }, { y: 0, opacity: 1, ease: 'power1.out', scrollTrigger: sc('.grounds', 'top 85%', land) }));

        // AROUND: tiles rise from uneven depths; the answers slide in from the right.
        gsap.utils.toArray('.tile').forEach((t, i) => gsap.fromTo(t, { y: vh([0.22, 0.38, 0.28, 0.44, 0.3, 0.36][i] || 0.3) }, { y: 0, ease: 'none', scrollTrigger: sc('.around', 'top bottom', land) }));
        if (wide) gsap.fromTo('.ar-faq', { x: vh(0.3), opacity: 0 }, { x: 0, opacity: 1, ease: 'none', scrollTrigger: sc('.around', 'top 85%', land) });

        // BOOK: the form card unfolds upward like a letter; everything is still once it lands.
        gsap.fromTo('.bk-form', { rotationX: -55, y: vh(0.2), transformPerspective: 1400, transformOrigin: '50% 100%' }, { rotationX: 0, y: 0, ease: 'none', scrollTrigger: sc('.book', 'top bottom', 'top top') });

        // HEADINGS arrive in three different ways and replay on the way back up; paragraphs rise line by line.
        const K = {
          rise: (s) => gsap.from(s.words, { yPercent: 100, opacity: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out', paused: true }),
          sides: (s) => gsap.from(s.words, { x: (i) => (i % 2 ? 60 : -60), opacity: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out', paused: true }),
          chars: (s) => gsap.from(s.chars, { yPercent: 80, opacity: 0, rotate: 10, duration: 0.6, stagger: 0.025, ease: 'back.out(1.7)', paused: true }),
        };
        document.querySelectorAll('[data-t]').forEach((el) => {
          const s = SplitText.create(el, { type: 'words,chars', aria: 'auto' }); sp.push(s);
          const a = K[el.dataset.t](s);
          if (el.closest('.hero')) { a.play(); return; }
          ScrollTrigger.create({ trigger: el, start: 'top 92%', onEnter: () => a.timeScale(1).play(), onLeaveBack: () => a.timeScale(2).reverse() });
        });
        document.querySelectorAll('.lines').forEach((p) => {
          sp.push(SplitText.create(p, { type: 'lines', aria: 'auto', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { y: 26, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 94%', toggleActions: 'play none none reverse' } }) }));
        });
        return () => { sp.forEach((s) => s.revert()); };
      });
      ScrollTrigger.refresh();
      if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView({ block: 'start' }); }
    };
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(build);
    const onload = () => ScrollTrigger.refresh(); addEventListener('load', onload);
    let rt; const ro = new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => ScrollTrigger.refresh(), 120); }); ro.observe(document.querySelector('main'));
    // Failsafe only if the motion code never ran: content is visible by default, so nothing is forced.
    const fs = setTimeout(() => { if (!built) root.classList.add('fs'); }, 3000);
    return () => { dead = true; clearTimeout(fs); ro.disconnect(); document.removeEventListener('click', click); removeEventListener('load', onload); removeEventListener('scroll', onScroll); mm.revert(); };
  }, []);
  return null;
}
