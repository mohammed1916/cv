export default function OverviewVisual() {
  const segs = [["a", "red"], ["b", "blue"], ["a", "red"], ["b", "blue"]];
  return (
    <div className="ov291" role="img" aria-label="Backtrack over the pattern: each new letter takes the next piece of the text; if a choice fails later, undo it and try a longer piece">
      <style>{`
.ov291 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov291 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov291 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov291 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov291 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov291 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov291 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov291-hl 6s infinite; }
.ov291 .k0 { animation-delay: 0s; } .ov291 .k1 { animation-delay: 2s; } .ov291 .k2 { animation-delay: 4s; }
.ov291 .mv { fill: var(--primary); animation: ov291-hl 6s infinite; opacity: 0.35; }
.ov291-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov291-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov291-cap 6s infinite; }
.ov291-cap.k1 { animation-delay: 2s; } .ov291-cap.k2 { animation-delay: 4s; }
.ov291-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov291-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov291-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov291 .hl, .ov291 .mv, .ov291-cap { animation: none; }
  .ov291 .hl, .ov291 .mv { opacity: 1; }
  .ov291-caps { display: flex; flex-direction: column; }
  .ov291-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {segs.map((s, i) => <g key={i}><rect className={"bx hl k" + Math.min(i, 2)} x={10 + i * 90} y="20" width="80" height="40" rx="8" /><text className="tx" x={50 + i * 90} y="38">{s[0]}</text><text className="dm" x={50 + i * 90} y="54">{s[1]}</text></g>)}
        <text className="dm" x="190" y="100">text "redblueredblue" split into red, blue, red, blue</text>
        <text className="dm" x="190" y="120">a = red and b = blue are both unique and consistent</text>
      </svg>
      <div className="ov291-caps">
        <span className="ov291-cap">Letter a takes the prefix "red"; the search continues with the rest</span>
        <span className="ov291-cap k1">Letter b takes "blue"; a later a must again be "red", so the choice holds</span>
        <span className="ov291-cap k2">Each reuse matches its earlier choice: the pattern can be satisfied</span>
      </div>
      <div className="ov291-goal">Goal: find any split of the string that matches the pattern one-to-one</div>
    </div>
  );
}
