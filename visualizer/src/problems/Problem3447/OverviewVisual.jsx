// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3447" role="img" aria-label={"Group by size divisor. Respect group limits"}>
      <style>{".ov3447{color:var(--text);font-size:13px;max-width:360px}\n.ov3447 .ttl{font-weight:600;margin-bottom:4px}\n.ov3447 svg{width:100%;height:auto;display:block}\n.ov3447 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3447 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3447 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3447 .p{fill:var(--primary)}\n.ov3447 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3447 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3447 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3447 .pl{animation:ov3447-pl 2.4s ease-in-out infinite}\n@keyframes ov3447-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3447 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Group by size divisor"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={89.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={121.0} y={75}>{"8 to g1"}</text>
        <line className="ln pl" x1={155.0} y1={70} x2={165.0} y2={70} style={{animationDelay:"0.2s"}} />
        <rect className="b pl" x={167.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.4s"}} />
        <text className="bt" x={199.0} y={75}>{"3 to g2"}</text>
        <text className="t" x={160} y={125}>{"start"}</text>
      </svg>
      <p className="cap">{"Respect group limits"}</p>
    </div>
  )
}
