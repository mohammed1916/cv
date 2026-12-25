export default function OverviewVisual() {
  const rows = [[1, 2], [], [3]];
  return (
    <div className="ov251" role="img" aria-label="A row cursor and a column cursor walk the nested lists; empty rows are skipped before each read so hasNext stays exact">
      <style>{`
.ov251 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov251 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov251 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov251 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov251 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov251 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov251 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov251-hl 6s infinite; }
.ov251 .k0 { animation-delay: 0s; } .ov251 .k1 { animation-delay: 2s; } .ov251 .k2 { animation-delay: 4s; }
.ov251 .mv { fill: var(--primary); animation: ov251-hl 6s infinite; opacity: 0.35; }
.ov251-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov251-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov251-cap 6s infinite; }
.ov251-cap.k1 { animation-delay: 2s; } .ov251-cap.k2 { animation-delay: 4s; }
.ov251-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov251-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov251-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov251 .hl, .ov251 .mv, .ov251-cap { animation: none; }
  .ov251 .hl, .ov251 .mv { opacity: 1; }
  .ov251-caps { display: flex; flex-direction: column; }
  .ov251-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {rows.map((r, ri) => <g key={ri}><text className="dm" x="10" y={32 + ri * 44}>{"row " + ri}</text>{r.length === 0 ? <rect className="bx" x="70" y={14 + ri * 44} width="120" height="32" rx="6" /> : r.map((v, ci) => <rect key={ci} className="bx" x={70 + ci * 52} y={14 + ri * 44} width="44" height="32" rx="6" />)}{r.map((v, ci) => <text key={"t" + ci} className="tx" x={92 + ci * 52} y={35 + ri * 44}>{v}</text>)}</g>)}
        <rect className="hl k0" x="70" y="14" width="104" height="32" rx="8" />
        <rect className="hl k1" x="70" y="58" width="120" height="32" rx="8" />
        <rect className="hl k2" x="70" y="102" width="52" height="32" rx="8" />
      </svg>
      <div className="ov251-caps">
        <span className="ov251-cap">Cursor starts in row 0 at value 1; hasNext is true</span>
        <span className="ov251-cap k1">Row 1 is empty, so skip it before reading; the next value is 3 in row 2</span>
        <span className="ov251-cap k2">Read 3, then the cursor runs out and hasNext is false</span>
      </div>
      <div className="ov251-goal">Goal: iterate a jagged 2D list with a cursor that never reads past the end</div>
    </div>
  );
}
