const CSS = `
.ov3884{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3884 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3884-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3884-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3884-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3884-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3884-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3884-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3884-s{opacity:0;animation:ov3884-w 16s infinite}
.ov3884-c0{animation-delay:0s}
.ov3884-c1{animation-delay:4s}
.ov3884-c2{animation-delay:8s}
.ov3884-c3{animation-delay:12s}
@keyframes ov3884-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3884 *{animation:none!important}.ov3884-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['a', 'b', 'c', 'b', 'a']
  return (
    <figure className="ov3884" aria-label="Two pointers compare mirror characters from both ends until the first equal pair">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 170" role="img" aria-hidden="true">
        {s.map((ch, i) => (
          <g key={i}>
            <rect className="ov3884-b" x={34 + i * 56} y={50} width={44} height={36} rx={7} />
            <text className="ov3884-t" x={56 + i * 56} y={68}>{ch}</text>
            <text className="ov3884-d" x={56 + i * 56} y={100}>{i}</text>
          </g>
        ))}
        <path className="ov3884-ln ov3884-s ov3884-c0" d="M56 40 Q160 10 300 40" />
        <rect className="ov3884-hi ov3884-s ov3884-c0" x={34} y={50} width={44} height={36} rx={7} />
        <rect className="ov3884-hi ov3884-s ov3884-c0" x={258} y={50} width={44} height={36} rx={7} />
        <path className="ov3884-ln ov3884-s ov3884-c1" d="M112 40 Q160 22 244 40" />
        <rect className="ov3884-hi ov3884-s ov3884-c1" x={90} y={50} width={44} height={36} rx={7} />
        <rect className="ov3884-hi ov3884-s ov3884-c1" x={202} y={50} width={44} height={36} rx={7} />
        <text className="ov3884-cap ov3884-s ov3884-c0" x={160} y={126}>a and a match at the outer ends</text>
        <text className="ov3884-cap ov3884-s ov3884-c1" x={160} y={126}>Next mirror pair: b and b match</text>
        <text className="ov3884-cap ov3884-s ov3884-c2" x={160} y={126}>Middle c has no partner: stop at the first equal pair</text>
        <text className="ov3884-cap ov3884-s ov3884-c3 ov3884-e" x={160} y={126}>Goal: the first index whose mirror matches</text>
        <text className="ov3884-d" x={160} y={154}>Compare s[i] with the character at the mirror position</text>
      </svg>
      <figcaption>Compare each index with its mirror position from the other end; the first equal pair is the answer.</figcaption>
    </figure>
  )
}
