const CSS = `
.ov3955{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3955 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3955-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3955-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3955-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3955-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3955-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3955-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3955-s{opacity:0;animation:ov3955-w 16s infinite}
.ov3955-c0{animation-delay:0s}
.ov3955-c1{animation-delay:4s}
.ov3955-c2{animation-delay:8s}
.ov3955-c3{animation-delay:12s}
@keyframes ov3955-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3955 *{animation:none!important}.ov3955-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3955" aria-label="Binary strings built one position at a time, never placing two 1s in a row, and pruning branches over the cost limit">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <circle className="ov3955-b" cx={160} cy={24} r={14} /><text className="ov3955-t" x={160} y={24}>start</text>
        <circle className="ov3955-b" cx={90} cy={70} r={14} /><text className="ov3955-t" x={90} y={70}>0</text>
        <circle className="ov3955-b" cx={230} cy={70} r={14} /><text className="ov3955-t" x={230} y={70}>1</text>
        <path className="ov3955-ln" d="M160 38 L90 56 M160 38 L230 56" />
        <circle className="ov3955-b" cx={60} cy={120} r={14} /><text className="ov3955-t" x={60} y={120}>00</text>
        <circle className="ov3955-b" cx={120} cy={120} r={14} /><text className="ov3955-t" x={120} y={120}>01</text>
        <path className="ov3955-ln" d="M90 84 L60 106 M90 84 L120 106" />
        <path className="ov3955-ln ov3955-s ov3955-c2" d="M230 84 L 230 130" strokeDasharray="3 3" />
        <text className="ov3955-d ov3955-s ov3955-c2" x={246} y={140}>11 is blocked: pruned</text>
        <text className="ov3955-cap ov3955-s ov3955-c0" x={160} y={166}>Place one character at a time</text>
        <text className="ov3955-cap ov3955-s ov3955-c1" x={160} y={166}>Never place two 1s next to each other</text>
        <text className="ov3955-cap ov3955-s ov3955-c2" x={160} y={166}>Prune any branch whose cost is already too high</text>
        <text className="ov3955-cap ov3955-s ov3955-c3 ov3955-e" x={160} y={178}>Goal: count the valid strings within the limit</text>
      </svg>
      <figcaption>Build strings one position at a time, never placing two 1s in a row and pruning any branch whose cost is already too high.</figcaption>
    </figure>
  )
}
