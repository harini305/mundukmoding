'use client';
// "Mirror turn": the next photo shows up as a reflection in the pool, then the scene folds over along the water line.
import { Fragment, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { HERO } from '@/lib/data';
import { calm } from '@/lib/touch';
const Y = 0.62; // every photo is placed so its pool edge sits at this height of the screen
const TURNS = [{ from: 0.5, way: 1, tilt: 0 }, { from: 0, way: -1, tilt: 2.5 }, { from: 1, way: 1, tilt: -2.5 }, { from: 0.5, way: -1, tilt: 0 }];
const Photo = ({ s, n, eager, alt = '' }) => <picture>
  <source media="(max-width:899px) and (orientation:portrait)" type="image/avif" srcSet={`/img/${s.id}-m.avif`} /><source media="(max-width:899px) and (orientation:portrait)" srcSet={`/img/${s.id}-m.webp`} />
  <source type="image/avif" srcSet={`/img/${s.id}.avif`} /><img data-n={n} src={`/img/${s.id}.webp`} width={s.w} height={s.h} alt={alt} style={{ '--l': s.line, '--r': s.w / s.h }} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" draggable="false" /></picture>;
export default function Hero() {
  const root = useRef(), go = useRef(() => {});
  useGSAP((ctx, safe) => {
    const el = root.current, q = gsap.utils.selector(el), full = q('.full'), flaps = q('.flap'), shades = q('.shade');
    let cur = 0, turn = 0, busy = false, seen = true, timer, boxes = [];
    const size = () => {
      const W = el.clientWidth, H = el.clientHeight, port = innerWidth < 900 && innerHeight > innerWidth;
      boxes = HERO.map((s) => { // the size and offset that cover the screen with the pool edge at Y
        const r = (port ? s.w / 2 : s.w) / s.h, h = Math.ceil(Math.max((Y * H) / s.line, ((1 - Y) * H) / (1 - s.line), W / r)), w = h * r, x = (W - w) / 2, top = Y * H - s.line * h;
        return { h, w, x, top, W, H, px: (v) => (port ? (v - 0.25) * 2 : v) * w + x };
      });
      full.forEach((f, n) => { const b = boxes[n]; gsap.set(f.querySelector('img'), { width: b.w, height: b.h, left: b.x, top: b.top }); });
      flaps.forEach((f, n) => { const b = boxes[n]; gsap.set(f, { top: Y * H, height: Y * H }); gsap.set(f.querySelector('img'), { width: b.w, height: b.h, left: b.x, top: -(1 - HERO[n].line) * b.h, scaleY: -1 }); });
    };
    const load = (n) => Promise.all([full[n], flaps[n]].map((f) => { const i = f.querySelector('img'); i.style.display = 'block'; i.loading = 'eager'; return i.decode().catch(() => {}); }));
    const wait = () => { clearTimeout(timer); timer = setTimeout(() => (seen && !document.hidden && !el.querySelector(':focus-visible') ? go.current() : wait()), 7000); };
    const done = (next) => { gsap.set(full, { opacity: 0, zIndex: 0, clipPath: 'none' }); gsap.set(full[next], { opacity: 1, zIndex: 1 }); gsap.set(flaps, { visibility: 'hidden', rotationX: 0, rotation: 0, clipPath: 'none' }); gsap.set(shades, { opacity: 0 }); cur = next; busy = false; load((next + 1) % HERO.length); wait(); };
    go.current = safe(async () => {
      if (busy) return; busy = true; clearTimeout(timer);
      const next = (cur + 1) % HERO.length, t = TURNS[turn++ % TURNS.length], flap = flaps[next], under = full[next], b = boxes[cur], H = b.H;
      await load(next); if (!root.current) return;
      if (calm()) { gsap.set(under, { zIndex: 2, opacity: 0 }); gsap.to(under, { opacity: 1, duration: 0.4, onComplete: () => done(next) }); return; }
      // The pool's outline in flap coordinates, and the wider shape it grows into
      const p = HERO[cur].pool, x0 = b.px(p[0][0]), x1 = b.px(p[1][0]), h = Y * H, k = (h / (b.h * (1 - HERO[cur].line)));
      const x2 = x1 + (b.px(p[2][0]) - x1) * k, x3 = x0 + (b.px(p[3][0]) - x0) * k, mid = x0 + (x1 - x0) * t.from, mb = x3 + (x2 - x3) * t.from;
      const s = { a: mid, b: mid, c: mb, d: mb };
      const cut = () => { flap.style.clipPath = `polygon(${s.a}px 0,${s.b}px 0,${s.c}px 100%,${s.d}px 100%)`; };
      cut(); gsap.set(flap, { visibility: 'visible', zIndex: 5, transformPerspective: 1500, transformOrigin: '50% 0%', rotationX: 0 });
      gsap.timeline({ onComplete: () => done(next) })
        .to(s, { a: x0, b: x1, c: x2, d: x3, duration: 0.95, ease: 'power3.inOut', onUpdate: cut })
        .to(s, { a: -b.W * 0.1, b: b.W * 1.1, c: b.W * 1.1, d: -b.W * 0.1, duration: 0.6, ease: 'power2.inOut', onUpdate: cut }, '+=0.12')
        .add(() => { flap.style.clipPath = 'none'; gsap.set(under, { opacity: 1, zIndex: 3, clipPath: `inset(${Y * 100}% 0 0 0)` }); })
        .to(flap, { rotationX: 180 * t.way, duration: 1.35, ease: 'power3.inOut' }, 'turn')
        .to(flap, { rotation: t.tilt, duration: 0.67, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 'turn')
        .fromTo(flap.querySelector('.shade'), { opacity: 0 }, { opacity: 0.5, duration: 0.67, ease: 'sine.in', yoyo: true, repeat: 1 }, 'turn');
    });
    size(); addEventListener('resize', size);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; zoom?.[seen ? 'resume' : 'pause'](); }, { threshold: 0.2 }); 
    const zoom = calm() ? null : gsap.fromTo(q('.stage'), { scale: 1 }, { scale: 1.03, duration: 10, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: `50% ${Y * 100}%` });
    io.observe(el); wait(); const warm = setTimeout(() => load(1), 1800);
    return () => { removeEventListener('resize', size); io.disconnect(); clearTimeout(timer); clearTimeout(warm); };
  }, { scope: root });
  return <section id="top" className="hero" ref={root} aria-label="Munduk Moding Plantation">
    <div className="stage" onClick={() => go.current()}>{HERO.map((s, n) => <div key={s.id} className="full" style={{ opacity: n ? 0 : 1, zIndex: n ? 0 : 1 }}><Photo s={s} n={n} eager={!n} alt={n ? '' : s.alt} /></div>)}
      {HERO.map((s, n) => <div key={s.id} className="flap" aria-hidden="true"><Photo s={s} n={n} /><i className="shade" /></div>)}</div>
    <div className="hero-text"><h1>{['Where', 'nature', 'creates', 'art'].map((w, i) => <Fragment key={w}><span className="w"><span style={{ '--i': i }}>{w}</span></span>{i < 3 ? ' ' : ''}</Fragment>)}</h1><p>A coffee plantation resort 1,200 metres up in North Bali, with infinity pools above the Java Sea.</p>
      <div className="row"><a className="btn pale" href="#visit">Plan your stay</a><a className="btn line" href="#stay">See the villas</a></div></div>
    <button type="button" className="turn" onClick={() => go.current()}>Turn the view</button>
  </section>;
}
