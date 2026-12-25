export default function OverviewVisual() {
  const halves = [["ab", "abba"], ["ba", "baab"]];
  return (
    <div className="ov267" role="img" aria-label="Count letters, keep half of each pair, then backtrack over the left half; each full palindrome is that half mirrored around the centre">
      <style>{`
.ov267 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov267 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov267 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov267 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov267 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov267 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov267 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov267-hl 6s infinite; }
.ov267 .k0 { animation-delay: 0s; } .ov267 .k1 { animation-delay: 2s; } .ov267 .k2 { animation-delay: 4s; }
.ov267 .mv { fill: var(--primary); animation: ov267-hl 6s infinite; opacity: 0.35; }
.ov267-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov267-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov267-cap 6s infinite; }
.ov267-cap.k1 { animation-delay: 2s; } .ov267-cap.k2 { animation-delay: 4s; }
.ov267-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov267-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov267-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov267 .hl, .ov267 .mv, .ov267-cap { animation: none; }
  .ov267 .hl, .ov267 .mv { opacity: 1; }
  .ov267-caps { display: flex; flex-direction: column; }
  .ov267-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {halves.map((h, i) => <g key={i}><rect className={"bx hl k" + i} x="20" y={14 + i * 58} width="160" height="40" rx="8" /><text className="tx" x="100" y={40 + i * 58}>{"left " + h[0]}</text><rect className="bx" x="200" y={14 + i * 58} width="160" height="40" rx="8" /><text className="tx" x="280" y={40 + i * 58}>{h[1]}</text></g>)}
        <text className="dm" x="190" y="146">counts a 2, b 2: half is "ab" and its permutations</text>
      </svg>
      <div className="ov267-caps">
        <span className="ov267-cap">Letters a and b each appear twice, so the left half holds one a and one b</span>
        <span className="ov267-cap k1">Build left halves by backtracking: "ab" mirrors to "abba"</span>
        <span className="ov267-cap k2">Left half "ba" mirrors to "baab"; both palindromes are in the answer</span>
      </div>
      <div className="ov267-goal">Goal: list all distinct palindromes from the letter counts</div>
    </div>
  );
}
