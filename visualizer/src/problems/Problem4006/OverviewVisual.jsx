const CSS = `
.ov4006{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4006 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4006-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4006-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4006-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4006-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4006-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4006-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4006-s{opacity:0;animation:ov4006-w 16s infinite}
.ov4006-c0{animation-delay:0s}
.ov4006-c1{animation-delay:4s}
.ov4006-c2{animation-delay:8s}
.ov4006-c3{animation-delay:12s}
@keyframes ov4006-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4006 *{animation:none!important}.ov4006-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['1', '0', '1', '0']
  return (
    <figure className="ov4006" aria-label="Prefixes of a binary string tracked by their ones and zeros counts, with a valid prefix when those counts differ by at most one">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((x, i) => (
          <g key={i}>
            <rect className="ov4006-b" x={34 + i * 60} y={40} width={44} height={36} rx={6} />
            <text className="ov4006-t" x={56 + i * 60} y={58}>{x}</text>
          </g>
        ))}
        <rect className="ov4006-hi ov4006-s ov4006-c1" x={30} y={36} width={112} height={44} rx={8} />
        <text className="ov4006-d ov4006-s ov4006-c1" x={86} y={100}>prefix 1 0 1: ones 2, zeros 1, differ by 1: valid</text>
        <rect className="ov4006-hi ov4006-s ov4006-c2" x={30} y={36} width={172} height={44} rx={8} />
        <text className="ov4006-d ov4006-s ov4006-c2" x={160} y={122}>prefix 1 0 1 0: ones 2, zeros 2: valid</text>
        <text className="ov4006-cap ov4006-s ov4006-c0" x={160} y={160}>Track ones and zeros of each prefix</text>
        <text className="ov4006-cap ov4006-s ov4006-c1" x={160} y={160}>Compare the two counts</text>
        <text className="ov4006-cap ov4006-s ov4006-c2" x={160} y={160}>Prefix is valid when they differ by at most one</text>
        <text className="ov4006-cap ov4006-s ov4006-c3 ov4006-e" x={160} y={178}>Goal: count the valid prefixes</text>
      </svg>
      <figcaption>Track the ones and zeros of each prefix; a prefix can be rearranged into alternating bits exactly when those counts differ by at most one.</figcaption>
    </figure>
  )
}
