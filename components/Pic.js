import dims from '@/lib/images.json';
export default function Pic({ name, alt = '', sizes = '50vw', eager, pos, className }) {
  const [w, h, ws] = dims[name];
  const set = (x) => ws.map((v) => `/img/${name}-${v}.${x} ${v}w`).join(', ');
  return <picture><source type="image/avif" srcSet={set('avif')} sizes={sizes} />
    <img src={`/img/${name}.webp`} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} style={pos ? { objectPosition: pos } : undefined} /></picture>;
}
