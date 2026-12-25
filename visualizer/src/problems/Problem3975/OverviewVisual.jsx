const CSS = `
.ov3975{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3975 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3975-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3975-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3975-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3975-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3975-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3975-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3975-s{opacity:0;animation:ov3975-w 16s infinite}
.ov3975-c0{animation-delay:0s}
.ov3975-c1{animation-delay:4s}
.ov3975-c2{animation-delay:8s}
.ov3975-c3{animation-delay:12s}
@keyframes ov3975-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3975 *{animation:none!important}.ov3975-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3975" aria-label="Busy intervals merged when they touch, then the free window is cut out of each merged block">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3975-b" x={24} y={40} width={44} height={24} rx={5} />
        <rect className="ov3975-b" x={68} y={40} width={44} height={24} rx={5} />
        <rect className="ov3975-b" x={170} y={40} width={60} height={24} rx={5} />
        <rect className="ov3975-hi ov3975-s ov3975-c1" x={24} y={36} width={88} height={32} rx={6} />
        <text className="ov3975-d ov3975-s ov3975-c1" x={68} y={28}>touching busy blocks merge</text>
        <rect className="ov3975-hi ov3975-s ov3975-c2" x={112} y={36} width={58} height={32} rx={6} />
        <text className="ov3975-d ov3975-s ov3975-c2" x={160} y={92}>free gaps are what remains in the window</text>
        <text className="ov3975-cap ov3975-s ov3975-c0" x={160} y={130}>Busy intervals in the window, possibly touching</text>
        <text className="ov3975-cap ov3975-s ov3975-c1" x={160} y={130}>Merge touching busy blocks into one</text>
        <text className="ov3975-cap ov3975-s ov3975-c2" x={160} y={130}>Cut the free window out of each merged block</text>
        <text className="ov3975-cap ov3975-s ov3975-c3 ov3975-e" x={160} y={160}>Goal: the free intervals left in the window</text>
      </svg>
      <figcaption>Merge touching busy intervals, then cut the free window out of each merged block.</figcaption>
    </figure>
  )
}
