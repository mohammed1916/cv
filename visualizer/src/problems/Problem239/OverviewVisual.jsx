export default function OverviewVisual() {
  const nums = [4, 2, 5, 1];
  return (
    <div className="ov239" role="img" aria-label="A deque keeps indices with decreasing values; the front is the window maximum and smaller values behind a bigger new one are dropped">
      <style>{`
.ov239 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov239 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov239 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov239 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov239 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov239 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov239 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov239-hl 6s infinite; }
.ov239 .k0 { animation-delay: 0s; } .ov239 .k1 { animation-delay: 2s; } .ov239 .k2 { animation-delay: 4s; }
.ov239 .mv { fill: var(--primary); animation: ov239-hl 6s infinite; opacity: 0.35; }
.ov239-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov239-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov239-cap 6s infinite; }
.ov239-cap.k1 { animation-delay: 2s; } .ov239-cap.k2 { animation-delay: 4s; }
.ov239-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov239-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov239-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov239 .hl, .ov239 .mv, .ov239-cap { animation: none; }
  .ov239 .hl, .ov239 .mv { opacity: 1; }
  .ov239-caps { display: flex; flex-direction: column; }
  .ov239-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={10 + i * 60} y="6" width="46" height="34" rx="6" /><text className="tx" x={33 + i * 60} y="29">{v}</text></g>)}
        <rect className="hl k0" x="4" y="0" width="110" height="46" rx="10" />
        <rect className="hl k1" x="64" y="0" width="110" height="46" rx="10" />
        <rect className="hl k2" x="124" y="0" width="110" height="46" rx="10" />
        <text className="tx" x="60" y="88">deque [4]  max 4</text>
        <text className="tx" x="190" y="112">deque [5]  max 5</text>
        <text className="tx" x="280" y="136">deque [5]  max 5</text>
      </svg>
      <div className="ov239-caps">
        <span className="ov239-cap">Window [4, 2]: the deque keeps 4 at the front, max 4</span>
        <span className="ov239-cap k1">Add 5: it removes 2 and 4 from the back, window [2, 5] has max 5</span>
        <span className="ov239-cap k2">Window [5, 1]: 5 is still at the front, max 5</span>
      </div>
      <div className="ov239-goal">Goal: the maximum of every window of size k in linear time</div>
    </div>
  );
}
