'use client';
// More nights light up more gifts, from the resort's own Hidden Highland Escape offer.
import { useEffect, useRef, useState } from 'react';
import Pic from './Pic';
import { GIFTS, VILLAS, WA } from '@/lib/data';
const today = () => new Date(Date.now() + 8 * 36e5).toISOString().slice(0, 10); // in Bali
const plus = (s, n) => new Date(new Date(s + 'T00:00Z').getTime() + n * 864e5).toISOString().slice(0, 10);
const nice = (s) => new Date(s + 'T00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const TOPICS = ['A stay', 'The coffee tour', 'A table', 'An activity', 'The Bamboo Spa', 'A wedding'];
export default function Visit() {
  const [f, setF] = useState({ name: '', date: '', nights: 3, guests: '2', villa: 'Help me choose', topic: 'A stay' }), [min, setMin] = useState(''), [err, setErr] = useState(''), name = useRef();
  const put = (k) => (e) => { const v = e.target.value; setF((x) => ({ ...x, [k]: v })); if (err) setErr(''); };
  useEffect(() => { setMin(today()); const on = (e) => setF((x) => ({ ...x, ...e.detail })); addEventListener('mmp:plan', on); return () => removeEventListener('mmp:plan', on); }, []);
  const end = f.date.length === 10 ? plus(f.date, f.nights) : '', out = !!end && (end > '2027-03-31' || (f.date <= '2027-01-05' && end > '2026-12-20')), has = (n) => f.nights >= n && !out;
  const step = (n) => setF((x) => ({ ...x, nights: Math.min(14, Math.max(1, x.nights + n)) }));
  const send = (e) => {
    e.preventDefault();
    if (!f.name.trim()) { setErr('Please add your name.'); name.current.focus(); return; }
    const g = f.topic === 'A stay' ? GIFTS.filter(([n]) => has(n)).map((x) => x[1]) : [];
    const msg = [`Hello, I am ${f.name.trim()}.`, `I would like to ask about: ${f.topic}.`, `Arrival: ${f.date ? nice(f.date) : 'not decided yet'}`, `Nights: ${f.nights}`, `Guests: ${f.guests}`, `Villa: ${f.villa}`, g.length && `Hidden Highland Escape gifts: ${g.join(', ')}`].filter(Boolean).join('\n');
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };
  return <section id="visit" className="sec visit">
    <div className="pic offer" data-open="up"><Pic name="visit" alt="A couple in the pool above the clouds at sunset" sizes="(max-width:899px) 100vw, 50vw" pos="50% 40%" />
      <div><h2 data-rise>Stay longer, unlock more</h2><ul>{GIFTS.map(([n, t]) => <li key={n}><button type="button" className={has(n) ? 'lit' : ''} onClick={() => setF((x) => ({ ...x, nights: n }))} aria-pressed={f.nights === n}><b>{n}</b><span>{n === 5 ? 'nights or more' : 'nights'}<em>{t}</em></span></button></li>)}</ul>
        <p className="until" role="status">{out ? 'This offer does not cover your dates, but we can still plan your stay.' : 'Until 31 March 2027, except 20 December to 5 January.'}</p></div></div>
    <form onSubmit={send} noValidate><p className="lead">Tell us your dates and WhatsApp opens with the message ready to send.</p>
      <label className="wide">Your name<input ref={name} name="name" autoComplete="name" value={f.name} onChange={put('name')} aria-invalid={!!err} aria-describedby="err" /></label>
      <label>Arrival date<input type="date" name="date" min={min} value={f.date} onChange={put('date')} /></label>
      <div className="nights" role="group" aria-label="Number of nights"><span>Nights</span><div><button type="button" onClick={() => step(-1)} aria-label="One night less" disabled={f.nights === 1}>−</button><output aria-live="polite">{f.nights}</output><button type="button" onClick={() => step(1)} aria-label="One night more" disabled={f.nights === 14}>+</button></div></div>
      <label>Guests<select name="guests" value={f.guests} onChange={put('guests')}>{['1', '2', '3', '4', '5', '6 to 10', '11 to 15', 'More than 15'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label>Villa<select name="villa" value={f.villa} onChange={put('villa')}><option>Help me choose</option>{VILLAS.map((v) => <option key={v.id}>{v.name}</option>)}</select></label>
      <label className="wide">What is it about?<select name="topic" value={f.topic} onChange={put('topic')}>{[...new Set([...TOPICS, f.topic])].map((x) => <option key={x}>{x}</option>)}</select></label>
      <div className="wide send"><button className="btn" type="submit">Write on WhatsApp</button><p id="err" role="alert">{err}</p></div>
      <p className="wide reach"><a href="tel:+628113810123">+62 811 381 0123</a><a href="mailto:sales@mundukmodingplantation.com">sales@mundukmodingplantation.com</a><span>Desa Gobleg, Buleleng, Bali</span></p></form>
  </section>;
}
