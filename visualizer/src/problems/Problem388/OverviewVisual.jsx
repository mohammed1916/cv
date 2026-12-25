export default function OverviewVisual() {
  const lines = [["dir", 0], ["subdir1", 1], ["file.ext", 2]];
  return (
    <div className="ov388" role="img" aria-label="Read each line's depth from its leading tabs; keep the running path length for each depth, and record the longest file path seen">
      <style>{`
.ov388 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov388 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov388 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov388 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov388 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov388 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov388 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov388-hl 6s infinite; }
.ov388 .k0 { animation-delay: 0s; } .ov388 .k1 { animation-delay: 2s; } .ov388 .k2 { animation-delay: 4s; }
.ov388 .mv { fill: var(--primary); animation: ov388-hl 6s infinite; opacity: 0.35; }
.ov388-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov388-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov388-cap 6s infinite; }
.ov388-cap.k1 { animation-delay: 2s; } .ov388-cap.k2 { animation-delay: 4s; }
.ov388-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov388-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov388-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov388 .hl, .ov388 .mv, .ov388-cap { animation: none; }
  .ov388 .hl, .ov388 .mv { opacity: 1; }
  .ov388-caps { display: flex; flex-direction: column; }
  .ov388-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {lines.map((l, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + l[1] * 60} y={18 + i * 44} width="150" height="34" rx="6" /><text className="tx" x={95 + l[1] * 60} y={40 + i * 44}>{l[0]}</text></g>)}
        <text className="dm" x="190" y="160">longest path: dir/subdir1/file.ext, length 20</text>
      </svg>
      <div className="ov388-caps">
        <span className="ov388-cap">dir is at depth 0: the path so far is "dir"</span>
        <span className="ov388-cap k1">subdir1 has one tab, so it is inside dir: path "dir/subdir1"</span>
        <span className="ov388-cap k2">file.ext has two tabs: the full path is 20 characters, and it is a file, so record it</span>
      </div>
      <div className="ov388-goal">Goal: longest path to a file in a tab-indented tree</div>
    </div>
  );
}
