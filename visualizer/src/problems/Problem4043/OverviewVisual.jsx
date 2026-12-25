const CSS = `
.ov4043{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4043 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4043-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4043-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4043-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4043-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4043-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4043-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4043-s{opacity:0;animation:ov4043-w 16s infinite}
.ov4043-c0{animation-delay:0s}
.ov4043-c1{animation-delay:4s}
.ov4043-c2{animation-delay:8s}
.ov4043-c3{animation-delay:12s}
@keyframes ov4043-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4043 *{animation:none!important}.ov4043-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4043" aria-label="Each rotation of a string moves a prefix to the end, counting rotations with exactly k equal neighbouring pairs">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {'aabb'.split('').map((x, i) => (
          <g key={i}>
            <rect className="ov4043-b" x={40 + i * 50} y={34} width={40} height={34} rx={6} />
            <text className="ov4043-t" x={60 + i * 50} y={51}>{x}</text>
          </g>
        ))}
        <path className="ov4043-hi ov4043-s ov4043-c1" d="M60 74 Q 160 104 260 74" fill="none" strokeWidth={2} />
        <text className="ov4043-d ov4043-s ov4043-c1" x={160} y={100}>move prefix 'a' to the end: bbaa</text>
        <text className="ov4043-t ov4043-s ov4043-c2" x={160} y={124}>equal neighbour pairs in bbaa: 2</text>
        <text className="ov4043-cap ov4043-s ov4043-c0" x={160} y={158}>Start from the string</text>
        <text className="ov4043-cap ov4043-s ov4043-c1" x={160} y={158}>Rotate: move a prefix to the end</text>
        <text className="ov4043-cap ov4043-s ov4043-c2" x={160} y={158}>Count equal neighbours in the linear text</text>
        <text className="ov4043-cap ov4043-s ov4043-c3 ov4043-e" x={160} y={176}>Goal: rotations with exactly k equal pairs</text>
      </svg>
      <figcaption>Move each prefix to the end of the string and count the rotations whose linear text has exactly k equal neighbouring pairs.</figcaption>
    </figure>
  )
}
