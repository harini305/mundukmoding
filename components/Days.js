'use client';
// Photo trail: moving over the photo leaves real pictures from that outing behind you, like footprints.
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import Tabs from './Tabs';
import { DAYS, plan, open } from '@/lib/data';
import touch, { calm } from '@/lib/touch';
export default function Days() {
  const root = useRef(), [on, setOn] = useState(0), last = useRef(0), trail = useRef({ x: 0, y: 0, n: 0, side: 1 });
  const set = (id) => setOn(DAYS.findIndex((d) => d.id === id)), d = DAYS[on];
  const { contextSafe } = useGSAP({ scope: root });
  useGSAP(() => {
    const f = gsap.utils.toArray('.place', root.current), a = last.current; if (a === on) return; last.current = on;
    gsap.killTweensOf(f); f.forEach((x, n) => gsap.set(x, { zIndex: n === on ? 2 : n === a ? 1 : 0, opacity: n === on || n === a ? 1 : 0, clipPath: 'none' }));
    if (calm()) { gsap.fromTo(f[on], { opacity: 0 }, { opacity: 1, duration: 0.3 }); return; }
    const y = 18 + on * 13, at = (v) => Math.min(100, Math.max(0, v)); // opens beside the name that was touched, like a path widening
    gsap.fromTo(f[on], { clipPath: `polygon(0% ${y - 3}%, 0% ${y - 3}%, 0% ${y + 3}%, 0% ${y + 3}%)` }, { keyframes: [{ clipPath: `polygon(0% ${at(y - 12)}%, 100% ${at(y - 45)}%, 100% ${at(y + 45)}%, 0% ${at(y + 12)}%)`, duration: 0.55, ease: 'power2.in' }, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 0.5, ease: 'power3.out' }], clearProps: 'clipPath' });
  }, { dependencies: [on], scope: root });
  const walk = contextSafe((e) => {
    if (calm()) return;
    const t = trail.current, r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, dx = x - t.x, dy = y - t.y, far = Math.hypot(dx, dy);
    if (far < Math.max(80, r.width * 0.12)) return;
    const first = !t.x && !t.y; t.x = x; t.y = y; if (first) return;
    const els = root.current.querySelectorAll('.step'), el = els[t.n % els.length]; t.side *= -1;
    const w = el.offsetWidth, h = el.offsetHeight, px = Math.min(r.width - w - 12, Math.max(12, x - w / 2 - (dy / far) * t.side * 34)), py = Math.min(r.height - h - 12, Math.max(12, y - h / 2 + (dx / far) * t.side * 34));
    el.src = `/img/t-${d.id}-${t.n++ % 4}.webp`;
    gsap.killTweensOf(el);
    gsap.timeline().set(el, { x: px, y: py, zIndex: 10 + (t.n % 50), rotation: t.side * 4 }).fromTo(el, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.28, ease: 'power3.out' }).to(el, { scale: 0.94, opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 1.15);
  });
  const enter = () => { trail.current.x = trail.current.y = 0; for (let i = 0; i < 4; i++) new Image().src = `/img/t-${d.id}-${i}.webp`; };
  return <section id="days" className="sec days" data-wait ref={root}>
    <div className="col" {...touch(set)}><h2 data-rise>Where the day can take you</h2>
      <Tabs label="Choose an outing" items={DAYS.map((x) => [x.id, x.name])} on={d.id} set={set} panel="days" className="pale list" />
      <div className="swap">{DAYS.map((x, n) => <div key={x.id} id={`days-${x.id}`} role="tabpanel" aria-labelledby={`days-tab-${x.id}`} data-on={n === on} aria-hidden={n !== on}><p>{x.text}</p><p className="fact"><b>{x.time}</b><span>{x.price}</span></p></div>)}</div>
      <div className="row"><a className="btn pale" href="#visit" onClick={() => plan({ topic: d.name })}>Plan this day</a><button type="button" className="link" onClick={() => open('prices')}>All activities and prices</button></div></div>
    <div className="pic trail" data-open="left" onPointerEnter={enter} onPointerMove={walk}>{DAYS.map((x, n) => <div key={x.id} className="place" style={{ opacity: n ? 0 : 1, zIndex: n ? 0 : 1 }}><Pic name={x.id} alt={n === on ? x.alt : ''} sizes="(max-width:899px) 90vw, 62vw" /></div>)}
      {[0, 1, 2, 3, 4, 5].map((i) => <img key={i} className="step" width="420" height="300" alt="" draggable="false" />)}
      <div className="still">{[0, 1, 2].map((i) => <img key={i} src={`/img/t-${d.id}-${i}.webp`} width="420" height="300" alt="" loading="lazy" />)}</div></div>
  </section>;
}
