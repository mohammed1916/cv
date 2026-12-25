export default function OverviewVisual() {
  const arr = [1, 1, 2];
  return (
    <div className="ov381" role="img" aria-label="Each value keeps a list of its positions in the array; removing one copy swaps the last array element into its slot, so the map and the array stay in step">
      <style>{`
.ov381 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov381 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov381 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov381 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov381 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov381 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov381 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov381-hl 6s infinite; }
.ov381 .k0 { animation-delay: 0s; } .ov381 .k1 { animation-delay: 2s; } .ov381 .k2 { animation-delay: 4s; }
.ov381 .mv { fill: var(--primary); animation: ov381-hl 6s infinite; opacity: 0.35; }
.ov381-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov381-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov381-cap 6s infinite; }
.ov381-cap.k1 { animation-delay: 2s; } .ov381-cap.k2 { animation-delay: 4s; }
.ov381-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov381-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov381-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov381 .hl, .ov381 .mv, .ov381-cap { animation: none; }
  .ov381 .hl, .ov381 .mv { opacity: 1; }
  .ov381-caps { display: flex; flex-direction: column; }
  .ov381-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {arr.map((v, i) => <g key={i}><rect className={"bx" + (i === 1 ? " hl k0" : "")} x={20 + i * 70} y="18" width="56" height="36" rx="6" /><text className="tx" x={48 + i * 70} y="42">{v}</text><text className="dm" x={48 + i * 70} y="70">{"i" + i}</text></g>)}
        <rect className="hl k1" x="20" y="92" width="200" height="26" rx="8" />
        <text className="dm" x="120" y="109">map 1 → {"{0, 1}"}, 2 → {"{2}"}</text>
        <rect className="hl k2" x="20" y="124" width="200" height="22" rx="8" />
        <text className="dm" x="120" y="139">after remove 1: [1, 2], map 2 → {"{1}"}</text>
      </svg>
      <div className="ov381-caps">
        <span className="ov381-cap">Insert 1, 1, 2: the array keeps every copy and the map keeps every index</span>
        <span className="ov381-cap k1">Remove one 1 at index 1: it is swapped with the last element, which is 2</span>
        <span className="ov381-cap k2">Array becomes [1, 2]; the map updates the index of 2 to 1</span>
      </div>
      <div className="ov381-goal">Goal: insert, remove one copy, and random pick with duplicates, in expected O(1)</div>
    </div>
  );
}
