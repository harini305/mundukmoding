'use client';
export default function Tabs({ label, items, on, set, panel, className = '' }) {
  const ids = items.map((i) => i[0]);
  const key = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = ids[(ids.indexOf(on) + d + ids.length) % ids.length]; set(n); document.getElementById(`${panel}-tab-${n}`)?.focus(); };
  return <div className={`tabs ${className}`} role="tablist" aria-label={label} onKeyDown={key}>{items.map(([id, t]) => <button key={id} type="button" role="tab" id={`${panel}-tab-${id}`} data-touch={id} aria-selected={on === id} aria-controls={`${panel}-${id}`} tabIndex={on === id ? 0 : -1} onClick={() => set(id)}>{t}</button>)}</div>;
}
