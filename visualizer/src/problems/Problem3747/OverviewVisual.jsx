// Overview visual for Problem 3747: every zero-free number maps to itself, so the answer is a count of zero-free numbers up to n.
const GOAL = 'Count the numbers up to n that contain no zero digit'

const NUMS = [1, 9, 10, 11, 12]

export default function OverviewVisual() {
  return (
    <div className="ov3747" role="img" aria-label={GOAL}>
      <style>{`
.ov3747{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3747 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3747 .cell{fill:var(--surface);stroke:var(--border)}
.ov3747 .ok{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3747 .no{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2;opacity:.5}
.ov3747 .tick{animation:ov3747-tick 8s steps(1,end) infinite;opacity:.25}
@keyframes ov3747-tick{0%,100%{opacity:.25}50%{opacity:1}}
.ov3747 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3747 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3747 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3747 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3747 *{animation:none!important}.ov3747 .tick{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Numbers 1 to 12: those with a zero digit are skipped</text>
        {NUMS.map((v, i) => {
          const ok = !String(v).includes('0')
          return (
            <g key={v} className={ok ? 'tick' : undefined}>
              <rect className={ok ? 'ok' : 'no'} x={30 + i * 80} y="36" width="62" height="34" rx="6" />
              <text className="txt" x={61 + i * 80} y="53">{v}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="104">Counted: 1, 9, 11, 12; skipped: 10</text>
        <text className="lbl" x="220" y="128">Counting replaces listing: digits give the total in a formula</text>
      </svg>
      <div className="cap">A number is counted only when every digit is 1 to 9; zero digits are skipped.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
