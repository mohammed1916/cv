const CSS = `
.ov3924{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3924 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3924-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3924-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3924-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3924-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3924-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3924-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3924-s{opacity:0;animation:ov3924-w 16s infinite}
.ov3924-c0{animation-delay:0s}
.ov3924-c1{animation-delay:4s}
.ov3924-c2{animation-delay:8s}
.ov3924-c3{animation-delay:12s}
@keyframes ov3924-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3924 *{animation:none!important}.ov3924-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3924" aria-label="Thresholds tried in increasing order; a 0-1 search asks whether the target is reached with at most k heavy edges">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <circle className="ov3924-b" cx={40} cy={90} r={16} /><text className="ov3924-t" x={40} y={90}>s</text>
        <circle className="ov3924-b" cx={150} cy={50} r={16} /><text className="ov3924-t" x={150} y={50}>u</text>
        <circle className="ov3924-b" cx={150} cy={130} r={16} /><text className="ov3924-t" x={150} y={130}>v</text>
        <circle className="ov3924-b" cx={270} cy={90} r={16} /><text className="ov3924-t" x={270} y={90}>t</text>
        <path className="ov3924-ln" d="M56 84 L134 56 M56 96 L134 124 M166 56 L254 84 M166 124 L254 96" />
        <path className="ov3924-hi ov3924-s ov3924-c2" d="M56 96 L134 124 M166 124 L254 96" fill="none" strokeWidth={3} />
        <text className="ov3924-d ov3924-s ov3924-c1" x={160} y={24}>threshold t: only edges up to weight t</text>
        <text className="ov3924-d ov3924-s ov3924-c2" x={160} y={160}>path through two heavy edges: over the budget of k</text>
        <text className="ov3924-cap ov3924-s ov3924-c0" x={160} y={178}>Try weights in increasing order as the threshold</text>
        <text className="ov3924-cap ov3924-s ov3924-c1" x={160} y={178}>Heavy edges count against the budget k</text>
        <text className="ov3924-cap ov3924-s ov3924-c2" x={160} y={178}>Reach t with at most k heavy edges, or move on</text>
        <text className="ov3924-cap ov3924-s ov3924-c3 ov3924-e" x={160} y={178}>Goal: smallest threshold that succeeds</text>
      </svg>
      <figcaption>Try each weight as a threshold in increasing order and check, with a 0-1 search, whether the target is reached with at most k heavy edges.</figcaption>
    </figure>
  )
}
