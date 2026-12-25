const CSS = `
.ov3995{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3995 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3995-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3995-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3995-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3995-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3995-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3995-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3995-s{opacity:0;animation:ov3995-w 16s infinite}
.ov3995-c0{animation-delay:0s}
.ov3995-c1{animation-delay:4s}
.ov3995-c2{animation-delay:8s}
.ov3995-c3{animation-delay:12s}
@keyframes ov3995-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3995 *{animation:none!important}.ov3995-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3995" aria-label="Disjoint source windows rewritten by wildcard rules so the result matches the target, tracked with a prefix table">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {'abcde'.split('').map((ch, i) => (
          <g key={i}>
            <rect className="ov3995-b" x={26 + i * 56} y={34} width={44} height={34} rx={6} />
            <text className="ov3995-t" x={48 + i * 56} y={51}>{ch}</text>
          </g>
        ))}
        <rect className="ov3995-hi ov3995-s ov3995-c1" x={22} y={30} width={112} height={42} rx={8} />
        <text className="ov3995-d ov3995-s ov3995-c1" x={78} y={90}>window ab rewritten to xy for cost 2</text>
        <rect className="ov3995-hi ov3995-s ov3995-c2" x={134} y={30} width={112} height={42} rx={8} />
        <text className="ov3995-d ov3995-s ov3995-c2" x={190} y={112}>next window, disjoint from the first</text>
        <text className="ov3995-cap ov3995-s ov3995-c0" x={160} y={150}>Source string and target string</text>
        <text className="ov3995-cap ov3995-s ov3995-c1" x={160} y={150}>Pick disjoint windows and their rewrite cost</text>
        <text className="ov3995-cap ov3995-s ov3995-c2" x={160} y={150}>Prefix table keeps the cheapest cost so far</text>
        <text className="ov3995-cap ov3995-s ov3995-c3 ov3995-e" x={160} y={172}>Goal: cheapest conversion of the whole string</text>
      </svg>
      <figcaption>Rewrite disjoint windows of the source with wildcard rules so the result equals the target. A prefix DP tracks the cheapest way to reach each position, with windows chosen one after another.</figcaption>
    </figure>
  )
}
