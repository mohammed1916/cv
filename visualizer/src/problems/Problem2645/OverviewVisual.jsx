const css = `
.ov2645 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2645 svg { width: 100%; max-width: 420px; height: auto; }
.ov2645 .box { fill: var(--surface2); stroke: var(--border); }
.ov2645 .hi { fill: var(--primary); opacity: 0.35; }
.ov2645 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2645 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2645 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2645-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2645-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2645 .move { animation: ov2645-a 4s ease-in-out infinite; }
.ov2645 .pulse { animation: ov2645-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2645 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2645" role="img" aria-label="Word with missing letters inserted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["a","c","c"].map((c,i)=><g key={i}><rect className="box" x={60+i*54} y="30" width="44" height="34" rx="6" /><text x={82+i*54} y="47">{c}</text></g>)}
        <rect className="hi" x="60" y="74" width="44" height="30" rx="6" /><text className="pulse" x="82" y="89">b</text>
        <text className="dim" x="180" y="89">added</text>
      </svg>
      <p className="cap">Add the fewest letters so the word is a repeat of abc</p>
    </div>
  )
}
