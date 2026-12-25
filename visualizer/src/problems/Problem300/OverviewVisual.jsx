export default function OverviewVisual() {
  const nums = [10, 9, 2, 5, 3, 7, 101, 18];
  const dp = [1, 1, 1, 2, 2, 3, 4, 4];
  return (
    <div className="ov300" role="img" aria-label="Each dp value is the longest increasing run ending at that index; a new element extends the best smaller earlier value">
      <style>{`
.ov300 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov300 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov300 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov300 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov300 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov300 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov300 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov300-hl 6s infinite; }
.ov300 .k0 { animation-delay: 0s; } .ov300 .k1 { animation-delay: 2s; } .ov300 .k2 { animation-delay: 4s; }
.ov300 .mv { fill: var(--primary); animation: ov300-hl 6s infinite; opacity: 0.35; }
.ov300-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov300-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov300-cap 6s infinite; }
.ov300-cap.k1 { animation-delay: 2s; } .ov300-cap.k2 { animation-delay: 4s; }
.ov300-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov300-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov300-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov300 .hl, .ov300 .mv, .ov300-cap { animation: none; }
  .ov300 .hl, .ov300 .mv { opacity: 1; }
  .ov300-caps { display: flex; flex-direction: column; }
  .ov300-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={8 + i * 46} y="8" width="40" height="30" rx="6" /><text className="tx" x={28 + i * 46} y="29">{v}</text><rect className="bx" x={8 + i * 46} y="60" width="40" height="30" rx="6" /><text className="tx" x={28 + i * 46} y="81">{dp[i]}</text></g>)}
        <rect className="hl k0" x="108" y="6" width="40" height="34" rx="6" />
        <rect className="hl k1" x="202" y="6" width="40" height="34" rx="6" />
        <rect className="hl k2" x="310" y="6" width="40" height="34" rx="6" />
        <text className="dm" x="190" y="124">dp row below each value; the best is 4 (2, 5, 7, 101 or 2, 3, 7, 18)</text>
      </svg>
      <div className="ov300-caps">
        <span className="ov300-cap">dp for 5 is 2: it extends the run 2 → 5 (dp of 2 is 1)</span>
        <span className="ov300-cap k1">dp for 7 is 3: it extends 2 → 5 → 7 from the smaller values seen before</span>
        <span className="ov300-cap k2">dp for 101 and 18 reach 4; the answer is the largest dp value, 4</span>
      </div>
      <div className="ov300-goal">Goal: length of the longest strictly increasing subsequence in O(n²)</div>
    </div>
  );
}
