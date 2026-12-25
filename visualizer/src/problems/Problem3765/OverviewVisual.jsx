// Overview visual for Problem 3765: a number qualifies when every digit prefix and every digit suffix reads as a prime.
const GOAL = 'Check that every digit prefix and every digit suffix is prime'

const NUM = ['2', '3', '7']

export default function OverviewVisual() {
  return (
    <div className="ov3765" role="img" aria-label={GOAL}>
      <style>{`
.ov3765{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3765 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3765 .cell{fill:var(--surface);stroke:var(--border)}
.ov3765 .pre{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3765-pre 8s steps(1,end) infinite;opacity:.25}
.ov3765 .suf{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3765-suf 8s steps(1,end) infinite;opacity:.25}
@keyframes ov3765-pre{0%,45%{opacity:1}50%,100%{opacity:.25}}
@keyframes ov3765-suf{0%,50%{opacity:.25}55%,100%{opacity:1}}
.ov3765 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3765 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3765 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3765 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3765 *{animation:none!important}.ov3765 .pre,.ov3765 .suf{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Number 237: prefixes 2, 23, 237 and suffixes 7, 37, 237 (237 = 3 x 79 fails)</text>
        {NUM.map((d, i) => (
          <g key={i}>
            <rect className="cell" x={110 + i * 70} y="36" width="56" height="36" rx="6" />
            <text className="txt" x={138 + i * 70} y="54">{d}</text>
          </g>
        ))}
        <rect className="pre" x="100" y="28" width="150" height="52" rx="8" />
        <rect className="suf" x="170" y="28" width="150" height="52" rx="8" />
        <text className="lbl" x="220" y="108">Left-to-right prefixes all need to be prime, and so do right-to-left suffixes</text>
        <text className="lbl" x="220" y="130">A single composite prefix or suffix disqualifies the number</text>
      </svg>
      <div className="cap">Check each prefix and each suffix against a primality test; one failure rules the number out.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
