const CSS = `
.ov3937{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3937 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3937-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3937-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3937-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3937-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3937-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3937-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3937-s{opacity:0;animation:ov3937-w 16s infinite}
.ov3937-c0{animation-delay:0s}
.ov3937-c1{animation-delay:4s}
.ov3937-c2{animation-delay:8s}
.ov3937-c3{animation-delay:12s}
@keyframes ov3937-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3937 *{animation:none!important}.ov3937-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3937" aria-label="Costs per remainder class for even and odd positions, then the cheapest pair of different remainders">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <text className="ov3937-d" x={80} y={20}>even positions</text>
        <text className="ov3937-d" x={240} y={20}>odd positions</text>
        {[0, 1, 2].map((r) => (
          <g key={'e' + r}>
            <rect className="ov3937-b" x={40} y={30 + r * 34} width={80} height={26} rx={6} />
            <text className="ov3937-t" x={80} y={43 + r * 34}>{'r' + r + ' cost ' + [2, 0, 3][r]}</text>
          </g>
        ))}
        {[0, 1, 2].map((r) => (
          <g key={'o' + r}>
            <rect className="ov3937-b" x={200} y={30 + r * 34} width={80} height={26} rx={6} />
            <text className="ov3937-t" x={240} y={43 + r * 34}>{'r' + r + ' cost ' + [1, 4, 0][r]}</text>
          </g>
        ))}
        <rect className="ov3937-hi ov3937-s ov3937-c2" x={40} y={30} width={80} height={26} rx={6} />
        <rect className="ov3937-hi ov3937-s ov3937-c2" x={200} y={100} width={80} height={26} rx={6} />
        <text className="ov3937-cap ov3937-s ov3937-c0" x={160} y={160}>Price each residue class for even positions</text>
        <text className="ov3937-cap ov3937-s ov3937-c1" x={160} y={160}>Price each residue class for odd positions</text>
        <text className="ov3937-cap ov3937-s ov3937-c2" x={160} y={160}>Pick two different residues with least total</text>
        <text className="ov3937-cap ov3937-s ov3937-c3 ov3937-e" x={160} y={160}>Goal: minimum cost using distinct residues</text>
      </svg>
      <figcaption>Price every residue class separately for the even and odd positions, then combine the cheapest pair of distinct residues.</figcaption>
    </figure>
  )
}
