'use client';
import { useEffect, useRef, useState } from 'react';
import { nav, rooms, grounds, offers, gallery, distances, faqs, topics, contact } from '../lib/content';
import { book } from '../lib/book';
import { onTouch } from '../lib/touch';
import Hero from './Hero';
import Bloom from './Bloom';
import Yoga from './Yoga';
import Motion from './Motion';

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={`hdr${open ? ' open' : ''}`}>
      <a href="#top" className="logo" aria-label="Bliss Ubud Spa Resort, back to top" onClick={() => setOpen(false)}>
        <img src="/img/logo-row-light.webp" alt="" className="lg-light" width="460" height="98" />
        <img src="/img/logo-row.webp" alt="" className="lg-dark" width="460" height="98" />
      </a>
      <nav aria-label="Main">
        {nav.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      </nav>
      <a href="#book" className="btn hdr-cta" onClick={() => setOpen(false)}>Book now</a>
      <button type="button" className="menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((v) => !v)}><span /><span /></button>
    </header>
  );
}

function Stay() {
  const [cur, setCur] = useState(0);
  const r = rooms[cur];
  return (
    <section className="stay sec" id="stay">
      <div className="edge" aria-hidden="true" />
      <div className="in stay-grid">
        <div className="stay-photo petal-shape">
          {rooms.map((x, i) => <img key={x.id} src={x.img} alt={x.alt} loading="lazy" decoding="async" className={i === cur ? 'on' : ''} />)}
        </div>
        <div className="stay-text">
          <h2 data-t="rise">Wake up to the rice fields</h2>
          <p className="lines">Two-storey Balinese bungalows set in the garden, each with a private veranda or balcony, a bathtub with hot and cold shower, air conditioning and an IDD phone. Breakfast comes to your verandah, and the paddies start right below it.</p>
          <ul className="rooms" role="tablist" aria-label="Rooms">
            {rooms.map((x, i) => (
              <li key={x.id} className={i === cur ? 'on' : ''}>
                <button type="button" role="tab" aria-selected={i === cur} onClick={() => setCur(i)} onFocus={() => setCur(i)} {...onTouch(() => setCur(i))}>
                  <span className="rm-name">{x.name}</span>
                  <span className="rm-facts"><em>{x.size}</em><em>{x.guests}</em></span>
                </button>
              </li>
            ))}
          </ul>
          <div className="stay-foot">
            <p className="rm-view" aria-live="polite">{r.view}</p>
            <button type="button" className="btn" onClick={() => book({ topic: 'Make a booking', message: `I'd like to book the ${r.name}.` })}>Book this room</button>
          </div>
        </div>
        <div className="rail" aria-label="Rooms">
          {rooms.map((x) => (
            <div className="flip" key={x.id} tabIndex={0}>
              <div className="flip-in">
                <div className="face front"><img src={x.img} alt={x.alt} loading="lazy" /><span>{x.name}</span></div>
                <div className="face back">
                  <h3>{x.name}</h3>
                  <p>{x.size}<br />{x.guests}<br />{x.view}</p>
                  <button type="button" className="btn" onClick={() => book({ topic: 'Make a booking', message: `I'd like to book the ${x.name}.` })}>Book this room</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Grounds() {
  const [cur, setCur] = useState(0);
  const g = grounds[cur];
  return (
    <section className="grounds sec" id="grounds">
      <div className="edge" aria-hidden="true" />
      <div className="in gr-grid">
        <div className="gr-text">
          <h2 data-t="chars">Spend the day on the grounds</h2>
          <div className="gr-tabs" role="tablist" aria-label="Around the resort">
            {grounds.map((x, i) => (
              <button key={x.id} type="button" role="tab" aria-selected={i === cur} className={i === cur ? 'on' : ''} onClick={() => setCur(i)} {...onTouch(() => setCur(i))}>{x.name}</button>
            ))}
          </div>
          <div className="gr-stack">
            {grounds.map((x, i) => <p key={x.id} className={i === cur ? 'on' : ''} aria-hidden={i !== cur}>{x.text}</p>)}
          </div>
          <div className="gr-offers">
            {offers.map((o) => (
              <div className="flip chip" key={o.name} tabIndex={0}>
                <div className="flip-in">
                  <div className="face front"><img src={o.img} alt={o.alt} loading="lazy" /><span><b>{o.name}</b>{o.line}</span></div>
                  <div className="face back"><span>{o.back}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="gr-photo petal-shape alt">
          {grounds.map((x, i) => <img key={x.id} src={x.img} alt={x.alt} loading="lazy" decoding="async" className={i === cur ? 'on' : ''} />)}
        </div>
      </div>
    </section>
  );
}

function Around() {
  const [open, setOpen] = useState(0);
  const [lb, setLb] = useState(-1);
  const dlg = useRef(null);
  useEffect(() => {
    const d = dlg.current; if (!d) return;
    if (lb >= 0 && !d.open) { d.showModal(); window.__lenis?.stop(); }
    if (lb < 0 && d.open) d.close();
  }, [lb]);
  const step = (k) => setLb((v) => (v + k + gallery.length) % gallery.length);
  return (
    <section className="around sec" id="around">
      <div className="edge" aria-hidden="true" />
      <div className="in ar-grid">
        <div className="ar-left">
          <h2 data-t="rise">Around Bliss</h2>
          <div className="tiles">
            {gallery.map((g, i) => (
              <button type="button" key={g.src} className="tile" onClick={() => setLb(i)} aria-label={`Open photo: ${g.alt}`}>
                <img src={g.src} alt={g.alt} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
          <ul className="dist">{distances.map(([k, p]) => <li key={p}><b>{k}</b><span>{p}</span></li>)}</ul>
        </div>
        <div className="ar-faq">
          <h3>Good to know</h3>
          <div className="qa-list">
          {faqs.map(([q, a], i) => (
            <div key={q} className={`qa${open === i ? ' on' : ''}`}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}<i aria-hidden="true" /></button>
              <div className="qa-a"><div><p>{a}</p></div></div>
            </div>
          ))}
          </div>
          <div className="faq-foot"><img src="/img/flower.png" alt="" width="96" height="80" loading="lazy" /><span>Something else on your mind?</span><a href="#book" className="link" onClick={() => book({ topic: 'General enquiry' })}>Ask the family</a></div>
        </div>
      </div>
      <dialog ref={dlg} className="lb" onClose={() => { setLb(-1); window.__lenis?.start(); }} onClick={(e) => { if (e.target === dlg.current) setLb(-1); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {lb >= 0 && <>
          <img src={gallery[lb].src} alt={gallery[lb].alt} />
          <p>{gallery[lb].alt}</p>
          <div className="lb-ctl">
            <button type="button" onClick={() => step(-1)}>Previous</button>
            <button type="button" onClick={() => step(1)}>Next</button>
            <button type="button" onClick={() => setLb(-1)}>Close</button>
          </div>
        </>}
      </dialog>
    </section>
  );
}

function Book() {
  const [f, setF] = useState({ topic: topics[0], arrival: '', departure: '', adults: '2', children: '0', name: '', email: '', phone: '', message: '' });
  const [err, setErr] = useState('');
  useEffect(() => {
    const on = (e) => setF((v) => ({ ...v, ...Object.fromEntries(Object.entries(e.detail).filter(([, x]) => x !== '' && x != null)) }));
    addEventListener('bliss:book', on); return () => removeEventListener('bliss:book', on);
  }, []);
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  const body = () => [`Topic: ${f.topic}`, f.arrival && `Arrival: ${f.arrival}`, f.departure && `Departure: ${f.departure}`, `Guests: ${f.adults} adults, ${f.children} children`, `Name: ${f.name}`, `Email: ${f.email}`, f.phone && `Phone: ${f.phone}`, '', f.message].filter((x) => x !== false && x !== '').join('\n');
  const check = () => { if (!f.name || !/^\S+@\S+\.\S+$/.test(f.email)) { setErr('Please add your name and a valid email.'); return false; } setErr(''); return true; };
  const today = new Date().toISOString().slice(0, 10);
  return (
    <section className="book sec dark" id="book">
      <div className="edge" aria-hidden="true" />
      <div className="in bk-grid">
        <div className="bk-text">
          <h2 data-t="sides">Book direct with the family</h2>
          <p className="lines">Tell us your dates and what you would like, and we reply by email or WhatsApp. Booking direct gets the Best Deal: up to 49% off, daily breakfast, a welcome drink, the free shuttle to Ubud centre and, when rooms allow, early check-in and late check-out.</p>
          <ul className="bk-contact">
            <li><span>Call</span><a href={contact.phoneHref}>{contact.phone}</a></li>
            <li><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><span>Find us</span><span>{contact.address}</span></li>
          </ul>
        </div>
        <form className="bk-form" noValidate onSubmit={(e) => { e.preventDefault(); if (check()) location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`${f.topic} - website`)}&body=${encodeURIComponent(body())}`; }}>
          <label><span>Topic</span><select value={f.topic} onChange={set('topic')}>{topics.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label><span>Phone (optional)</span><input type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} /></label>
          <label><span>Arrival</span><input type="date" min={today} value={f.arrival} onChange={set('arrival')} /></label>
          <label><span>Departure</span><input type="date" min={f.arrival || today} value={f.departure} onChange={set('departure')} /></label>
          <label><span>Adults</span><select value={f.adults} onChange={set('adults')}>{Array.from({ length: 10 }, (_, i) => <option key={i}>{i + 1}</option>)}</select></label>
          <label><span>Children</span><select value={f.children} onChange={set('children')}>{Array.from({ length: 11 }, (_, i) => <option key={i}>{i}</option>)}</select></label>
          <label><span>Name</span><input autoComplete="name" value={f.name} onChange={set('name')} required /></label>
          <label><span>Email</span><input type="email" autoComplete="email" value={f.email} onChange={set('email')} required /></label>
          <label className="full"><span>Your request</span><textarea rows={2} value={f.message} onChange={set('message')} /></label>
          {err && <p className="err full" role="alert">{err}</p>}
          <div className="full bk-btns">
            <button className="btn" type="submit">Send by email</button>
            <button className="btn ghost" type="button" onClick={() => { if (check()) window.open(`https://wa.me/${contact.waNumber}?text=${encodeURIComponent(body())}`, '_blank', 'noopener'); }}>Send on WhatsApp</button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="ftr">
      <img src="/img/logo-row-light.webp" alt="Bliss Ubud Spa Resort" width="230" height="49" />
      <p>{contact.address}</p>
      <nav aria-label="Social">
        <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href={contact.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
      </nav>
      <small>© 2026 Bliss Ubud Spa Resort</small>
    </footer>
  );
}

export default function Site() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stay />
        <Bloom />
        <Yoga />
        <Grounds />
        <Around />
        <Book />
      </main>
      <Footer />
      <a className="wa" href={`https://wa.me/${contact.waNumber}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c0-.2-.3-.3-.6-.5Z" /></svg>
      </a>
      <Motion />
    </>
  );
}
