export default function OverviewVisual() {
  const seq = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12];
  return (
    <div className="ov264" role="img" aria-label="Each ugly number is the smallest of the next multiples by 2, 3 and 5; three pointers advance so no value is generated twice">
      <style>{`
.ov264 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov264 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov264 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov264 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov264 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov264 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov264 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov264-hl 6s infinite; }
.ov264 .k0 { animation-delay: 0s; } .ov264 .k1 { animation-delay: 2s; } .ov264 .k2 { animation-delay: 4s; }
.ov264 .mv { fill: var(--primary); animation: ov264-hl 6s infinite; opacity: 0.35; }
.ov264-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov264-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov264-cap 6s infinite; }
.ov264-cap.k1 { animation-delay: 2s; } .ov264-cap.k2 { animation-delay: 4s; }
.ov264-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov264-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov264-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov264 .hl, .ov264 .mv, .ov264-cap { animation: none; }
  .ov264 .hl, .ov264 .mv { opacity: 1; }
  .ov264-caps { display: flex; flex-direction: column; }
  .ov264-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {seq.map((v, i) => <g key={i}><rect className={"bx" + (i === 9 ? " hl k2" : "")} x={8 + i * 36} y="14" width="30" height="30" rx="6" /><text className="tx" x={23 + i * 36} y="35">{v}</text></g>)}
        <rect className="hl k0" x="8" y="6" width="150" height="46" rx="8" />
        <text className="dm" x="20" y="88">pointers for x2, x3, x5 move past used terms</text>
        <text className="dm" x="190" y="110">n = 10 gives the 10th term 12</text>
      </svg>
      <div className="ov264-caps">
        <span className="ov264-cap">The first terms come from 1 times 2, 3 and 5, building up in order</span>
        <span className="ov264-cap k1">Each pointer advances when its product is used, so no duplicate appears</span>
        <span className="ov264-cap k2">The 10th ugly number in the list is 12</span>
      </div>
      <div className="ov264-goal">Goal: the n-th ugly number in O(n) by merging three multiples</div>
    </div>
  );
}
