const CSS = `
.ov3898{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3898 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3898-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3898-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3898-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3898-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3898-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3898-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3898-s{opacity:0;animation:ov3898-w 16s infinite}
.ov3898-c0{animation-delay:0s}
.ov3898-c1{animation-delay:4s}
.ov3898-c2{animation-delay:8s}
.ov3898-c3{animation-delay:12s}
@keyframes ov3898-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3898 *{animation:none!important}.ov3898-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const m = [[0, 1, 1, 0], [1, 0, 0, 0], [1, 0, 0, 1], [0, 0, 1, 0]]
  return (
    <figure className="ov3898" aria-label="Adjacency matrix of a small graph where each row's ones count the vertex degree">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {m.map((row, r) => row.map((v, c) => (
          <g key={r + '-' + c}>
            <rect className="ov3898-b" x={70 + c * 34} y={18 + r * 30} width={28} height={24} rx={4} />
            <text className="ov3898-t" x={84 + c * 34} y={30 + r * 30}>{v}</text>
          </g>
        )))}
        {m.map((row, r) => (
          <text key={'d' + r} className="ov3898-t" x={220} y={30 + r * 30}>{row.reduce((a, b) => a + b, 0)}</text>
        ))}
        <rect className="ov3898-hi ov3898-s ov3898-c1" x={66} y={14} width={200} height={32} rx={6} />
        <rect className="ov3898-hi ov3898-s ov3898-c2" x={66} y={104} width={200} height={32} rx={6} />
        <text className="ov3898-cap ov3898-s ov3898-c0" x={160} y={160}>Row 0 has ones at columns 1 and 2</text>
        <text className="ov3898-cap ov3898-s ov3898-c1" x={160} y={160}>Degree of vertex 0 is 2 (row sum)</text>
        <text className="ov3898-cap ov3898-s ov3898-c2" x={160} y={160}>Row 2 has ones at columns 0 and 3: degree 2</text>
        <text className="ov3898-cap ov3898-s ov3898-c3 ov3898-e" x={160} y={160}>Goal: each row sum is one vertex degree</text>
      </svg>
      <figcaption>The degree of a vertex is the number of ones in its row of the adjacency matrix.</figcaption>
    </figure>
  )
}
