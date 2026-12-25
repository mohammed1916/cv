// Overview visual for Problem 3756: read the nonzero digits of each window as one number, using prefix arrays and powers of ten.
const GOAL = 'Read the nonzero digits of each window as one number using prefix arrays'

const DIG = ['4', '0', '9', '2']

export default function OverviewVisual() {
  return (
    <div className="ov3756" role="img" aria-label={GOAL}>
      <style>{`
.ov3756{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3756 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3756 .cell{fill:var(--surface);stroke:var(--border)}
.ov3756 .win{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3756 .slide{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3756-slide 8s steps(3,end) infinite}
@keyframes ov3756-slide{0%{transform:translateX(0)}100%{transform:translateX(228px)}}
.ov3756 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3756 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3756 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3756 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3756 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">A window of digits reads as one number; zeros are not read</text>
        {DIG.map((d, i) => (
          <g key={i}>
            <rect className="cell" x={40 + i * 90} y="40" width="60" height="36" rx="6" />
            <text className="txt" x={70 + i * 90} y="58">{d}</text>
          </g>
        ))}
        <rect className="slide" x="34" y="34" width="172" height="48" rx="8" />
        <text className="lbl" x="220" y="108">Window 4 0 9 keeps its nonzero digits and reads as 49</text>
        <text className="lbl" x="220" y="130">Prefix arrays give each window's value in constant time</text>
      </svg>
      <div className="cap">Each window's value comes from its prefix value, shifted by powers of ten.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
