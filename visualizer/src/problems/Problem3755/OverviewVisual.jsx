// Overview visual for Problem 3755: a prefix XOR and the even-minus-odd balance form one key; the first position where each key appears gives the match.
const GOAL = 'Use prefix XOR and the even-minus-odd balance as one key; keep the first position for each key'

const KEYS = [['k0', 0], ['k1', 1], ['k0', 2]]

export default function OverviewVisual() {
  return (
    <div className="ov3755" role="img" aria-label={GOAL}>
      <style>{`
.ov3755{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3755 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3755 .cell{fill:var(--surface);stroke:var(--border)}
.ov3755 .first{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3755 .again{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3755-again 7s steps(1,end) infinite}
@keyframes ov3755-again{0%,50%{opacity:0}55%,100%{opacity:1}}
.ov3755 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3755 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3755 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3755 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3755 *{animation:none!important}.ov3755 .again{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each prefix produces a key; a repeated key closes a matching block</text>
        {KEYS.map(([k, p], i) => (
          <g key={i}>
            <rect className={i === 0 ? 'first' : 'cell'} x={50 + i * 110} y="36" width="80" height="36" rx="6" />
            <text className="txt" x={90 + i * 110} y="54">{k} @ {p}</text>
          </g>
        ))}
        <rect className="again" x="40" y="28" width="280" height="52" rx="8" />
        <text className="lbl" x="220" y="108">Key k0 repeats at prefix 2: the block between them balances</text>
        <text className="lbl" x="220" y="130">Keep the first index of each key to measure the longest block</text>
      </svg>
      <div className="cap">Store each key's first position; a later match gives a balanced block of that length.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
