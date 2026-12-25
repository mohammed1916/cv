export default function OverviewVisual() {
  const letters = ["p", "a", "t", "e"];
  return (
    <div className="ov242" role="img" aria-label="Count letters of s up, then subtract the letters of t; two strings are anagrams when every count returns to zero">
      <style>{`
.ov242 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov242 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov242 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov242 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov242 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov242 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov242 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov242-hl 6s infinite; }
.ov242 .k0 { animation-delay: 0s; } .ov242 .k1 { animation-delay: 2s; } .ov242 .k2 { animation-delay: 4s; }
.ov242 .mv { fill: var(--primary); animation: ov242-hl 6s infinite; opacity: 0.35; }
.ov242-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov242-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov242-cap 6s infinite; }
.ov242-cap.k1 { animation-delay: 2s; } .ov242-cap.k2 { animation-delay: 4s; }
.ov242-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov242-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov242-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov242 .hl, .ov242 .mv, .ov242-cap { animation: none; }
  .ov242 .hl, .ov242 .mv { opacity: 1; }
  .ov242-caps { display: flex; flex-direction: column; }
  .ov242-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {letters.map((c, i) => <g key={i}><rect className="bx" x={30 + i * 80} y="10" width="60" height="36" rx="6" /><text className="tx" x={60 + i * 80} y="34">{c}</text><text className="dm" x={60 + i * 80} y="62">s:1</text></g>)}
        <rect className="hl k0" x="20" y="4" width="340" height="60" rx="10" />
        <rect className="hl k1" x="20" y="74" width="340" height="30" rx="10" />
        <text className="dm" x="190" y="96">t removes one of each: all counts become 0</text>
        <rect className="hl k2" x="20" y="112" width="340" height="28" rx="8" />
        <text className="tx" x="190" y="131">valid anagram</text>
      </svg>
      <div className="ov242-caps">
        <span className="ov242-cap">Count each letter in s: p, a, t, e each appear once</span>
        <span className="ov242-cap k1">Walk t and take one from each letter: "peat" has the same letters</span>
        <span className="ov242-cap k2">Every count is back to 0, so the strings are anagrams</span>
      </div>
      <div className="ov242-goal">Goal: prove equal letter multisets with one count array</div>
    </div>
  );
}
