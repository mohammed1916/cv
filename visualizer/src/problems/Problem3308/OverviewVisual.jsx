// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3308" role="img" aria-label={"Top driver per fuel type. Highest total score wins each fuel"}>
      <style>{".ov3308{color:var(--text);font-size:13px;max-width:360px}\n.ov3308 .ttl{font-weight:600;margin-bottom:4px}\n.ov3308 svg{width:100%;height:auto;display:block}\n.ov3308 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3308 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3308 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3308 .p{fill:var(--primary)}\n.ov3308 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3308 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3308 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3308 .pl{animation:ov3308-pl 2.4s ease-in-out infinite}\n@keyframes ov3308-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3308 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Top driver per fuel type"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={60.0} y={18} style={{fontWeight:600}}>{"driver"}</text>
        <text className="t" x={160.0} y={18} style={{fontWeight:600}}>{"fuel"}</text>
        <text className="t" x={260.0} y={18} style={{fontWeight:600}}>{"score"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={60.0} y={42.0} style={{fontSize:"11px"}}>{"Ana"}</text>
        <text className="bt" x={160.0} y={42.0} style={{fontSize:"11px"}}>{"gas"}</text>
        <text className="bt" x={260.0} y={42.0} style={{fontSize:"11px"}}>{"9"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={60.0} y={70.0} style={{fontSize:"11px"}}>{"Ben"}</text>
        <text className="bt" x={160.0} y={70.0} style={{fontSize:"11px"}}>{"gas"}</text>
        <text className="bt" x={260.0} y={70.0} style={{fontSize:"11px"}}>{"12"}</text>
        <rect className="p pl" x={6} y={82.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={60.0} y={98.0} style={{fontSize:"11px"}}>{"Cy"}</text>
        <text className="bt" x={160.0} y={98.0} style={{fontSize:"11px"}}>{"ev"}</text>
        <text className="bt" x={260.0} y={98.0} style={{fontSize:"11px"}}>{"7"}</text>
      </svg>
      <p className="cap">{"Highest total score wins each fuel"}</p>
    </div>
  )
}
