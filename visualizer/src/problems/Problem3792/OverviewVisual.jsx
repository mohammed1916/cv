// Overview visual for Problem 3792: build blocks of growing length from consecutive integers, multiply each block, and add the products modulo a prime.
const GOAL = 'Build growing blocks of consecutive integers, multiply each, and add the products mod a prime'

const BLOCKS = [[1], [2, 3], [4, 5, 6]]

export default function OverviewVisual() {
  return (
    <div className="ov3792" role="img" aria-label={GOAL}>
      <style>{`
.ov3792{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3792 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3792 .cell{fill:var(--surface);stroke:var(--border)}
.ov3792 .blk{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);animation:ov3792-blk 9s steps(1,end) infinite;opacity:.3}
.ov3792 .b1{animation-delay:0s}.ov3792 .b2{animation-delay:3s}.ov3792 .b3{animation-delay:6s}
@keyframes ov3792-blk{0%{opacity:.3}5%,28%{opacity:1}33%,100%{opacity:.3}}
.ov3792 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3792 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3792 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3792 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3792 *{animation:none!important}.ov3792 .blk{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Block 1 has 1 number, block 2 has 2, block 3 has 3; each block is multiplied</text>
        {BLOCKS.map((b, r) => (
          <g key={r} className={`blk b${r + 1}`}>
            {b.map((v, i) => (
              <g key={v}>
                <rect className="cell" x={40 + i * 60 + r * 0} y={36 + r * 32} width="50" height="26" rx="5" />
                <text className="txt" x={65 + i * 60} y={49 + r * 32}>{v}</text>
              </g>
            ))}
          </g>
        ))}
        <text className="lbl" x="220" y="132">Products 1, 6, 120 add up; reduce modulo the prime after each step</text>
      </svg>
      <div className="cap">Each block's product is added to the running total, reduced modulo the prime each time.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
