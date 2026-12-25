export default function OverviewVisual() {
  const pairs = [["a", "dog"], ["b", "cat"]];
  return (
    <div className="ov290" role="img" aria-label="Walk the letters and words together; one map goes from letter to word and one from word to letter, and any conflict breaks the pattern">
      <style>{`
.ov290 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov290 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov290 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov290 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov290 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov290 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov290 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov290-hl 6s infinite; }
.ov290 .k0 { animation-delay: 0s; } .ov290 .k1 { animation-delay: 2s; } .ov290 .k2 { animation-delay: 4s; }
.ov290 .mv { fill: var(--primary); animation: ov290-hl 6s infinite; opacity: 0.35; }
.ov290-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov290-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov290-cap 6s infinite; }
.ov290-cap.k1 { animation-delay: 2s; } .ov290-cap.k2 { animation-delay: 4s; }
.ov290-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov290-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov290-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov290 .hl, .ov290 .mv, .ov290-cap { animation: none; }
  .ov290 .hl, .ov290 .mv { opacity: 1; }
  .ov290-caps { display: flex; flex-direction: column; }
  .ov290-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {pairs.map((p, i) => <g key={i}><rect className="bx" x="20" y={18 + i * 50} width="60" height="34" rx="6" /><text className="tx" x="50" y={40 + i * 50}>{p[0]}</text><line className="ln" x1="84" y1={35 + i * 50} x2="150" y2={35 + i * 50} /><rect className="bx" x="154" y={18 + i * 50} width="80" height="34" rx="6" /><text className="tx" x="194" y={40 + i * 50}>{p[1]}</text></g>)}
        <rect className="hl k0" x="16" y="14" width="220" height="44" rx="8" />
        <rect className="hl k1" x="16" y="64" width="220" height="44" rx="8" />
        <text className="dm" x="190" y="134">pattern "abba", words "dog cat cat dog": the last dog is a → dog, consistent</text>
      </svg>
      <div className="ov290-caps">
        <span className="ov290-cap">Letter a maps to dog</span>
        <span className="ov290-cap k1">Letter b maps to cat; the next cat matches b, no conflict</span>
        <span className="ov290-cap k2">The final a sees dog again, and the final b sees cat: the pattern holds</span>
      </div>
      <div className="ov290-goal">Goal: a letter and a word must map one-to-one in both directions</div>
    </div>
  );
}
