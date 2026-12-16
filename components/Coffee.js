'use client';
// Signature: pick the ripe cherry. It falls into the basket, the branch springs back and the next photo drops in with the same weight.
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import Tabs from './Tabs';
import { COFFEE, plan } from '@/lib/data';
import { calm } from '@/lib/touch';
// A point on the branch curve, in drawing units. Rounded so server and browser print the same text.
const at = (t) => { const p = [[1010, 40], [800, 40], [540, 120], [110, 280]], u = 1 - t, f = (k) => Math.round(u ** 3 * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t ** 3 * p[3][k]); return [f(0), f(1)]; };
const HANG = [[0.9, 46], [0.73, 70], [0.56, 44], [0.4, 74], [0.24, 48]].map(([t, l]) => { const [x, y] = at(t); return { x, y, l }; });
const SLOT = [[18, 30], [40, 22], [60, 30], [30, 6], [51, 4]];
const LEAF = [[0.97, 130, 0.95], [0.66, -158, 0.95], [0.5, 28, 1.05], [0.32, -165, 1], [0.8, 190, 0.8]];
const Leaf = () => <><path d="M0 0C28-44 96-62 168-40 140 22 62 44 0 0Z" /><path className="vein" d="M0 0C50-16 108-30 160-38M34-11 48-38M62-19 80-46M92-26 112-49M40-10 66 14M70-18 100 6M100-26 128-6" /></>;
export default function Coffee() {
  const root = useRef(), [on, setOn] = useState(0), [got, setGot] = useState(0), last = useRef(0), gotRef = useRef(0), [say, setSay] = useState('Pick the red cherry on the branch.');
  const q = (s) => root.current.querySelector(s);
  const { contextSafe } = useGSAP({ scope: root });
  const bow = contextSafe((n) => { if (!calm()) gsap.to(q('.branch'), { rotation: n, duration: 0.5, ease: 'power2.out', overwrite: 'auto' }); });
  const fall = contextSafe((i) => {
    const from = q(`[data-cherry="${i}"]`), to = q(`[data-slot="${i}"]`), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    gsap.set(from, { visibility: 'hidden' }); gsap.set(to, { visibility: 'visible' });
    if (calm()) return;
    const dx = a.left + a.width / 2 - b.left - b.width / 2, dy = a.top + a.height / 2 - b.top - b.height / 2;
    gsap.timeline().set(to, { zIndex: 5 }).fromTo(to, { x: dx, rotation: 0 }, { x: 0, rotation: dx > 0 ? -150 : 150, duration: 0.62, ease: 'none' }, 0)
      .fromTo(to, { y: dy }, { y: 0, duration: 0.62, ease: 'power2.in' }, 0).set(to, { zIndex: 1 }, 0.56)
      .to(to, { y: -b.height * 0.4, duration: 0.14, ease: 'power2.out' }).to(to, { y: 0, duration: 0.16, ease: 'power2.in' });
    gsap.timeline().to(q('.branch'), { rotation: 2.4, duration: 0.14, ease: 'power2.out', overwrite: 'auto' }).to(q('.branch'), { rotation: 0, duration: 1.4, ease: 'elastic.out(1,0.35)' });
    gsap.fromTo(q('.basket'), { y: 0 }, { y: 7, duration: 0.12, delay: 0.6, yoyo: true, repeat: 1, ease: 'sine.out' });
  });
  const regrow = contextSafe(() => {
    root.current.querySelectorAll('[data-slot]').forEach((s) => { gsap.killTweensOf(s); gsap.set(s, { clearProps: 'transform,visibility,zIndex' }); });
    root.current.querySelectorAll('[data-cherry]').forEach((c, i) => { gsap.set(c, { visibility: 'visible' }); if (!calm()) gsap.fromTo(c, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, delay: i * 0.05, ease: 'power3.out', clearProps: 'transform,opacity' }); });
    gotRef.current = 0; setGot(0);
  });
  const reach = (n) => { if (n < gotRef.current) regrow(); for (let i = gotRef.current; i < n; i++) fall(i); gotRef.current = n; setGot(n); };
  const pick = (i) => {
    if (i !== gotRef.current) { setSay('Still green. Pick the red one.'); return; }
    const next = i < 4 ? q(`[data-cherry="${i + 1}"]`) : null, keys = document.activeElement?.matches(':focus-visible');
    reach(i + 1);
    if (next) { setOn(i + 1); setSay(i < 3 ? 'The next one is ripe.' : 'One more fills the basket.'); if (keys) next.focus(); }
    else { setSay('Basket full. The branch is growing again.'); setTimeout(() => { if (!root.current || gotRef.current !== 5) return; regrow(); setOn(0); }, 1800); }
  };
  const step = (id) => { const n = COFFEE.findIndex((c) => c.id === id); setOn(n); if (n !== gotRef.current) reach(n); setSay('Pick the red cherry on the branch.'); };
  useGSAP(() => {
    const f = gsap.utils.toArray('.drop', root.current), a = last.current; if (a === on) return; last.current = on;
    gsap.killTweensOf(f); f.forEach((x, n) => gsap.set(x, { zIndex: n === on ? 2 : n === a ? 1 : 0, opacity: n === on || n === a ? 1 : 0, yPercent: 0 }));
    if (calm()) gsap.fromTo(f[on], { opacity: 0 }, { opacity: 1, duration: 0.3 });
    else { gsap.fromTo(f[on], { yPercent: -101 }, { yPercent: 0, duration: 0.75, delay: 0.12, ease: 'power2.in' }); gsap.to(f[a], { yPercent: 5, duration: 0.75, delay: 0.12, ease: 'power2.in' }); }
  }, { dependencies: [on], scope: root });
  return <section id="coffee" className="sec coffee" data-wait ref={root}>
    <div className="drops">{COFFEE.map((c, n) => <div key={c.id} className="drop" style={{ opacity: n ? 0 : 1, zIndex: n ? 0 : 1 }}><Pic name={c.id} alt={n === on ? c.alt : ''} sizes="100vw" /></div>)}</div>
    <i className="scrim" />
    <div className="col"><h2 data-rise>Pick the ripe cherry</h2>
      <Tabs label="From tree to cup" items={COFFEE.map((c) => [c.id, c.name])} on={COFFEE[on].id} set={step} panel="coffee" className="pale" />
      <div className="swap">{COFFEE.map((c, n) => <p key={c.id} id={`coffee-${c.id}`} role="tabpanel" aria-labelledby={`coffee-tab-${c.id}`} data-on={n === on} aria-hidden={n !== on}>{c.text}</p>)}</div>
      <p className="fact"><b>Coffee tour daily, 11:00 AM</b><span>IDR 250,000 per person</span></p>
      <a className="btn pale" href="#visit" onClick={() => plan({ topic: 'The coffee tour' })}>Book the coffee tour</a></div>
    <div className="harvest">
      <div className="branch"><svg viewBox="0 0 1000 420" aria-hidden="true">
        {LEAF.map(([t, r, s], i) => <g key={i} className="leaf" transform={`translate(${at(t)}) rotate(${r}) scale(${s})`}><Leaf /></g>)}
        <path className="wood" d="M1010 28C800 28 540 112 106 276L110 284C545 128 800 54 1010 54Z" />
        {HANG.map((h, i) => <path key={i} className="stem" d={`M${h.x} ${h.y}q${i % 2 ? 6 : -6} ${h.l / 2} 0 ${h.l}`} />)}</svg>
        {HANG.map((h, i) => <button key={i} type="button" data-cherry={i} className={`cherry ${i === got ? 'ripe' : ''}`} style={{ left: `${h.x / 10}%`, top: `${(((h.y + h.l - 8) / 420) * 100).toFixed(2)}%` }} aria-label={i === got ? `Pick the ripe cherry. Next step: ${COFFEE[(i + 1) % 5].name}` : 'Unripe cherry'} onPointerEnter={(e) => e.pointerType === 'mouse' && bow(-2.2)} onPointerLeave={(e) => e.pointerType === 'mouse' && bow(0)} onClick={() => pick(i)}>
          <img src={`/img/cherry-g${i}.webp`} width="120" height="124" alt="" loading="lazy" draggable="false" /><img className="r" src={`/img/cherry-r${i}.webp`} width="120" height="124" alt="" loading="lazy" draggable="false" /></button>)}</div>
      <p className="say" aria-live="polite">{say}</p>
      <div className="basket" aria-hidden="true">
        <svg className="rear" viewBox="0 0 320 200"><ellipse cx="160" cy="62" rx="146" ry="32" /></svg>
        {SLOT.map(([x, y], i) => <img key={i} data-slot={i} src={`/img/cherry-r${i}.webp`} width="120" height="124" alt="" loading="lazy" style={{ left: `${x}%`, top: `${y}%` }} />)}
        <svg className="weave" viewBox="0 0 320 200"><path className="body" d="M14 62C20 128 44 178 76 190 130 202 190 202 244 190 276 178 300 128 306 62 290 104 30 104 14 62Z" />
          <path d="M22 100C70 136 250 136 298 100M34 130C86 164 234 164 286 130M52 160C100 186 220 186 268 160M42 86 84 191M52 89 94 193M88 94 120 197M98 95 130 197M140 98 149 199M150 98 157 199M170 98 163 199M180 98 171 199M222 95 190 197M232 94 200 197M268 89 226 193M278 86 236 191" /><path className="rim" d="M14 62C30 104 290 104 306 62" /></svg></div>
    </div>
  </section>;
}
