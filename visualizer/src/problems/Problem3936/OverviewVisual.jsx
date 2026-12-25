const CSS = `
.ov3936{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3936 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3936-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3936-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3936-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3936-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3936-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3936-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3936-s{opacity:0;animation:ov3936-w 16s infinite}
.ov3936-c0{animation-delay:0s}
.ov3936-c1{animation-delay:4s}
.ov3936-c2{animation-delay:8s}
.ov3936-c3{animation-delay:12s}
@keyframes ov3936-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3936 *{animation:none!important}.ov3936-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const a = [0, 3, 0, 5, 7, 0]
  return (
    <figure className="ov3936" aria-label="Misplaced zeros in the front are paired with misplaced values in the back, one swap per pair">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {a.map((x, i) => (
          <g key={i}>
            <rect className={x === 0 ? 'ov3936-hi' : 'ov3936-b'} x={22 + i * 48} y={40} width={40} height={34} rx={6} />
            <text className="ov3936-t" x={42 + i * 48} y={57}>{x}</text>
          </g>
        ))}
        <path className="ov3936-hi ov3936-s ov3936-c1" d="M42 78 Q 110 110 178 78" fill="none" strokeWidth={2} />
        <path className="ov3936-hi ov3936-s ov3936-c2" d="M90 78 Q 170 124 250 78" fill="none" strokeWidth={2} />
        <text className="ov3936-d ov3936-s ov3936-c1" x={110} y={112}>swap a misplaced zero with a value in the back</text>
        <text className="ov3936-cap ov3936-s ov3936-c0" x={160} y={150}>Highlighted zeros sit in the front, out of place</text>
        <text className="ov3936-cap ov3936-s ov3936-c1" x={160} y={150}>Pair each misplaced zero with one misplaced value</text>
        <text className="ov3936-cap ov3936-s ov3936-c2" x={160} y={150}>Each pair costs one swap</text>
        <text className="ov3936-cap ov3936-s ov3936-c3 ov3936-e" x={160} y={150}>Goal: fewest swaps to move every zero to the end</text>
      </svg>
      <figcaption>Zeros must end up in the last slots. Pair each misplaced zero in the front with a misplaced value in the back, one swap per pair.</figcaption>
    </figure>
  )
}
