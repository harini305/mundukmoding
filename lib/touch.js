// Resting the cursor on anything marked data-touch calls act(value). Only real movement counts, not the page scrolling under a still cursor.
export default function touch(act, wait = 150) {
  let timer, now = null, px = -1, py = -1;
  return {
    onPointerMove(e) {
      if (e.pointerType !== 'mouse' || e.buttons || (e.clientX === px && e.clientY === py)) return;
      px = e.clientX; py = e.clientY;
      const el = e.target.closest('[data-touch]');
      if (el === now) return;
      now = el; clearTimeout(timer);
      if (el) timer = setTimeout(() => act(el.dataset.touch), wait);
    },
    onPointerLeave() { now = null; clearTimeout(timer); },
  };
}
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
