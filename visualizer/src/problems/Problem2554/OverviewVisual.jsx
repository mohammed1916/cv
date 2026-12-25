const css = `
.ov2554 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2554 svg { width: 100%; max-width: 420px; height: auto; }
.ov2554 .box { fill: var(--surface2); stroke: var(--border); }
.ov2554 .hi { fill: var(--primary); opacity: 0.35; }
.ov2554 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2554 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2554 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2554-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2554-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2554 .move { animation: ov2554-a 4s ease-in-out infinite; }
.ov2554 .pulse { animation: ov2554-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2554 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2554" role="img" aria-label="Number line with banned values crossed out and a running sum">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3,4,5,6].map(v=><g key={v}><rect className={v===2||v===4?"box":"hi"} x={20+(v-1)*48} y="40" width="40" height="34" rx="6" /><text x={40+(v-1)*48} y="57">{v}</text>{(v===2||v===4)&&<line x1={20+(v-1)*48} y1="40" x2={60+(v-1)*48} y2="74" stroke="var(--text-dim)" />}</g>)}
        <text className="pulse dim" x="160" y="108">pick small values first, skip banned</text>
      </svg>
      <p className="cap">Choose as many integers as possible from 1 to n, skipping banned ones, within a sum</p>
    </div>
  )
}
