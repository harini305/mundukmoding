'use client';
import { useEffect, useState } from 'react';
import { open, WA } from '@/lib/data';
const MORE = [['faq', 'Questions'], ['reviews', 'Guest reviews'], ['prices', 'Prices'], ['map', 'Map'], ['terms', 'Terms']];
export default function Footer() {
  const [gone, setGone] = useState(true);
  useEffect(() => { // the floating button rests on the first and last screens
    const s = { top: true, visit: false }, io = new IntersectionObserver((es) => { es.forEach((e) => { s[e.target.id] = e.isIntersecting; }); setGone(s.top || s.visit); }, { threshold: 0.05 });
    io.observe(document.getElementById('top')); io.observe(document.getElementById('visit')); return () => io.disconnect();
  }, []);
  return <><footer><a href="#top" aria-label="Back to top"><img src="/img/logo-white.webp" width="373" height="220" alt="Munduk Moding Plantation" loading="lazy" /></a>
    <nav aria-label="More information">{MORE.map(([k, t]) => <button key={k} type="button" onClick={() => open(k)}>{t}</button>)}</nav>
    <small>© 2026 Munduk Moding Plantation</small></footer>
    <a className={`wa ${gone ? 'gone' : ''}`} href={`https://wa.me/${WA}`} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" tabIndex={gone ? -1 : 0}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.59-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48s1.070 2.880 1.210 3.070c.15.2 2.100 3.200 5.080 4.490.71.3 1.260.49 1.690.62.71.23 1.360.2 1.870.12.57-.08 1.760-.72 2-1.410.25-.7.25-1.290.18-1.410-.07-.13-.27-.2-.57-.35M12.050 21.780h-.01a9.870 9.870 0 0 1-5.030-1.380l-.36-.21-3.740.98 1-3.650-.24-.37a9.860 9.860 0 0 1-1.510-5.260c0-5.450 4.440-9.880 9.890-9.880a9.830 9.830 0 0 1 9.890 9.890c0 5.450-4.440 9.880-9.890 9.880" /></svg></a></>;
}
