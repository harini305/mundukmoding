'use client';
import { useState } from 'react';
import Pic from './Pic';
import { VILLAS, plan } from '@/lib/data';
const FITS = [[3, '2 to 3 guests'], [5, 'Up to 5'], [15, 'Up to 15']];
export default function Stay() {
  const [fit, setFit] = useState(0), [one, setOne] = useState(null), [near, setNear] = useState(false); // the inside photos are fetched once someone touches the section
  return <section id="stay" className="sec stay" onPointerMove={near ? undefined : () => setNear(true)} onPointerDown={near ? undefined : () => setNear(true)} onFocus={near ? undefined : () => setNear(true)}>
    <div className="stay-head"><h2 data-rise>Six places to wake above the valley</h2>
      <blockquote data-rise>“A beautiful private view, a heated jacuzzi and an open fireplace.” <cite>Sean Strecker, Google review</cite></blockquote>
      <div className="fits" role="group" aria-label="Show villas by number of guests">{FITS.map(([n, t]) => <button key={n} type="button" aria-pressed={fit === n} onClick={() => { setOne(null); setFit(fit === n ? 0 : n); }}>{t}</button>)}</div></div>
    <ul className={`cards ${near ? '' : 'far'}`}>{VILLAS.map((v, i) => { const turned = one === v.id || (fit && v.guests === fit); return <li key={v.id} data-deal className={`card ${turned ? 'on' : ''}`} style={{ '--i': i % 3 + Math.floor(i / 3) }}>
      <div className="flip">
        <button type="button" className="face front" aria-expanded={!!turned} aria-label={`${v.name}, ${v.size} square metres. Show the inside`} onClick={() => setOne(one === v.id ? null : v.id)}><Pic name={v.img || v.id} alt="" sizes="(max-width:599px) 90vw, (max-width:899px) 50vw, 33vw" pos={v.pos} /><span><b>{v.name}</b><em>{v.size} m²</em></span></button>
        <div className="face back"><Pic name={v.id + 'In'} alt={`Inside the ${v.name}`} sizes="(max-width:599px) 90vw, (max-width:899px) 50vw, 33vw" /><div><h3>{v.name}</h3><p>{v.has}. {v.size} m², up to {v.guests} guests.</p><a className="btn pale" href="#visit" onClick={() => plan({ villa: v.name, topic: 'A stay' })}>Ask for rates</a></div></div>
      </div></li>; })}</ul>
  </section>;
}
