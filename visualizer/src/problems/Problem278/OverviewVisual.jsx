export default function OverviewVisual() {
  const v = [1, 2, 3, 4, 5];
  return (
    <div className="ov278" role="img" aria-label="Probe the middle version: a bad answer keeps it as a candidate, a good answer discards it, until the window is one version">
      <style>{`
.ov278 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov278 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov278 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov278 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov278 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov278 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov278 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov278-hl 6s infinite; }
.ov278 .k0 { animation-delay: 0s; } .ov278 .k1 { animation-delay: 2s; } .ov278 .k2 { animation-delay: 4s; }
.ov278 .mv { fill: var(--primary); animation: ov278-hl 6s infinite; opacity: 0.35; }
.ov278-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov278-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov278-cap 6s infinite; }
.ov278-cap.k1 { animation-delay: 2s; } .ov278-cap.k2 { animation-delay: 4s; }
.ov278-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov278-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov278-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov278 .hl, .ov278 .mv, .ov278-cap { animation: none; }
  .ov278 .hl, .ov278 .mv { opacity: 1; }
  .ov278-caps { display: flex; flex-direction: column; }
  .ov278-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 110">
        {v.map((n, i) => <g key={n}><rect className={"bx" + (n === 4 ? " hl k2" : n === 3 ? " hl k0" : "")} x={20 + i * 66} y="20" width="52" height="34" rx="6" /><text className="tx" x={46 + i * 66} y="43">{n}</text></g>)}
        <text className="dm" x="190" y="78">good versions 1 to 3, first bad version is 4</text>
        <text className="dm" x="190" y="96">probe 3: good, so search right; probe 4: bad, answer</text>
      </svg>
      <div className="ov278-caps">
        <span className="ov278-cap">Probe version 3: it is good, so the first bad one is after it</span>
        <span className="ov278-cap k1">Narrow to versions 4 and 5; probe 4 is bad, which keeps it as the candidate</span>
        <span className="ov278-cap k2">The window is one version: first bad version is 4</span>
      </div>
      <div className="ov278-goal">Goal: the first bad version in log n calls to isBadVersion</div>
    </div>
  );
}
