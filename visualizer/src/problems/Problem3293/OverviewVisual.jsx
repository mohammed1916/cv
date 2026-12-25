// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3293" role="img" aria-label={"Apply each discount. Final price is price minus the discount"}>
      <style>{".ov3293{color:var(--text);font-size:13px;max-width:360px}\n.ov3293 .ttl{font-weight:600;margin-bottom:4px}\n.ov3293 svg{width:100%;height:auto;display:block}\n.ov3293 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3293 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3293 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3293 .p{fill:var(--primary)}\n.ov3293 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3293 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3293 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3293 .pl{animation:ov3293-pl 2.4s ease-in-out infinite}\n@keyframes ov3293-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3293 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Apply each discount"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={60.0} y={18} style={{fontWeight:600}}>{"price"}</text>
        <text className="t" x={160.0} y={18} style={{fontWeight:600}}>{"off"}</text>
        <text className="t" x={260.0} y={18} style={{fontWeight:600}}>{"final"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={60.0} y={42.0} style={{fontSize:"11px"}}>{"40"}</text>
        <text className="bt" x={160.0} y={42.0} style={{fontSize:"11px"}}>{"10"}</text>
        <text className="bt" x={260.0} y={42.0} style={{fontSize:"11px"}}>{"36"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={60.0} y={70.0} style={{fontSize:"11px"}}>{"25"}</text>
        <text className="bt" x={160.0} y={70.0} style={{fontSize:"11px"}}>{"0"}</text>
        <text className="bt" x={260.0} y={70.0} style={{fontSize:"11px"}}>{"25"}</text>
        <rect className="p pl" x={6} y={82.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={60.0} y={98.0} style={{fontSize:"11px"}}>{"60"}</text>
        <text className="bt" x={160.0} y={98.0} style={{fontSize:"11px"}}>{"25"}</text>
        <text className="bt" x={260.0} y={98.0} style={{fontSize:"11px"}}>{"45"}</text>
      </svg>
      <p className="cap">{"Final price is price minus the discount"}</p>
    </div>
  )
}
