const CSS = `
.ov4042{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4042 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4042-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4042-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4042-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4042-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4042-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4042-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4042-s{opacity:0;animation:ov4042-w 16s infinite}
.ov4042-c0{animation-delay:0s}
.ov4042-c1{animation-delay:4s}
.ov4042-c2{animation-delay:8s}
.ov4042-c3{animation-delay:12s}
@keyframes ov4042-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4042 *{animation:none!important}.ov4042-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4042" aria-label="Values in each queried range tallied, accepting a range with exactly k distinct values, each appearing an even number of times">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[3, 3, 5, 5].map((x, i) => (
          <g key={i}>
            <rect className="ov4042-b" x={34 + i * 56} y={44} width={44} height={34} rx={6} />
            <text className="ov4042-t" x={56 + i * 56} y={61}>{x}</text>
          </g>
        ))}
        <rect className="ov4042-hi ov4042-s ov4042-c1" x={28} y={38} width={160} height={46} rx={9} />
        <text className="ov4042-d ov4042-s ov4042-c1" x={108} y={104}>tally: 3 twice, 5 twice, 2 distinct</text>
        <text className="ov4042-t ov4042-s ov4042-c2" x={160} y={128}>accepted: k distinct, all counts even</text>
        <text className="ov4042-cap ov4042-s ov4042-c0" x={160} y={160}>Tally each query range</text>
        <text className="ov4042-cap ov4042-s ov4042-c1" x={160} y={160}>Check the distinct count is k</text>
        <text className="ov4042-cap ov4042-s ov4042-c2" x={160} y={160}>Check every count is even</text>
        <text className="ov4042-cap ov4042-s ov4042-c3 ov4042-e" x={160} y={176}>Goal: number of accepted queries</text>
      </svg>
      <figcaption>Tally the values in each queried range and accept it when it has exactly k distinct values, every one appearing an even number of times.</figcaption>
    </figure>
  )
}
