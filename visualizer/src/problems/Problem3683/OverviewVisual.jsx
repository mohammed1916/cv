// Overview visual for Problem 3683: each task is a bar from its start to start plus duration; the answer is the earliest bar end.
const GOAL = 'Return the smallest end time, where each end is start plus duration'

const TASKS = [
  { name: 'T1', start: 0, dur: 5 },
  { name: 'T2', start: 2, dur: 2 },
  { name: 'T3', start: 4, dur: 6 },
]

export default function OverviewVisual() {
  return (
    <div className="ov3683" role="img" aria-label={GOAL}>
      <style>{`
.ov3683{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3683 svg{width:100%;max-width:460px;height:auto;justify-self:center}
.ov3683 .bar{fill:var(--surface);stroke:var(--border)}
.ov3683 .best{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3683 .txt{font:600 12px monospace;fill:var(--text);dominant-baseline:middle}
.ov3683 .lbl{font:12px sans-serif;fill:var(--text-dim)}
.ov3683 .mark{stroke:var(--primary);stroke-width:2;animation:ov3683-sweep 6s linear infinite}
@keyframes ov3683-sweep{0%{transform:translateX(0)}100%{transform:translateX(300px)}}
.ov3683 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3683 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3683 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 460 150" aria-hidden="true">
        {TASKS.map((t, i) => {
          const x = 60 + t.start * 30
          const w = t.dur * 30
          return (
            <g key={t.name}>
              <text className="lbl" x="10" y={34 + i * 32}>{t.name}</text>
              <rect className={i === 1 ? 'best' : 'bar'} x={x} y={24 + i * 32} width={w} height="20" rx="4" />
              <text className="txt" x={x + 6} y={34 + i * 32}>{t.start}+{t.dur}={t.start + t.dur}</text>
            </g>
          )
        })}
        <line className="mark" x1="60" y1="16" x2="60" y2="120" />
        <text className="lbl" x="230" y="140">Smallest end: T2 finishes at 4, so answer 4</text>
      </svg>
      <div className="cap">Each bar ends at start plus duration; a sweep line marks time and the earliest end wins.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
