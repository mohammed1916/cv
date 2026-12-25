export default function OverviewVisual() {
  const s = ["a", "a", "b", "b", "c"];
  return (
    <div className="ov387" role="img" aria-label="Count each letter in one pass, then scan the string from the front for the first letter whose count is exactly one">
      <style>{`
.ov387 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov387 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov387 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov387 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov387 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov387 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov387 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov387-hl 6s infinite; }
.ov387 .k0 { animation-delay: 0s; } .ov387 .k1 { animation-delay: 2s; } .ov387 .k2 { animation-delay: 4s; }
.ov387 .mv { fill: var(--primary); animation: ov387-hl 6s infinite; opacity: 0.35; }
.ov387-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov387-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov387-cap 6s infinite; }
.ov387-cap.k1 { animation-delay: 2s; } .ov387-cap.k2 { animation-delay: 4s; }
.ov387-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov387-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov387-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov387 .hl, .ov387 .mv, .ov387-cap { animation: none; }
  .ov387 .hl, .ov387 .mv { opacity: 1; }
  .ov387-caps { display: flex; flex-direction: column; }
  .ov387-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {s.map((c, i) => <g key={i}><rect className={"bx" + (i === 4 ? " hl k2" : "")} x={10 + i * 60} y="20" width="46" height="34" rx="6" /><text className="tx" x={33 + i * 60} y="42">{c}</text><text className="dm" x={33 + i * 60} y="70">{"c=" + (c === "c" ? 1 : 2)}</text></g>)}
        <text className="dm" x="190" y="106">first letter with count 1 is c at index 4</text>
      </svg>
      <div className="ov387-caps">
        <span className="ov387-cap">Count: a appears 2 times, b appears 2 times, c once</span>
        <span className="ov387-cap k1">Scan from the left: a and b are repeated, skip them</span>
        <span className="ov387-cap k2">c has count 1 at index 4: return 4</span>
      </div>
      <div className="ov387-goal">Goal: index of the first non-repeating character</div>
    </div>
  );
}
