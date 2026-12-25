export default function OverviewVisual() {
  const toks = ["9", "3", "#", "#", "1", "#", "#"];
  return (
    <div className="ov331" role="img" aria-label="Start with one free slot; each value fills a slot and a non-null value opens two; the sequence is valid when slots never run out before the end">
      <style>{`
.ov331 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov331 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov331 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov331 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov331 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov331 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov331 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov331-hl 6s infinite; }
.ov331 .k0 { animation-delay: 0s; } .ov331 .k1 { animation-delay: 2s; } .ov331 .k2 { animation-delay: 4s; }
.ov331 .mv { fill: var(--primary); animation: ov331-hl 6s infinite; opacity: 0.35; }
.ov331-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov331-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov331-cap 6s infinite; }
.ov331-cap.k1 { animation-delay: 2s; } .ov331-cap.k2 { animation-delay: 4s; }
.ov331-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov331-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov331-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov331 .hl, .ov331 .mv, .ov331-cap { animation: none; }
  .ov331 .hl, .ov331 .mv { opacity: 1; }
  .ov331-caps { display: flex; flex-direction: column; }
  .ov331-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {toks.map((t, i) => <g key={i}><rect className={"bx" + (i < 2 ? " hl k0" : i < 4 ? " hl k1" : " hl k2")} x={8 + i * 50} y="20" width="42" height="32" rx="6" /><text className="tx" x={29 + i * 50} y="41">{t}</text></g>)}
        <text className="dm" x="190" y="88">slots: 1 → 2 → 1 → 0 at the end: all filled, valid</text>
        <text className="dm" x="190" y="108">a null "#" fills a slot without opening any</text>
      </svg>
      <div className="ov331-caps">
        <span className="ov331-cap">Start with 1 slot; 9 fills it and opens 2 slots, then 3 fills one (2 left)</span>
        <span className="ov331-cap k1">The two "#" fill both remaining slots; each uses one, none opens</span>
        <span className="ov331-cap k2">Slots reach 0 exactly at the end: the serialization is valid</span>
      </div>
      <div className="ov331-goal">Goal: validate a preorder string without rebuilding the tree</div>
    </div>
  );
}
