export default function OverviewVisual() {
  const s = ["a", "b", "c", "d"];
  const t = ["a", "b", "c", "d", "e"];
  return (
    <div className="ov389" role="img" aria-label="XOR every character of both strings together; matching letters cancel, and the single extra letter is what is left over">
      <style>{`
.ov389 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov389 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov389 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov389 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov389 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov389 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov389 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov389-hl 6s infinite; }
.ov389 .k0 { animation-delay: 0s; } .ov389 .k1 { animation-delay: 2s; } .ov389 .k2 { animation-delay: 4s; }
.ov389 .mv { fill: var(--primary); animation: ov389-hl 6s infinite; opacity: 0.35; }
.ov389-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov389-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov389-cap 6s infinite; }
.ov389-cap.k1 { animation-delay: 2s; } .ov389-cap.k2 { animation-delay: 4s; }
.ov389-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov389-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov389-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov389 .hl, .ov389 .mv, .ov389-cap { animation: none; }
  .ov389 .hl, .ov389 .mv { opacity: 1; }
  .ov389-caps { display: flex; flex-direction: column; }
  .ov389-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {s.map((c, i) => <g key={"s" + i}><rect className="bx hl k0" x={10 + i * 56} y="14" width="46" height="34" rx="6" /><text className="tx" x={33 + i * 56} y="36">{c}</text></g>)}
        {t.map((c, i) => <g key={"t" + i}><rect className={"bx" + (i === 4 ? " hl k2" : " hl k1")} x={10 + i * 56} y="72" width="46" height="34" rx="6" /><text className="tx" x={33 + i * 56} y="94">{c}</text></g>)}
        <text className="dm" x="190" y="132">every letter appears twice except e, so the XOR is e</text>
      </svg>
      <div className="ov389-caps">
        <span className="ov389-cap">XOR of the letters in s: each one is cancelled by the same letter in t</span>
        <span className="ov389-cap k1">The extra letter e in t has no partner, so it remains</span>
        <span className="ov389-cap k2">The XOR of everything is the added letter: e</span>
      </div>
      <div className="ov389-goal">Goal: find the letter added to t in one pass with XOR</div>
    </div>
  );
}
