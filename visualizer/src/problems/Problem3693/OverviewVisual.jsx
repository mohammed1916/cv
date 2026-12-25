// Overview visual for Problem 3693: shortest-path DP over steps; a jump of length d costs the step cost plus d squared.
const GOAL = 'Find the cheapest route of jumps, where a jump of length d costs its step plus d squared'

const STEPS = [0, 2, 3, 5]

export default function OverviewVisual() {
  return (
    <div className="ov3693" role="img" aria-label={GOAL}>
      <style>{`
.ov3693{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3693 svg{width:100%;max-width:460px;height:auto;justify-self:center}
.ov3693 .node{fill:var(--surface);stroke:var(--border)}
.ov3693 .best{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3693 .arc{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:80;stroke-dashoffset:80;animation:ov3693-arc 8s ease-in-out infinite}
@keyframes ov3693-arc{0%,10%{stroke-dashoffset:80}40%,100%{stroke-dashoffset:0}}
.ov3693 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3693 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3693 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3693 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3693 *{animation:none!important}.ov3693 .arc{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 460 150" aria-hidden="true">
        <text className="lbl" x="230" y="14">Steps as nodes; arcs are jumps; best cost is stored on each node</text>
        {STEPS.map((s, i) => (
          <g key={s}>
            <circle className={i === 2 ? 'best' : 'node'} cx={40 + i * 130} cy="80" r="20" />
            <text className="txt" x={40 + i * 130} y="80">{i}</text>
          </g>
        ))}
        <path className="arc" d="M60,60 Q100,20 170,60" />
        <path className="arc" d="M170,60 Q230,20 300,60" style={{ animationDelay: '1s' }} />
        <text className="lbl" x="230" y="124">Jump cost = step cost + d squared; keep the lowest total per node</text>
        <text className="lbl" x="230" y="142">Answer is the cost reached at the final step</text>
      </svg>
      <div className="cap">Relax each jump from the cheapest earlier step; the last node holds the answer.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
