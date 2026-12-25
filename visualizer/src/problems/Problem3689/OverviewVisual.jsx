// Overview visual for Problem 3689: no subarray is wider than the whole array, so repeating the full array k times gives the best total.
const GOAL = 'Choose the whole array k times, since no subarray range beats it'

const VALS = [2, 9, 4]

export default function OverviewVisual() {
  return (
    <div className="ov3689" role="img" aria-label={GOAL}>
      <style>{`
.ov3689{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3689 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3689 .cell{fill:var(--surface);stroke:var(--border)}
.ov3689 .span{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:5 3;animation:ov3689-span 6s steps(1,end) infinite}
.ov3689 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3689 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
@keyframes ov3689-span{0%{transform:translateX(0)}50%{transform:translateX(0)}100%{transform:translateX(0)}}
.ov3689 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3689 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3689 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Widest span is max minus min over the whole array</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={80 + i * 80} y="30" width="54" height="34" rx="6" />
            <text className="txt" x={107 + i * 80} y="47">{v}</text>
          </g>
        ))}
        <rect className="span" x="70" y="22" width="280" height="50" rx="8" />
        <text className="lbl" x="220" y="100">Range 9 minus 2 = 7; any smaller piece has a range no larger</text>
        <text className="lbl" x="220" y="130">Repeat the full array k times: total is k times that range</text>
      </svg>
      <div className="cap">The full array has the widest range, so every repeat contributes the maximum.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
