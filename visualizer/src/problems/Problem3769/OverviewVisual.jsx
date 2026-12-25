// Overview visual for Problem 3769: sort numbers by the value their binary digits reverse to, breaking ties by original position.
const GOAL = 'Sort numbers by the value of their reversed binary digits, ties by original order'

const VALS = [4, 1, 6]

const rev = n => parseInt(n.toString(2).split('').reverse().join(''), 2)

export default function OverviewVisual() {
  const sorted = [...VALS].sort((a, b) => rev(a) - rev(b) || VALS.indexOf(a) - VALS.indexOf(b))
  return (
    <div className="ov3769" role="img" aria-label={GOAL}>
      <style>{`
.ov3769{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3769 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3769 .cell{fill:var(--surface);stroke:var(--border)}
.ov3769 .new{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3769 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3769 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3769 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3769 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3769 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Key = value of reversed bits: 4 (100) to 1, 1 (001) to 4, 6 (110) to 3</text>
        {sorted.map((v, i) => (
          <g key={v}>
            <rect className={i === 0 ? 'new' : 'cell'} x={40 + i * 130} y="36" width="100" height="36" rx="6" />
            <text className="txt" x={90 + i * 130} y="54">{v}</text>
            <text className="lbl" x={90 + i * 130} y="88">key {rev(v)}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="116">Sorted by key: 4 (key 1), 6 (key 3), 1 (key 4)</text>
        <text className="lbl" x="220" y="136">Equal keys keep their original positions</text>
      </svg>
      <div className="cap">Compute each reversed-bit key once, then sort by key with original index as the tie-break.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
