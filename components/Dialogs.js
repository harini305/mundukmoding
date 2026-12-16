'use client';
import { useEffect, useRef, useState } from 'react';
import { FAQ, PRICES, REVIEWS, TERMS } from '@/lib/data';
const T = { prices: 'Activities and prices', faq: 'Before you come', reviews: 'What guests say', terms: 'Good to know', map: 'How to find us' };
export default function Dialogs() {
  const ref = useRef(), [on, setOn] = useState(null);
  useEffect(() => { const f = (e) => setOn(e.detail); addEventListener('mmp:dialog', f); return () => removeEventListener('mmp:dialog', f); }, []);
  useEffect(() => { if (on && !ref.current.open) { ref.current.showModal(); ref.current.firstChild.scrollTop = 0; } document.documentElement.classList.toggle('held', !!on); }, [on]);
  const shut = () => ref.current.close();
  return <dialog ref={ref} onClose={() => setOn(null)} onClick={(e) => e.target === ref.current && shut()} aria-labelledby="dlg">{on && <div className="sheet">
    <div className="sheet-top"><h2 id="dlg">{T[on]}</h2><button type="button" className="btn" onClick={shut}>Close</button></div>
    {on === 'prices' && <><div className="price-cols">{PRICES.map(([h, l]) => <div key={h}><h3>{h}</h3><ul>{l.map(([n, t, p]) => <li key={n}><b>{n}</b><span>{t}</span><span>{p}</span></li>)}</ul></div>)}</div><p>Prices are subject to 21% tax and service charge. Activities cancelled on the day at or after 8:00 AM are charged in full.</p></>}
    {on === 'faq' && <div className="faq">{FAQ.map(([q, a], i) => <details key={q} name="faq" open={!i}><summary>{q}</summary><p>{a}</p></details>)}</div>}
    {on === 'reviews' && <div className="voices">{REVIEWS.map(([n, t]) => <blockquote key={n}><p>“{t}”</p><cite>{n}, Google review</cite></blockquote>)}</div>}
    {on === 'terms' && <ul className="terms">{TERMS.map((t) => <li key={t}>{t}</li>)}</ul>}
    {on === 'map' && <><iframe title="Map of Munduk Moding Plantation" loading="lazy" src="https://www.google.com/maps?q=Munduk+Moding+Plantation+Nature+Resort&output=embed" /><p>Desa Gobleg, Buleleng, Bali. About 2.5 hours by car from the airport, depending on traffic.</p></>}
  </div>}</dialog>;
}
