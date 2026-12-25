// Overview visual for Problem 3767: start every task on technique 2, then switch the tasks with the largest gains to technique 1, keeping enough of each.
const GOAL = 'Start every task on technique 2, then move the biggest-gain tasks to technique 1'

const TASKS = [{ g: 8 }, { g: 5 }, { g: 2 }, { g: 1 }]

export default function OverviewVisual() {
  return (
    <div className="ov3767" role="img" aria-label={GOAL}>
      <style>{`
.ov3767{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3767 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3767 .cell{fill:var(--surface);stroke:var(--border)}
.ov3767 .t1{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3767-t1 8s steps(1,end) infinite;opacity:.3}
@keyframes ov3767-t1{0%,30%{opacity:.3}35%,100%{opacity:1}}
.ov3767 .txt{font:600 12px monospace;fill:var(--text);dominant-baseline:middle}
.ov3767 .lbl{font:12px sans-serif;fill:var(--text-dim)}
.ov3767 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3767 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3767 *{animation:none!important}.ov3767 .t1{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="10" y="14">Each task: gain from switching to technique 1, largest first</text>
        {TASKS.map((t, i) => (
          <g key={i}>
            <text className="lbl" x="10" y={42 + i * 26}>task {i + 1}</text>
            <rect className={i < 2 ? 't1' : 'cell'} x="90" y={30 + i * 26} width={t.g * 26} height="18" rx="4" />
            <text className="txt" x={98 + t.g * 26} y={40 + i * 26}>+{t.g}</text>
          </g>
        ))}
        <text className="lbl" x="10" y="140">Top two gains switch to technique 1; the rest stay on technique 2</text>
      </svg>
      <div className="cap">Start all tasks on technique 2, then move the largest gains until the limit is met.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
