// Overview visual for Problem 3682: record each value's first index in one array, then match the other array and keep the smallest index sum.
const GOAL = 'Find the common value whose two indices add up to the smallest sum'

export default function OverviewVisual() {
  const a = [7, 4, 9]
  const b = [9, 2, 4]
  return (
    <div className="ov3682" role="img" aria-label={GOAL}>
      <style>{`
.ov3682{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3682 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3682 .cell{fill:var(--surface);stroke:var(--border)}
.ov3682 .hit{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3682 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3682 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3682 .link{stroke:var(--primary);stroke-width:2;stroke-dasharray:60;stroke-dashoffset:60;animation:ov3682-link 6s ease-in-out infinite}
@keyframes ov3682-link{0%,10%{stroke-dashoffset:60}40%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:60}}
.ov3682 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3682 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3682 *{animation:none!important}.ov3682 .link{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">First array (top) and second array (bottom)</text>
        {a.map((v, i) => <g key={'a' + i}><rect className="cell" x={80 + i * 60} y="24" width="46" height="30" rx="5" /><text className="txt" x={103 + i * 60} y="39">{v}</text></g>)}
        {b.map((v, i) => <g key={'b' + i}><rect className={v === 4 ? 'hit' : 'cell'} x={80 + i * 60} y="100" width="46" height="30" rx="5" /><text className="txt" x={103 + i * 60} y="115">{v}</text></g>)}
        <line className="link" x1="163" y1="54" x2="223" y2="100" />
        <text className="lbl" x="220" y="152">4 at index 1 and index 2 gives sum 3</text>
      </svg>
      <div className="cap">Map each value to its first index, then scan the other array for matches and keep the smallest sum.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
