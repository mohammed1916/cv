export default function OverviewVisual() {
  const list = [1, 2, 2, 1];
  return (
    <div className="ov234" role="img" aria-label="Walk the list into an array, then compare the array with its reverse from both ends">
      <style>{`
.ov234 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov234 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov234 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov234 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov234 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov234 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov234 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov234-hl 6s infinite; }
.ov234 .k0 { animation-delay: 0s; } .ov234 .k1 { animation-delay: 2s; } .ov234 .k2 { animation-delay: 4s; }
.ov234 .mv { fill: var(--primary); animation: ov234-hl 6s infinite; opacity: 0.35; }
.ov234-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov234-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov234-cap 6s infinite; }
.ov234-cap.k1 { animation-delay: 2s; } .ov234-cap.k2 { animation-delay: 4s; }
.ov234-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov234-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov234-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov234 .hl, .ov234 .mv, .ov234-cap { animation: none; }
  .ov234 .hl, .ov234 .mv { opacity: 1; }
  .ov234-caps { display: flex; flex-direction: column; }
  .ov234-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {list.map((v, i) => <g key={i}><rect className="bx" x={16 + i * 56} y="10" width="40" height="34" rx="6" /><text className="tx" x={36 + i * 56} y="33">{v}</text>{i < 3 ? <line className="ln" x1={56 + i * 56} y1="27" x2={72 + i * 56} y2="27" /> : null}</g>)}
        <rect className="hl k0" x="10" y="4" width="240" height="46" rx="8" />
        <rect className="hl k1" x="10" y="64" width="240" height="40" rx="8" />
        <text className="tx" x="130" y="92">reverse: 1, 2, 2, 1</text>
        <rect className="hl k2" x="10" y="112" width="240" height="30" rx="8" />
        <text className="tx" x="130" y="132">every pair matches</text>
      </svg>
      <div className="ov234-caps">
        <span className="ov234-cap">Copy the linked list values into an array in order</span>
        <span className="ov234-cap k1">Reverse the array and compare it to the original</span>
        <span className="ov234-cap k2">All pairs match from both ends, so it is a palindrome</span>
      </div>
      <div className="ov234-goal">Goal: decide palindrome from a list; the array version uses O(n) extra space</div>
    </div>
  );
}
