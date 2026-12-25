const CSS = `
.ov3973{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3973 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3973-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3973-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3973-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3973-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3973-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3973-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3973-s{opacity:0;animation:ov3973-w 16s infinite}
.ov3973-c0{animation-delay:0s}
.ov3973-c1{animation-delay:4s}
.ov3973-c2{animation-delay:8s}
.ov3973-c3{animation-delay:12s}
@keyframes ov3973-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3973 *{animation:none!important}.ov3973-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3973" aria-label="Alice and Bob each climb a rooted tree through gates of matching colour, counting the choices that reach their lowest common ancestor">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov3973-ln" d="M160 26 L100 76 M160 26 L220 76 M100 76 L80 126 M220 76 L240 126" />
        <circle className="ov3973-hi" cx={160} cy={26} r={15} /><text className="ov3973-t" x={160} y={26}>LCA</text>
        <circle className="ov3973-b" cx={100} cy={76} r={14} /><text className="ov3973-t" x={100} y={76}>A</text>
        <circle className="ov3973-b" cx={220} cy={76} r={14} /><text className="ov3973-t" x={220} y={76}>B</text>
        <circle className="ov3973-b" cx={80} cy={126} r={14} /><text className="ov3973-t" x={80} y={126}>Alice</text>
        <circle className="ov3973-b" cx={240} cy={126} r={14} /><text className="ov3973-t" x={240} y={126}>Bob</text>
        <path className="ov3973-hi ov3973-s ov3973-c1" d="M80 126 L 100 76 L 160 26" fill="none" strokeWidth={2.5} />
        <path className="ov3973-hi ov3973-s ov3973-c2" d="M240 126 L 220 76 L 160 26" fill="none" strokeWidth={2.5} />
        <text className="ov3973-cap ov3973-s ov3973-c0" x={160} y={168}>Each node has red, blue and white gates</text>
        <text className="ov3973-cap ov3973-s ov3973-c1" x={160} y={168}>Alice climbs one gate at a time toward the LCA</text>
        <text className="ov3973-cap ov3973-s ov3973-c2" x={160} y={168}>Bob climbs the same way; count the gate choices</text>
        <text className="ov3973-cap ov3973-s ov3973-c3 ov3973-e" x={160} y={180}>Goal: count choices that meet at the LCA, XOR-ed</text>
      </svg>
      <figcaption>In a rooted tree each node has red, blue and white gates; a card passes a gate of its colour and stays, or passes a white gate and flips. For each query, count the gate choices that bring Alice and Bob up to their lowest common ancestor.</figcaption>
    </figure>
  )
}
