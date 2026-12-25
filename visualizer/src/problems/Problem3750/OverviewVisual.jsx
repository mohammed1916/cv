// Overview visual for Problem 3750: compare each binary digit with its mirror; every mismatched pair needs both bits flipped.
const GOAL = 'Compare each bit with its mirror; every mismatched pair costs flips'

const BITS = ['1', '0', '1', '1', '0', '0']

export default function OverviewVisual() {
  return (
    <div className="ov3750" role="img" aria-label={GOAL}>
      <style>{`
.ov3750{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3750 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3750 .cell{fill:var(--surface);stroke:var(--border)}
.ov3750 .bad{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3750-bad 7s steps(1,end) infinite}
@keyframes ov3750-bad{0%,50%{opacity:1}55%,100%{opacity:.4}}
.ov3750 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3750 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3750 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3750 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3750 *{animation:none!important}.ov3750 .bad{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Pairs: outer ends meet in the middle; mismatches need flips</text>
        {BITS.map((b, i) => {
          const mirror = BITS[BITS.length - 1 - i]
          const mismatch = b !== mirror
          return (
            <g key={i} className={mismatch ? 'bad' : undefined}>
              <rect className={mismatch ? 'bad' : 'cell'} x={30 + i * 66} y="40" width="50" height="34" rx="6" />
              <text className="txt" x={55 + i * 66} y="57">{b}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="102">The end pair (1, 0) mismatches; the matching pairs need nothing</text>
        <text className="lbl" x="220" y="126">Total cost counts the mismatched pairs</text>
      </svg>
      <div className="cap">Each mismatched outer pair is highlighted; every one of them costs two flips.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
