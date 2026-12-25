export default function OverviewVisual() {
  const steps = [["3[", "push 3"], ["a2[", "push 2"], ["c]", "pop: cc"], ["]", "pop: acc x 3"]];
  return (
    <div className="ov394" role="img" aria-label="Push the text and repeat count on an opening bracket, build the inner text, and on a closing bracket pop and repeat it the saved number of times">
      <style>{`
.ov394 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov394 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov394 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov394 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov394 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov394 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov394 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov394-hl 6s infinite; }
.ov394 .k0 { animation-delay: 0s; } .ov394 .k1 { animation-delay: 2s; } .ov394 .k2 { animation-delay: 4s; }
.ov394 .mv { fill: var(--primary); animation: ov394-hl 6s infinite; opacity: 0.35; }
.ov394-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov394-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov394-cap 6s infinite; }
.ov394-cap.k1 { animation-delay: 2s; } .ov394-cap.k2 { animation-delay: 4s; }
.ov394-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov394-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov394-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov394 .hl, .ov394 .mv, .ov394-cap { animation: none; }
  .ov394 .hl, .ov394 .mv { opacity: 1; }
  .ov394-caps { display: flex; flex-direction: column; }
  .ov394-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {steps.map((s, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={10 + i * 88} y="20" width="80" height="44" rx="8" /><text className="tx" x={50 + i * 88} y="40">{s[0]}</text><text className="dm" x={50 + i * 88} y="56">{s[1]}</text></g>)}
        <text className="dm" x="190" y="104">3[a2[c]] → accaccacc</text>
      </svg>
      <div className="ov394-caps">
        <span className="ov394-cap">Read 3[: push the count 3 and an empty text</span>
        <span className="ov394-cap k1">Read a2[: push count 2; inner text "a" is saved</span>
        <span className="ov394-cap k2">Read c]: inner "c" repeats to "cc"; the outer bracket then repeats "acc" 3 times</span>
      </div>
      <div className="ov394-goal">Goal: decode nested repeats with a stack of counts and text</div>
    </div>
  );
}
