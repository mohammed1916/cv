// Overview visual for Problem 3805: two words are similar when one is a cyclic alphabet shift of the other; describe each word by its shift pattern.
const GOAL = 'Two words are similar when one is a cyclic alphabet shift of the other'

const WORD = ['b', 'c', 'd']

export default function OverviewVisual() {
  return (
    <div className="ov3805" role="img" aria-label={GOAL}>
      <style>{`
.ov3805{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3805 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3805 .cell{fill:var(--surface);stroke:var(--border)}
.ov3805 .shift{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3805-shift 8s steps(1,end) infinite}
@keyframes ov3805-shift{0%,35%{opacity:.4}40%,100%{opacity:1}}
.ov3805 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3805 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3805 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3805 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3805 *{animation:none!important}.ov3805 .shift{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Shifting each letter by one places gives the next word in the ring</text>
        {WORD.map((c, i) => (
          <g key={i}>
            <rect className="cell" x={50 + i * 66} y="36" width="50" height="34" rx="6" />
            <text className="txt" x={75 + i * 66} y="53">{c}</text>
          </g>
        ))}
        {['c', 'd', 'e'].map((c, i) => (
          <g key={'s' + i}>
            <rect className="shift" x={50 + i * 66} y="84" width="50" height="34" rx="6" />
            <text className="txt" x={75 + i * 66} y="101">{c}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="136">Each letter moves by the same amount; the gap pattern is what matches</text>
      </svg>
      <div className="cap">Compare the gaps between consecutive letters; a cyclic shift keeps every gap the same.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
