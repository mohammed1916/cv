const css = `
.ov2839{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2839 .goal{color:var(--text-dim);font-size:12px}
.ov2839 .stack{display:grid;justify-items:center}
.ov2839 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2839 .pair{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2839 .c{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2839 .sw{color:var(--primary);font-weight:600;animation:ov2839-sw 9s infinite}
.ov2839 .s1{animation:ov2839-s1 9s infinite}
.ov2839 .s2{animation:ov2839-s2 9s infinite}
.ov2839 .s3{animation:ov2839-s3 9s infinite}
@keyframes ov2839-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2839-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2839-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2839-sw{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2839 *{animation:none!important}.ov2839 .s2,.ov2839 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2839" role="img" aria-label="Swapping characters two apart and comparing the even and odd positions">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">A swap is allowed only between positions two apart</div>
        <div className="s2">So letters at even positions stay even, odd stay odd</div>
        <div className="s3">Compare the multisets of each parity class; equal means possible</div>
      </div>
      <div className="pair"><span className="c sw">a</span><span className="c">b</span><span className="c sw">c</span><span className="c">d</span></div>
      <div className="goal">Goal: can s1 be turned into s2 using those swaps</div>
    </div>
  )
}
