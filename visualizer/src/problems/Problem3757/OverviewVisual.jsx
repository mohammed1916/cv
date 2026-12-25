// Overview visual for Problem 3757: count removals that lower the OR of the array, using inclusion-exclusion over the submasks of the total.
const GOAL = 'Count removals that lower the bitwise OR, using inclusion-exclusion over submasks'

const BITS = [['a', 0b011], ['b', 0b110], ['c', 0b100]]

export default function OverviewVisual() {
  return (
    <div className="ov3757" role="img" aria-label={GOAL}>
      <style>{`
.ov3757{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3757 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3757 .cell{fill:var(--surface);stroke:var(--border)}
.ov3757 .only{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3757-only 8s steps(1,end) infinite}
@keyframes ov3757-only{0%,50%{opacity:.4}55%,100%{opacity:1}}
.ov3757 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3757 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3757 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3757 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3757 *{animation:none!important}.ov3757 .only{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each element's bits; a removal lowers the OR only if it owns a bit no other keeps</text>
        {BITS.map(([name, m], i) => (
          <g key={name}>
            <rect className={name === 'a' ? 'only' : 'cell'} x={50 + i * 120} y="36" width="90" height="36" rx="6" />
            <text className="txt" x={95 + i * 120} y="54">{name}: {m.toString(2).padStart(3, '0')}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="102">Bit 0 is held only by a; removing a drops that bit from the OR</text>
        <text className="lbl" x="220" y="126">Inclusion-exclusion over submasks counts the removal sets</text>
      </svg>
      <div className="cap">A removal lowers the OR only when it carries bits that nothing else keeps.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
