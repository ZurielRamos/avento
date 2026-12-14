// Motor de scroll único para todo el sitio. Sin dependencias.
//  [data-progress] (+ data-range="a,b")  → escribe --p (0..1) en el elemento.
//  [data-parallax="v"] (+ data-spin="deg") → desplaza/gira con el scroll (solo transform).
//  [data-count="n"]                         → cuenta de 0 a n al entrar en pantalla.
// Solo se actualizan los elementos visibles y todo se agrupa en un requestAnimationFrame.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

type Item = { el: HTMLElement; ref: HTMLElement; kind: 'p' | 'x'; range?: [number, number]; speed: number; spin: number };
const items: Item[] = [];
document.querySelectorAll<HTMLElement>('[data-progress]').forEach((el) => {
  const r = el.dataset.range?.split(',').map(Number);
  items.push({ el, ref: el, kind: 'p', range: r && r.length === 2 ? [r[0], r[1]] : undefined, speed: 0, spin: 0 });
});
document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
  // Se mide el contenedor (que no se mueve) para evitar realimentación.
  items.push({ el, ref: el.parentElement ?? el, kind: 'x', speed: +(el.dataset.parallax ?? 0), spin: +(el.dataset.spin ?? 0) });
});

if (!reduce && items.length) {
  const byRef = new Map<HTMLElement, Item[]>();
  items.forEach((it) => byRef.set(it.ref, [...(byRef.get(it.ref) ?? []), it]));
  const live = new Set<Item>();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => byRef.get(e.target as HTMLElement)?.forEach((it) => (e.isIntersecting ? live.add(it) : live.delete(it))));
    schedule();
  }, { rootMargin: '15% 0px' });
  byRef.forEach((_, ref) => io.observe(ref));

  let queued = false;
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  function update() {
    queued = false;
    const vh = innerHeight;
    const reads = [...live].map((it) => [it, it.ref.getBoundingClientRect()] as const);
    for (const [it, r] of reads) {
      if (it.kind === 'p') {
        const [a, b] = it.range ?? [1, -r.height / vh];
        const p = it.range ? (a * vh - r.top) / ((a - b) * vh) : (vh - r.top) / (vh + r.height);
        it.el.style.setProperty('--p', clamp(p).toFixed(4));
      } else {
        const off = r.top + r.height / 2 - vh / 2;
        it.el.style.transform = `translate3d(0, ${(-off * it.speed).toFixed(1)}px, 0) rotate(${(-(off / vh) * it.spin).toFixed(2)}deg)`;
      }
    }
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  schedule();
}

if (!reduce) {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const to = +el.dataset.count!;
    el.textContent = '0';
    const io = new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now(), dur = 1600;
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = String(Math.round(to * (1 - Math.pow(2, -10 * k))));
        if (k < 1) requestAnimationFrame(tick); else el.textContent = String(to);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
  });
}
