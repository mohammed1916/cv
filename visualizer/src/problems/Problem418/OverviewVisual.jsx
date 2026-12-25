export default function OverviewVisual() {
  const rows = [["hello", "world"], ["hello", "world"]];
  return (
    <div className="ov418" role="img" aria-label="Place words on each row while they fit, carry the next-word pointer into the next row, and count each wrap back to the first word">
      <style>{`
.ov418 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov418 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov418 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov418 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov418 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov418 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov418 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov418-hl 6s infinite; }
.ov418 .k0 { animation-delay: 0s; } .ov418 .k1 { animation-delay: 2s; } .ov418 .k2 { animation-delay: 4s; }
.ov418 .mv { fill: var(--primary); animation: ov418-hl 6s infinite; opacity: 0.35; }
.ov418-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov418-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov418-cap 6s infinite; }
.ov418-cap.k1 { animation-delay: 2s; } .ov418-cap.k2 { animation-delay: 4s; }
.ov418-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov418-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov418-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov418 .hl, .ov418 .mv, .ov418-cap { animation: none; }
  .ov418 .hl, .ov418 .mv { opacity: 1; }
  .ov418-caps { display: flex; flex-direction: column; }
  .ov418-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {rows.map((r, i) => <g key={i}><rect className={"bx hl k" + i} x="20" y={14 + i * 52} width="330" height="40" rx="8" /><text className="tx" x="60" y={40 + i * 52}>{r[0]}</text>{i === 0 ? <text className="tx" x="150" y={40 + i * 52}>world</text> : null}{i === 1 ? <text className="tx" x="150" y={40 + i * 52}>world</text> : null}</g>)}
        <text className="dm" x="190" y="136">rows 8 wide: each row fits one word, so two rows are full</text>
      </svg>
      <div className="ov418-caps">
        <span className="ov418-cap">Row 1: "hello" fills part of the width, so the next word starts a new row</span>
        <span className="ov418-cap k1">Row 2 restarts at the next pointer: "world" fits on its own</span>
        <span className="ov418-cap k2">Count the completed sentence repeats: 1 full screen in this example</span>
      </div>
      <div className="ov418-goal">Goal: how many times a sentence can be fully displayed on a fixed screen</div>
    </div>
  );
}
