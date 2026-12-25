const css = `
.ov2709{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2709 .goal{color:var(--text-dim);font-size:12px}
.ov2709 .stack{display:grid;justify-items:center}
.ov2709 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2709 svg{width:280px;height:140px}
.ov2709 .e{stroke:var(--border);stroke-width:2;stroke-dasharray:80;stroke-dashoffset:80;animation:ov2709-e 9s infinite}
.ov2709 .e2{animation-delay:1.5s}
.ov2709 .e3{animation-delay:3s}
.ov2709 .idx{fill:var(--surface2);stroke:var(--border)}
.ov2709 .hub{fill:var(--primary-glow);stroke:var(--primary)}
.ov2709 text{fill:var(--text);font-size:11px;text-anchor:middle;dominant-baseline:middle}
.ov2709 .s1{animation:ov2709-s1 9s infinite}
.ov2709 .s2{animation:ov2709-s2 9s infinite}
.ov2709 .s3{animation:ov2709-s3 9s infinite}
@keyframes ov2709-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2709-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2709-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2709-e{0%,25%{stroke-dashoffset:80}45%,100%{stroke-dashoffset:0}}
@media (prefers-reduced-motion: reduce){.ov2709 *{animation:none!important}.ov2709 .s2,.ov2709 .s3{display:none}.ov2709 .e{stroke-dashoffset:0}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2709" role="img" aria-label="Indices linked through shared prime factors">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Indices 0, 1, 2 hold 6, 10, 15</div>
        <div className="s2">Each shared prime (2, 5, 3) is a hub that links its indices</div>
        <div className="s3">All three indices reach each other through hubs, so the answer is true</div>
      </div>
      <svg viewBox="0 0 280 140">
        <line className="e" x1="60" y1="30" x2="140" y2="70" />
        <line className="e e2" x1="140" y1="70" x2="220" y2="30" />
        <line className="e e3" x1="60" y1="30" x2="220" y2="30" />
        <circle className="idx" cx="60" cy="30" r="18" /><text x="60" y="30">6</text>
        <circle className="idx" cx="220" cy="30" r="18" /><text x="220" y="30">15</text>
        <circle className="idx" cx="140" cy="100" r="18" /><text x="140" y="100">10</text>
        <rect className="hub" x="130" y="62" width="20" height="16" rx="3" /><text x="140" y="70" style={{fontSize: 9}}>2</text>
      </svg>
      <div className="goal">Goal: can every index be reached from every other one?</div>
    </div>
  )
}
