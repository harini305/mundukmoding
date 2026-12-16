'use client';
// Opening hours drawn to scale from 7 AM to 11 PM. The coffee from the section above pours in and fills the ruler.
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import { TABLE, plan } from '@/lib/data';
import touch, { calm } from '@/lib/touch';
gsap.registerPlugin(ScrollTrigger);
const pc = (h) => ((h - 7) / 16) * 100;
const clock = (h) => { const m = h % 1 ? '30' : '00', x = Math.floor(h); return `${x % 12 || 12}:${m} ${x < 12 ? 'AM' : 'PM'}`; };
const isOpen = (t, h) => t.open.some(([a, b]) => h >= a && h < b);
export default function Table() {
  const root = useRef(), [on, setOn] = useState(0), [hour, setHour] = useState(12), last = useRef(0);
  const set = (id) => setOn(TABLE.findIndex((t) => t.id === id)), t = TABLE[on];
  useEffect(() => { // start at the current time in Bali (UTC+8)
    const d = new Date(), h = ((d.getUTCHours() + 8) % 24) + (d.getUTCMinutes() >= 30 ? 0.5 : 0); setHour(Math.min(23, Math.max(7, h)));
  }, []);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'top 12%', scrub: 0.5 } })
        .fromTo('.pour', { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: 'power1.in' }).fromTo('.fill', { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: 'power1.out' }, 0.42);
    });
  }, { scope: root });
  useGSAP(() => {
    const f = gsap.utils.toArray('.meal', root.current), a = last.current; if (a === on) return; last.current = on;
    gsap.killTweensOf(f); f.forEach((x, n) => gsap.set(x, { zIndex: n === on ? 2 : n === a ? 1 : 0, opacity: n === on || n === a ? 1 : 0, clipPath: 'none' }));
    if (calm()) { gsap.fromTo(f[on], { opacity: 0 }, { opacity: 1, duration: 0.3 }); return; }
    const o = TABLE[on].open, l = o.length ? pc(o[0][0]) : 30, r = o.length ? 100 - pc(o[o.length - 1][1]) : 30; // the photo opens out of the strip that was touched
    gsap.fromTo(f[on], { clipPath: `inset(97% ${r}% 0% ${l}%)` }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.inOut', clearProps: 'clipPath' });
  }, { dependencies: [on], scope: root });
  const strip = (x, n) => ({ type: 'button', 'data-touch': x.id, 'aria-pressed': n === on, onClick: () => setOn(n) });
  return <section id="table" className="sec table" data-wait ref={root}>
    <div className="col"><h2 data-rise>What is open when you are hungry</h2>
      <div className="swap">{TABLE.map((x, n) => <div key={x.id} data-on={n === on} aria-hidden={n !== on}><h3>{x.name}</h3><p>{x.text}</p><p className="fact"><b>{x.hours}</b></p></div>)}</div>
      <a className="btn" href="#visit" onClick={() => plan({ topic: `A table at ${t.name}` })}>Reserve a table</a></div>
    <div className="eat" {...touch(set)}>
      <div className="meals">{TABLE.map((x, n) => <div key={x.id} className="meal" style={{ opacity: n ? 0 : 1, zIndex: n ? 0 : 1 }}><Pic name={x.id} alt={n === on ? x.alt : ''} sizes="(max-width:899px) 60vw, 38vw" /><Pic name={x.id + '2'} alt={n === on ? x.alt2 : ''} sizes="(max-width:899px) 40vw, 20vw" /></div>)}
        <svg className="pour" viewBox="0 0 20 400" preserveAspectRatio="none" aria-hidden="true"><path d="M2 0H18C16 60 13 120 14 200 15 280 12 330 13 400H7C8 330 5 280 6 200 7 120 4 60 2 0Z" /></svg></div>
      <div className="ruler">
        <div className="bar"><i className="fill" /></div>
        <input type="range" min="7" max="23" step="0.5" value={hour} onChange={(e) => setHour(+e.target.value)} aria-label="Time of day" aria-valuetext={clock(hour)} />
        <output style={{ left: `${pc(hour)}%` }} data-edge={hour < 9 ? 'l' : hour > 21 ? 'r' : ''}>{clock(hour)}</output></div>
      <div className="rows"><i className="hand" style={{ left: `${pc(hour)}%` }} />
        {TABLE.slice(0, 4).map((x, n) => <div className={`lane ${isOpen(x, hour) ? '' : 'shut'}`} key={x.id}>{x.open.map(([a, b], k) => <button key={a} {...strip(x, n)} tabIndex={k ? -1 : 0} aria-label={`${x.name}, ${x.hours}`} style={{ left: `${pc(a)}%`, width: `${((b - a) / 16) * 100}%` }}><Pic name={x.id} sizes="320px" /><span>{x.open.length > 1 ? <><u>{k ? 'Dinner here' : x.name}</u><s>{k ? 'Dinner' : 'Warung'}</s></> : x.short ? <><u>{x.name}</u><s>{x.short}</s></> : x.name}</span></button>)}</div>)}
        <div className="lane"><button {...strip(TABLE[4], 4)} aria-label="Rasa Alam, ask us for session times" style={{ left: 0, width: '100%' }}><Pic name="rasa" sizes="320px" /><span>Rasa Alam, ask for times</span></button></div></div>
    </div>
  </section>;
}
