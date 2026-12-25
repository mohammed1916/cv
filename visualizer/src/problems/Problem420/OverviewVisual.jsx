export default function OverviewVisual() {
  const checks = [["lowercase", "ok"], ["uppercase", "ok"], ["digit", "missing"], ["length 3", "3 short"]];
  return (
    <div className="ov420" role="img" aria-label="Count the missing character classes and the repeats of three; short passwords need inserts, long ones need deletes, and repeats are fixed with the fewest edits">
      <style>{`
.ov420 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov420 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov420 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov420 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov420 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov420 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov420 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov420-hl 6s infinite; }
.ov420 .k0 { animation-delay: 0s; } .ov420 .k1 { animation-delay: 2s; } .ov420 .k2 { animation-delay: 4s; }
.ov420 .mv { fill: var(--primary); animation: ov420-hl 6s infinite; opacity: 0.35; }
.ov420-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov420-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov420-cap 6s infinite; }
.ov420-cap.k1 { animation-delay: 2s; } .ov420-cap.k2 { animation-delay: 4s; }
.ov420-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov420-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov420-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov420 .hl, .ov420 .mv, .ov420-cap { animation: none; }
  .ov420 .hl, .ov420 .mv { opacity: 1; }
  .ov420-caps { display: flex; flex-direction: column; }
  .ov420-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {checks.map((c, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={10 + i * 90} y="22" width="82" height="50" rx="8" /><text className="dm" x={51 + i * 90} y="40">{c[0]}</text><text className="tx" x={51 + i * 90} y="60">{c[1]}</text></g>)}
        <text className="dm" x="190" y="110">"aA1" needs 3 more characters to reach length 6</text>
      </svg>
      <div className="ov420-caps">
        <span className="ov420-cap">aA1 already has a lowercase, an uppercase and a digit: no class missing</span>
        <span className="ov420-cap k1">Length 3 is below 6: three characters must be inserted</span>
        <span className="ov420-cap k2">Total edits needed: 3</span>
      </div>
      <div className="ov420-goal">Goal: fewest changes to make a password strong</div>
    </div>
  );
}
