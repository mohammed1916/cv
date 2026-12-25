export default function OverviewVisual() {
  const arr = [0, 1, 0, 3, 12];
  const done = [1, 3, 12, 0, 0];
  return (
    <div className="ov283" role="img" aria-label="A write index k marks the next free slot; each non-zero value is moved forward to k, so the zeroes drift to the end">
      <style>{`
.ov283 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov283 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov283 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov283 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov283 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov283 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov283 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov283-hl 6s infinite; }
.ov283 .k0 { animation-delay: 0s; } .ov283 .k1 { animation-delay: 2s; } .ov283 .k2 { animation-delay: 4s; }
.ov283 .mv { fill: var(--primary); animation: ov283-hl 6s infinite; opacity: 0.35; }
.ov283-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov283-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov283-cap 6s infinite; }
.ov283-cap.k1 { animation-delay: 2s; } .ov283-cap.k2 { animation-delay: 4s; }
.ov283-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov283-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov283-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov283 .hl, .ov283 .mv, .ov283-cap { animation: none; }
  .ov283 .hl, .ov283 .mv { opacity: 1; }
  .ov283-caps { display: flex; flex-direction: column; }
  .ov283-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {arr.map((v, i) => <g key={"a" + i}><rect className={"bx" + (i === 0 || i === 2 ? " hl k0" : "")} x={10 + i * 66} y="16" width="50" height="34" rx="6" /><text className="tx" x={35 + i * 66} y="39">{v}</text></g>)}
        {done.map((v, i) => <g key={"d" + i}><rect className="bx hl k2" x={10 + i * 66} y="96" width="50" height="34" rx="6" /><text className="tx" x={35 + i * 66} y="119">{v}</text></g>)}
        <text className="dm" x="190" y="72">k = 0: 1 at index 1 moves to slot 0, k = 1</text>
      </svg>
      <div className="ov283-caps">
        <span className="ov283-cap">Index 0 is zero: skip. Index 1 holds 1 and moves to slot 0; the write index k becomes 1</span>
        <span className="ov283-cap k1">Index 3 and 12 move forward to slots 1 and 2; zeroes are left behind</span>
        <span className="ov283-cap k2">Fill the rest with zeros: [1, 3, 12, 0, 0]</span>
      </div>
      <div className="ov283-goal">Goal: move zeroes to the end while keeping the others in order, in one pass</div>
    </div>
  );
}
