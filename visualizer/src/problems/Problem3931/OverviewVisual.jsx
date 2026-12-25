const CSS = `
.ov3931{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3931 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3931-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3931-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3931-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3931-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3931-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3931-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3931-s{opacity:0;animation:ov3931-w 16s infinite}
.ov3931-c0{animation-delay:0s}
.ov3931-c1{animation-delay:4s}
.ov3931-c2{animation-delay:8s}
.ov3931-c3{animation-delay:12s}
@keyframes ov3931-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3931 *{animation:none!important}.ov3931-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const d = [1, 4, 6, 3]
  return (
    <figure className="ov3931" aria-label="Neighbouring digits compared by numeric gap; the first pair more than two apart decides the answer">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {d.map((x, i) => (
          <g key={i}>
            <rect className="ov3931-b" x={34 + i * 64} y={50} width={44} height={36} rx={6} />
            <text className="ov3931-t" x={56 + i * 64} y={68}>{x}</text>
          </g>
        ))}
        <path className="ov3931-hi ov3931-s ov3931-c0" d="M78 50 Q 100 30 122 50" fill="none" strokeWidth={2} />
        <text className="ov3931-d ov3931-s ov3931-c0" x={100} y={28}>1 and 4: gap 3</text>
        <path className="ov3931-hi ov3931-s ov3931-c1" d="M142 50 Q 164 30 186 50" fill="none" strokeWidth={2} />
        <text className="ov3931-d ov3931-s ov3931-c1" x={164} y={28}>4 and 6: gap 2, not more than 2</text>
        <path className="ov3931-hi ov3931-s ov3931-c2" d="M206 50 Q 228 30 250 50" fill="none" strokeWidth={2} />
        <text className="ov3931-d ov3931-s ov3931-c2" x={228} y={28}>6 and 3: gap 3, decides it</text>
        <text className="ov3931-cap ov3931-s ov3931-c0" x={160} y={130}>Compare the first neighbouring digit pair</text>
        <text className="ov3931-cap ov3931-s ov3931-c1" x={160} y={130}>Keep scanning while gaps stay within 2</text>
        <text className="ov3931-cap ov3931-s ov3931-c2" x={160} y={130}>The first gap above 2 decides the answer</text>
        <text className="ov3931-cap ov3931-s ov3931-c3 ov3931-e" x={160} y={150}>Goal: the decision for the whole number</text>
      </svg>
      <figcaption>Compare each neighbouring pair of digits by numeric value. The first pair more than two apart decides the answer.</figcaption>
    </figure>
  )
}
