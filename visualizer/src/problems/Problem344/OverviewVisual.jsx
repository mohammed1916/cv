export default function OverviewVisual() {
  const s = ["h", "e", "l", "l", "o"];
  return (
    <div className="ov344" role="img" aria-label="Swap the outer pair of characters, then move both pointers inward and repeat until they meet in the middle">
      <style>{`
.ov344 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov344 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov344 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov344 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov344 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov344 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov344 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov344-hl 6s infinite; }
.ov344 .k0 { animation-delay: 0s; } .ov344 .k1 { animation-delay: 2s; } .ov344 .k2 { animation-delay: 4s; }
.ov344 .mv { fill: var(--primary); animation: ov344-hl 6s infinite; opacity: 0.35; }
.ov344-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov344-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov344-cap 6s infinite; }
.ov344-cap.k1 { animation-delay: 2s; } .ov344-cap.k2 { animation-delay: 4s; }
.ov344-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov344-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov344-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov344 .hl, .ov344 .mv, .ov344-cap { animation: none; }
  .ov344 .hl, .ov344 .mv { opacity: 1; }
  .ov344-caps { display: flex; flex-direction: column; }
  .ov344-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {s.map((c, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, Math.min(i, 4 - i))} x={10 + i * 70} y="20" width="54" height="40" rx="6" /><text className="tx" x={37 + i * 70} y="46">{c}</text></g>)}
        <text className="dm" x="190" y="90">pointers meet at the centre "l": result "olleh"</text>
      </svg>
      <div className="ov344-caps">
        <span className="ov344-cap">Swap h and o at the two ends</span>
        <span className="ov344-cap k1">Swap e and l one step inward</span>
        <span className="ov344-cap k2">The pointers meet at the centre; the string is now o, l, l, e, h</span>
      </div>
      <div className="ov344-goal">Goal: reverse a character array in place with O(1) extra space</div>
    </div>
  );
}
