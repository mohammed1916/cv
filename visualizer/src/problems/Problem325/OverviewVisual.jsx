export default function OverviewVisual() {
  const nums = [1, -1, 5, -2, 3];
  const pre = [0, 1, 0, 5, 3, 6];
  return (
    <div className="ov325" role="img" aria-label="Keep the first position of every prefix sum; a span sums to k when the current prefix minus k appeared earlier, and the earliest such start gives the longest span">
      <style>{`
.ov325 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov325 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov325 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov325 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov325 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov325 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov325 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov325-hl 6s infinite; }
.ov325 .k0 { animation-delay: 0s; } .ov325 .k1 { animation-delay: 2s; } .ov325 .k2 { animation-delay: 4s; }
.ov325 .mv { fill: var(--primary); animation: ov325-hl 6s infinite; opacity: 0.35; }
.ov325-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov325-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov325-cap 6s infinite; }
.ov325-cap.k1 { animation-delay: 2s; } .ov325-cap.k2 { animation-delay: 4s; }
.ov325-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov325-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov325-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov325 .hl, .ov325 .mv, .ov325-cap { animation: none; }
  .ov325 .hl, .ov325 .mv { opacity: 1; }
  .ov325-caps { display: flex; flex-direction: column; }
  .ov325-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {nums.map((v, i) => <g key={i}><rect className={"bx" + (i < 4 ? " hl k2" : "")} x={10 + i * 70} y="10" width="54" height="34" rx="6" /><text className="tx" x={37 + i * 70} y="33">{v}</text></g>)}
        {pre.map((v, i) => <g key={"p" + i}><rect className={"bx" + (i === 0 || i === 4 ? " hl k0" : "")} x={10 + i * 58} y="70" width="46" height="30" rx="6" /><text className="tx" x={33 + i * 58} y="91">{v}</text></g>)}
        <text className="dm" x="190" y="130">prefix 3 minus k = 3 - 3 = 0 was seen at index 0: span length 4</text>
      </svg>
      <div className="ov325-caps">
        <span className="ov325-cap">Prefix sums record each total seen and where it first appeared</span>
        <span className="ov325-cap k1">At prefix 3 (index 4), look up 3 - 3 = 0: seen at index 0</span>
        <span className="ov325-cap k2">The span from index 1 to 4 sums to 3 with length 4: the longest so far</span>
      </div>
      <div className="ov325-goal">Goal: longest subarray summing to k in O(n) with a hash map</div>
    </div>
  );
}
