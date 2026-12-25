// Overview visual for Problem 3681: an XOR basis keeps one vector per leading bit; the span's maximum is built greedily from the top bit.
const GOAL = 'Build the XOR basis, then take the largest XOR reachable from it'

export default function OverviewVisual() {
  const basis = [['1', '1 0 1'], ['0', '0 1 1']]
  return (
    <div className="ov3681" role="img" aria-label={GOAL}>
      <style>{`
.ov3681{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3681 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3681 .cell{fill:var(--surface);stroke:var(--border)}
.ov3681 .on{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3681 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3681 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3681 .take{animation:ov3681-take 7s steps(1,end) infinite;opacity:0}
@keyframes ov3681-take{0%{opacity:0}15%,60%{opacity:1}75%,100%{opacity:0}}
.ov3681 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3681 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3681 *{animation:none!important}.ov3681 .take{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Basis vectors, one per leading bit (bit 2 then bit 1)</text>
        {basis.map(([lead, bits], r) => (
          <g key={r}>
            <rect className="on" x="40" y={28 + r * 34} width="60" height="26" rx="5" />
            <text className="txt" x="70" y={41 + r * 34}>lead {lead}</text>
            <text className="txt" x="200" y={41 + r * 34}>{bits}</text>
          </g>
        ))}
        <g className="take">
          <rect className="on" x="260" y="28" width="150" height="60" rx="8" />
          <text className="txt" x="335" y="50">Greedy max</text>
          <text className="txt" x="335" y="72">XOR the basis that raises the top bit</text>
        </g>
        <text className="lbl" x="220" y="120">Each basis vector cannot be cancelled by the others, so the span is fully covered</text>
        <text className="lbl" x="220" y="140">Answer: the largest value in that span</text>
      </svg>
      <div className="cap">Insert each value into the basis; then XOR greedily to maximise the result.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
