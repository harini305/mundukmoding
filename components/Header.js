'use client';
import { useEffect, useState } from 'react';
const LINKS = [['story', 'Story'], ['stay', 'Stay'], ['coffee', 'Coffee'], ['table', 'Table'], ['days', 'Days']];
export default function Header() {
  const [now, setNow] = useState('top'), [menu, setMenu] = useState(false), [solid, setSolid] = useState(false);
  useEffect(() => {
    history.scrollRestoration = 'manual';
    if (!location.hash) scrollTo(0, 0);
    let raf = 0;
    const secs = [...document.querySelectorAll('main > section')], bar = document.querySelector('.top');
    const read = () => { raf = 0; const h = bar.offsetHeight; let id = 'top'; for (const s of secs) if (s.getBoundingClientRect().top <= h + 40) id = s.id; setNow(id); setSolid(secs[0].getBoundingClientRect().bottom <= h + 8); };
    const on = () => { raf = raf || requestAnimationFrame(read); };
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); read();
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    if (!menu) return;
    const key = (e) => { if (e.key === 'Escape') setMenu(false); };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [menu]);
  const shut = () => setMenu(false);
  return <header className={`top ${menu ? 'menu' : ''} ${solid || menu ? 'solid' : ''} ${now === 'visit' && !menu ? 'away' : ''}`}>
    <a href="#top" className="brand" aria-label="Munduk Moding Plantation, back to top" onClick={shut}><img src="/img/logo-white.webp" width="373" height="220" alt="" className="w" /><img src="/img/logo.webp" width="373" height="220" alt="" className="g" /></a>
    <nav id="nav" aria-label="Main">{LINKS.map(([id, t]) => <a key={id} href={'#' + id} aria-current={now === id ? 'true' : undefined} onClick={shut}>{t}</a>)}<a href="#visit" className="btn" onClick={shut}>Plan your stay</a></nav>
    <button type="button" className="burger" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
  </header>;
}
