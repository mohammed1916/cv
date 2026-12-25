const CSS = `
.ov3907{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3907 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3907-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3907-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3907-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3907-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3907-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3907-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3907-s{opacity:0;animation:ov3907-w 16s infinite}
.ov3907-c0{animation-delay:0s}
.ov3907-c1{animation-delay:4s}
.ov3907-c2{animation-delay:8s}
.ov3907-c3{animation-delay:12s}
@keyframes ov3907-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3907 *{animation:none!important}.ov3907-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3907" aria-label="Scanning from the right, each value counts smaller values of the other parity already seen">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 190" role="img" aria-hidden="true">
        {[4, 7, 2, 5].map((v, i) => (
          <g key={i}>
            <rect className="ov3907-b" x={40 + i * 66} y={10} width={44} height={32} rx={6} />
            <text className="ov3907-t" x={62 + i * 66} y={26}>{v}</text>
          </g>
        ))}
        <rect className="ov3907-hi ov3907-s ov3907-c0" x={238} y={6} width={52} height={40} rx={8} />
        <rect className="ov3907-b" x={40} y={70} width={120} height={36} rx={6} />
        <text className="ov3907-d" x={100} y={84}>even shelf, sorted</text>
        <text className="ov3907-t" x={100} y={100}>2 4</text>
        <rect className="ov3907-b" x={176} y={70} width={120} height={36} rx={6} />
        <text className="ov3907-d" x={236} y={84}>odd shelf, sorted</text>
        <text className="ov3907-t" x={236} y={100}>5 7</text>
        <rect className="ov3907-hi ov3907-s ov3907-c1" x={176} y={70} width={120} height={36} rx={6} />
        <text className="ov3907-cap ov3907-s ov3907-c0" x={160} y={134}>Value 5 at index 3 looks at the even shelf</text>
        <text className="ov3907-cap ov3907-s ov3907-c1" x={160} y={134}>Count opposite-parity values smaller than it</text>
        <text className="ov3907-cap ov3907-s ov3907-c2" x={160} y={134}>Then file the value on its own parity shelf</text>
        <text className="ov3907-cap ov3907-s ov3907-c3 ov3907-e" x={160} y={134}>Goal: the count for each index in index order</text>
        <text className="ov3907-d" x={160} y={164}>Shelves are kept sorted so the count is a quick lookup</text>
      </svg>
      <figcaption>For each index, count later values of the other parity that are strictly smaller, scanning from the right with two sorted shelves.</figcaption>
    </figure>
  )
}
