const CSS = `
.ov3944{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3944 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3944-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3944-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3944-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3944-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3944-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3944-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3944-s{opacity:0;animation:ov3944-w 16s infinite}
.ov3944-c0{animation-delay:0s}
.ov3944-c1{animation-delay:4s}
.ov3944-c2{animation-delay:8s}
.ov3944-c3{animation-delay:12s}
@keyframes ov3944-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3944 *{animation:none!important}.ov3944-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3944" aria-label="Costs for each residue on the even and odd positions, then the cheapest two different residues together">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <text className="ov3944-d" x={80} y={20}>even</text>
        <text className="ov3944-d" x={240} y={20}>odd</text>
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect className="ov3944-b" x={40} y={30 + r * 34} width={80} height={26} rx={6} />
            <text className="ov3944-t" x={80} y={43 + r * 34}>{'r' + r + ' cost ' + [1, 3, 2][r]}</text>
            <rect className="ov3944-b" x={200} y={30 + r * 34} width={80} height={26} rx={6} />
            <text className="ov3944-t" x={240} y={43 + r * 34}>{'r' + r + ' cost ' + [2, 0, 4][r]}</text>
          </g>
        ))}
        <path className="ov3944-hi ov3944-s ov3944-c2" d="M120 43 L 200 77" fill="none" strokeWidth={2.5} />
        <text className="ov3944-d ov3944-s ov3944-c2" x={160} y={118}>r0 even with r1 odd: 1 + 0 = 1</text>
        <text className="ov3944-cap ov3944-s ov3944-c0" x={160} y={160}>Price each residue for the even positions</text>
        <text className="ov3944-cap ov3944-s ov3944-c1" x={160} y={160}>Price each residue for the odd positions</text>
        <text className="ov3944-cap ov3944-s ov3944-c2" x={160} y={160}>Choose two different residues with lowest cost</text>
        <text className="ov3944-cap ov3944-s ov3944-c3 ov3944-e" x={160} y={160}>Goal: the cheapest valid pair</text>
      </svg>
      <figcaption>Price each residue for the even and odd positions, then choose two different residues that together cost the least.</figcaption>
    </figure>
  )
}
