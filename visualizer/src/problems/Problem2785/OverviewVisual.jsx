const css = `
.ov2785{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2785 .goal{color:var(--text-dim);font-size:12px}
.ov2785 .stack{display:grid;justify-items:center}
.ov2785 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2785 .str{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2785 .c{width:22px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2785 .v{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2785-v 9s infinite}
.ov2785 .s1{animation:ov2785-s1 9s infinite}
.ov2785 .s2{animation:ov2785-s2 9s infinite}
.ov2785 .s3{animation:ov2785-s3 9s infinite}
@keyframes ov2785-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2785-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2785-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2785-v{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2785 *{animation:none!important}.ov2785 .s2,.ov2785 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2785" role="img" aria-label="Collecting vowels, sorting them by code, and writing them back into the vowel positions">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Mark the vowel positions and collect the vowels</div>
        <div className="s2">Sort the collected vowels by character code</div>
        <div className="s3">Write them back in order; consonants never move</div>
      </div>
      <div className="str"><span className="c">l</span><span className="c v">o</span><span className="c">v</span><span className="c v">e</span><span className="c">s</span></div>
      <div className="goal">Goal: the same string with its vowels sorted among the vowel slots</div>
    </div>
  )
}
