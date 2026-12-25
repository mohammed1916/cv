const css = `
.ov2791{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2791 .goal{color:var(--text-dim);font-size:12px}
.ov2791 .stack{display:grid;justify-items:center}
.ov2791 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2791 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2791 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2791 .path{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2791-path 9s infinite}
.ov2791 .s1{animation:ov2791-s1 9s infinite}
.ov2791 .s2{animation:ov2791-s2 9s infinite}
.ov2791 .s3{animation:ov2791-s3 9s infinite}
@keyframes ov2791-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2791-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2791-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2791-path{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2791 *{animation:none!important}.ov2791 .s2,.ov2791 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2791" role="img" aria-label="Counting tree paths whose letter counts allow at most one odd count">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each tree edge carries a letter; a path spells a string</div>
        <div className="s2">Track each letter's count parity from the root to every node</div>
        <div className="s3">A path can form a palindrome when at most one letter has an odd count</div>
      </div>
      <div className="row"><span className="c path">a — b — a</span><span>counts: a=2, b=1 → palindrome ✓</span></div>
      <div className="goal">Goal: the number of tree paths that can be rearranged into a palindrome</div>
    </div>
  )
}
