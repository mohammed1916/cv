// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3328" role="img" aria-label={"Cities per state. Filter, then sort by score and name"}>
      <style>{".ov3328{color:var(--text);font-size:13px;max-width:360px}\n.ov3328 .ttl{font-weight:600;margin-bottom:4px}\n.ov3328 svg{width:100%;height:auto;display:block}\n.ov3328 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3328 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3328 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3328 .p{fill:var(--primary)}\n.ov3328 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3328 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3328 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3328 .pl{animation:ov3328-pl 2.4s ease-in-out infinite}\n@keyframes ov3328-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3328 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Cities per state"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={60.0} y={18} style={{fontWeight:600}}>{"state"}</text>
        <text className="t" x={160.0} y={18} style={{fontWeight:600}}>{"city"}</text>
        <text className="t" x={260.0} y={18} style={{fontWeight:600}}>{"score"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={60.0} y={42.0} style={{fontSize:"11px"}}>{"NV"}</text>
        <text className="bt" x={160.0} y={42.0} style={{fontSize:"11px"}}>{"Reno"}</text>
        <text className="bt" x={260.0} y={42.0} style={{fontSize:"11px"}}>{"4"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={60.0} y={70.0} style={{fontSize:"11px"}}>{"NV"}</text>
        <text className="bt" x={160.0} y={70.0} style={{fontSize:"11px"}}>{"Vegas"}</text>
        <text className="bt" x={260.0} y={70.0} style={{fontSize:"11px"}}>{"9"}</text>
        <rect className="p pl" x={6} y={82.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={60.0} y={98.0} style={{fontSize:"11px"}}>{"TX"}</text>
        <text className="bt" x={160.0} y={98.0} style={{fontSize:"11px"}}>{"Aus"}</text>
        <text className="bt" x={260.0} y={98.0} style={{fontSize:"11px"}}>{"7"}</text>
      </svg>
      <p className="cap">{"Filter, then sort by score and name"}</p>
    </div>
  )
}
