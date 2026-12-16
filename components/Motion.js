'use client';
// Every section reveals once as it arrives: heading line by line, then its text, while its photos open in their own way.
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
const FULL = 'inset(0% 0% 0% 0%)', CUT = { right: 'inset(0% 0% 0% 100%)', left: 'inset(0% 100% 0% 0%)', up: 'inset(100% 0% 0% 0%)', down: 'inset(0% 0% 100% 0%)' };
// Splits a text into lines, plays them, then puts the original text back.
const live = new Map();
const stop = (el) => { const x = live.get(el); if (x) { live.delete(el); x.t.kill(); x.s.revert(); } };
const lines = (el, vars, mask) => {
  stop(el);
  const s = SplitText.create(el, { type: 'lines', linesClass: 'ln', aria: 'none', ...(mask && { mask: 'lines' }) });
  live.set(el, { s, t: gsap.from(s.lines, { ...vars, onComplete: () => stop(el) }) });
};
const head = (el, delay = 0) => lines(el, { yPercent: 125, duration: 1.05, stagger: 0.13, delay, ease: 'power4.out' }, true);
const parts = (box) => (box.matches('p') ? [box] : [...box.children]);
const copy = (box, delay = 0) => parts(box).forEach((p, i) => { // a plain paragraph, or the shown text of a tab
  const d = delay + i * 0.12;
  if (p.matches('p:not(.fact)')) lines(p, { y: 22, opacity: 0, duration: 0.8, stagger: 0.09, delay: d, ease: 'power3.out' });
  else gsap.fromTo(p, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: d, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' });
});
// After a tab change the new text opens from top to bottom. No splitting here, so it stays quick on phones.
const turn = (box) => { const p = parts(box); p.forEach(stop); gsap.fromTo(p, { y: 16, clipPath: 'inset(0% 0% 100% 0%)' }, { y: 0, clipPath: 'inset(0% 0% -15% 0%)', duration: 0.65, stagger: 0.07, ease: 'power3.out', overwrite: true, clearProps: 'transform,clipPath,opacity' }); };
export default function Motion() {
  useEffect(() => { // a section's photos are fetched when it is about one screen away
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.querySelectorAll('img:not(.step)').forEach((i) => { i.loading = 'eager'; }); e.target.removeAttribute('data-wait'); }), { rootMargin: '80% 0px' });
    document.querySelectorAll('.sec').forEach((s) => io.observe(s)); return () => io.disconnect();
  }, []);
  useGSAP(() => {
    const mm = gsap.matchMedia(), all = (s) => [...document.querySelectorAll(s)];
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const pend = new Map(), wide = innerWidth > 899, hosts = new Map();
      // One watcher for everything: the whole section on desktop, each piece on a phone
      const eye = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; eye.unobserve(e.target); hosts.get(e.target).forEach(play); }), { rootMargin: wide ? '0px 0px -38% 0px' : '0px 0px -10% 0px' });
      const play = (el) => { const f = pend.get(el); if (f) { pend.delete(el); f(); } };
      const arm = (el, from, show, host = el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.9) return;
        gsap.set(el, from); pend.set(el, show);
        const h = wide ? el.closest('.sec') : host; if (hosts.has(h)) hosts.get(h).push(el); else { hosts.set(h, [el]); eye.observe(h); }
      };
      const to = (el, from, end, delay, duration, ease, host) => arm(el, from, () => gsap.to(el, { ...end, duration, delay: wide ? delay : delay / 3, ease, clearProps: Object.keys(from).map((k) => (/^(x|y|xPercent|yPercent|scale)$/.test(k) ? 'transform' : k)).join() }), host);
      const cut = (el, way, delay = 0, time = 1.25, host) => to(el, { clipPath: CUT[way] }, { clipPath: FULL }, delay, time, 'power3.inOut', host);
      const zoom = (el, delay = 0, host) => wide && to(el, { scale: 1.18 }, { scale: 1 }, delay, 1.9, 'power3.out', host);
      const lift = (el, delay, host) => to(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1 }, delay, 0.75, 'power3.out', host);

      // Text
      all('.sec h2').forEach((el) => arm(el, { opacity: 0 }, () => { gsap.set(el, { clearProps: 'opacity' }); head(el, 0.1); }));
      all('.swap').forEach((el) => arm(el, { opacity: 0 }, () => { gsap.set(el, { clearProps: 'opacity' }); const t = el.querySelector('[data-on=true]'); if (wide) copy(t, 0.5); else turn(t); }));
      all('.lead,.until').forEach((el) => arm(el, { opacity: 0 }, () => { gsap.set(el, { clearProps: 'opacity' }); if (wide) copy(el, 0.35); else turn(el); }));
      all('.stay blockquote').forEach((el) => cut(el, 'left', 0.4, 1.1));
      all('.sec .tabs,.fits').forEach((g) => [...g.children].forEach((b, i) => lift(b, 0.35 + i * 0.06, g)));
      all('.sec>.col>.btn,.sec>.col>.fact,.sec>.col>.row').forEach((el) => lift(el, 0.85));

      // Photos: each section opens in its own way
      all('.zoomer').forEach((el) => cut(el, 'right')); all('.frame:first-child img').forEach((el) => zoom(el, 0, el.closest('.pic')));
      all('.card').forEach((el, i) => { const d = wide ? 0.2 + (i % 3) * 0.14 + Math.floor(i / 3) * 0.2 : 0; cut(el, 'up', d, 1.1); zoom(el.querySelector('.front img'), d, el); });
      all('.drops').forEach((el) => cut(el, 'down', 0, 1.3)); all('.drop:first-child img').forEach((el) => zoom(el, 0, el.closest('.drops')));
      all('.branch').forEach((el) => to(el, { xPercent: 55, opacity: 0 }, { xPercent: 0, opacity: 1 }, 0.5, 1.2, 'power3.out', el.parentNode));
      all('.cherry img').forEach((el, i) => to(el, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: el.matches('.r') && !el.parentNode.matches('.ripe') ? 0 : 1 }, 1.1 + Math.floor(i / 2) * 0.09, 0.6, 'back.out(1.6)', el.closest('.harvest')));
      all('.basket').forEach((el) => to(el, { yPercent: 45, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.8, 0.9, 'power3.out', el.parentNode));
      all('.say').forEach((el) => to(el, { opacity: 0 }, { opacity: 1 }, 1.5, 0.6, 'power1.out', el.parentNode));
      all('.meal:first-child img').forEach((el, i) => cut(el, i ? 'up' : 'left', 0.15 + i * 0.3, 1.2, el.closest('.meals')));
      all('.lane button').forEach((el, i) => cut(el, 'left', 0.5 + i * 0.11, 0.95));
      all('.trail').forEach((el) => to(el, { clipPath: 'polygon(0% 0%, 0% 0%, -45% 100%, 0% 100%)' }, { clipPath: 'polygon(0% 0%, 145% 0%, 100% 100%, 0% 100%)' }, 0, 1.4, 'power3.inOut')); all('.place:first-child img').forEach((el) => zoom(el, 0, el.closest('.pic')));
      all('.offer').forEach((el) => cut(el, 'up', 0, 1.3)); all('.offer>picture>img').forEach((el) => zoom(el, 0, el.closest('.offer')));
      all('.offer li').forEach((el, i) => lift(el, 0.7 + i * 0.12));
      all('.visit form>:not(.lead)').forEach((el, i) => lift(el, 0.4 + i * 0.07));

      // Choosing a tab reveals its text again
      const mo = new MutationObserver((ms) => ms.forEach(({ target: el }) => { if (!el.parentNode.matches('.swap') || pend.has(el.parentNode)) return; if (el.dataset.on === 'true') turn(el); else [el, ...el.children].forEach(stop); }));
      all('.swap').forEach((s) => mo.observe(s, { subtree: true, attributes: true, attributeFilter: ['data-on'] }));
      // Failsafe: whatever is on screen and still hidden shows itself.
      const check = setInterval(() => { [...pend.keys()].forEach((el) => { const r = (wide ? el.closest('.sec') : el).getBoundingClientRect(); if (r.top < innerHeight * 0.95 && r.bottom > 0) play(el); }); if (!pend.size) clearInterval(check); }, 1500);
      return () => { clearInterval(check); eye.disconnect(); mo.disconnect(); [...live.keys()].forEach(stop); };
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  });
  return null;
}
