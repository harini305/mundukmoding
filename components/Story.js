'use client';
// "Step back": each year zooms out, so the last photo becomes a small spot inside the next one.
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Pic from './Pic';
import Tabs from './Tabs';
import { STORY } from '@/lib/data';
import touch, { calm } from '@/lib/touch';
export default function Story() {
  const root = useRef(), [on, setOn] = useState(0), last = useRef(0);
  const set = (id) => setOn(STORY.findIndex((s) => s.id === id));
  useGSAP(() => {
    const f = gsap.utils.toArray('.frame', root.current), a = last.current, b = on; if (a === b) return; last.current = b;
    gsap.killTweensOf(f); f.forEach((x, n) => n !== a && n !== b && gsap.set(x, { opacity: 0, zIndex: 0 }));
    if (calm()) { gsap.set(f[a], { zIndex: 1 }); gsap.fromTo(f[b], { zIndex: 2, opacity: 0, scale: 1 }, { opacity: 1, duration: 0.3 }); return; }
    const out = b > a, big = f[Math.max(a, b)], small = f[Math.min(a, b)], at = STORY[Math.max(a, b)].at, org = `${at[0] * 100}% ${at[1] * 100}%`, Z = 6;
    gsap.set([big, small], { transformOrigin: org }); gsap.set(big, { zIndex: 1, opacity: 1 }); gsap.set(small, { zIndex: 2 });
    const o = { duration: 1.5, ease: 'power3.inOut', overwrite: 'auto' };
    if (out) { gsap.fromTo(big, { scale: Z }, { scale: 1, ...o }); gsap.fromTo(small, { scale: 1 }, { scale: 1 / Z, ...o }); gsap.fromTo(small, { opacity: 1 }, { opacity: 0, duration: 0.45, delay: 0.95, ease: 'sine.inOut' }); }
    else { gsap.fromTo(big, { scale: 1 }, { scale: Z, ...o }); gsap.fromTo(small, { scale: 1 / Z }, { scale: 1, ...o }); gsap.fromTo(small, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'sine.inOut' }); }
  }, { dependencies: [on], scope: root });
  return <section id="story" className="sec story" data-wait ref={root}>
    <div className="col" {...touch(set)}><h2 data-rise>An abandoned coffee farm, brought back</h2>
      <Tabs label="Our story by year" items={STORY.map((s) => [s.id, s.id])} on={STORY[on].id} set={set} panel="story" />
      <div className="swap">{STORY.map((s, n) => <p key={s.id} id={`story-${s.id}`} role="tabpanel" aria-labelledby={`story-tab-${s.id}`} data-on={n === on} aria-hidden={n !== on}>{s.text}</p>)}</div>
      <a className="btn" href="#coffee">Taste the coffee</a></div>
    <div className="pic zoomer" data-open="right">{STORY.map((s, n) => <div key={s.id} className="frame" style={{ opacity: n ? 0 : 1, zIndex: n ? 0 : 1 }}><Pic name={s.img} alt={n === on ? s.alt : ''} sizes="(max-width:899px) 90vw, 55vw" /></div>)}</div>
  </section>;
}
