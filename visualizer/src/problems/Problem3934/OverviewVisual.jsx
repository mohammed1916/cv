const CSS = `
.ov3934{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3934 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3934-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3934-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3934-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3934-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3934-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3934-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3934-s{opacity:0;animation:ov3934-w 16s infinite}
.ov3934-c0{animation-delay:0s}
.ov3934-c1{animation-delay:4s}
.ov3934-c2{animation-delay:8s}
.ov3934-c3{animation-delay:12s}
@keyframes ov3934-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3934 *{animation:none!important}.ov3934-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['a', 'b', 'a', 'c', 'b']
  return (
    <figure className="ov3934" aria-label="For each start, the longest shared prefix with another start sets the shortest unique window">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((ch, i) => (
          <g key={i}>
            <rect className="ov3934-b" x={34 + i * 56} y={40} width={44} height={34} rx={6} />
            <text className="ov3934-t" x={56 + i * 56} y={57}>{ch}</text>
          </g>
        ))}
        <rect className="ov3934-hi ov3934-s ov3934-c1" x={30} y={36} width={104} height={42} rx={8} />
        <text className="ov3934-d ov3934-s ov3934-c1" x={82} y={96}>start 0 and start 2 agree on one letter</text>
        <rect className="ov3934-hi ov3934-s ov3934-c2" x={142} y={36} width={104} height={42} rx={8} />
        <text className="ov3934-d ov3934-s ov3934-c2" x={194} y={96}>start 1 and start 4 agree on one letter</text>
        <text className="ov3934-cap ov3934-s ov3934-c0" x={160} y={150}>Each start looks for its longest shared prefix</text>
        <text className="ov3934-cap ov3934-s ov3934-c1" x={160} y={150}>The unique window is one past that agreement</text>
        <text className="ov3934-cap ov3934-s ov3934-c2" x={160} y={150}>Compare starts pairwise and keep the best</text>
        <text className="ov3934-cap ov3934-s ov3934-c3 ov3934-e" x={160} y={150}>Goal: the shortest unique subarray</text>
      </svg>
      <figcaption>For each start, the shortest unique window is one past its longest agreement with another start. The best start gives the answer.</figcaption>
    </figure>
  )
}
