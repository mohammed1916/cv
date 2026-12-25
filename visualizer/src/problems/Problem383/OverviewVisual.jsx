export default function OverviewVisual() {
  const note = ["a", "a"];
  const mag = ["a", "a", "b"];
  return (
    <div className="ov383" role="img" aria-label="Count the letters of the magazine; take one per letter of the note, and fail as soon as a letter has no copy left">
      <style>{`
.ov383 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov383 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov383 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov383 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov383 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov383 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov383 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov383-hl 6s infinite; }
.ov383 .k0 { animation-delay: 0s; } .ov383 .k1 { animation-delay: 2s; } .ov383 .k2 { animation-delay: 4s; }
.ov383 .mv { fill: var(--primary); animation: ov383-hl 6s infinite; opacity: 0.35; }
.ov383-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov383-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov383-cap 6s infinite; }
.ov383-cap.k1 { animation-delay: 2s; } .ov383-cap.k2 { animation-delay: 4s; }
.ov383-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov383-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov383-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov383 .hl, .ov383 .mv, .ov383-cap { animation: none; }
  .ov383 .hl, .ov383 .mv { opacity: 1; }
  .ov383-caps { display: flex; flex-direction: column; }
  .ov383-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {mag.map((c, i) => <g key={"m" + i}><rect className={"bx" + (i < 2 ? " hl k0" : "")} x={10 + i * 60} y="12" width="46" height="34" rx="6" /><text className="tx" x={33 + i * 60} y="34">{c}</text></g>)}
        {note.map((c, i) => <g key={"n" + i}><rect className="bx hl k1" x={10 + i * 60} y="66" width="46" height="34" rx="6" /><text className="tx" x={33 + i * 60} y="88">{c}</text></g>)}
        <rect className="hl k2" x="10" y="112" width="160" height="28" rx="8" />
        <text className="tx" x="90" y="131">true: both a's covered</text>
      </svg>
      <div className="ov383-caps">
        <span className="ov383-cap">Count the magazine: a appears 2 times, b once</span>
        <span className="ov383-cap k1">Each a in the note takes one copy: 2 copies used, 0 left for a</span>
        <span className="ov383-cap k2">No letter ran out, so the ransom note can be built: true</span>
      </div>
      <div className="ov383-goal">Goal: can the note be built from the magazine letters, each used once</div>
    </div>
  );
}
