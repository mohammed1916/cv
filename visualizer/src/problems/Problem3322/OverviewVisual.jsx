// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3322" role="img" aria-label={"League table ranks. Sort by points, then tie-breakers"}>
      <style>{".ov3322{color:var(--text);font-size:13px;max-width:360px}\n.ov3322 .ttl{font-weight:600;margin-bottom:4px}\n.ov3322 svg{width:100%;height:auto;display:block}\n.ov3322 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3322 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3322 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3322 .p{fill:var(--primary)}\n.ov3322 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3322 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3322 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3322 .pl{animation:ov3322-pl 2.4s ease-in-out infinite}\n@keyframes ov3322-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3322 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"League table ranks"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={60.0} y={18} style={{fontWeight:600}}>{"team"}</text>
        <text className="t" x={160.0} y={18} style={{fontWeight:600}}>{"pts"}</text>
        <text className="t" x={260.0} y={18} style={{fontWeight:600}}>{"gd"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={60.0} y={42.0} style={{fontSize:"11px"}}>{"Ash"}</text>
        <text className="bt" x={160.0} y={42.0} style={{fontSize:"11px"}}>{"9"}</text>
        <text className="bt" x={260.0} y={42.0} style={{fontSize:"11px"}}>{"4"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={60.0} y={70.0} style={{fontSize:"11px"}}>{"Elm"}</text>
        <text className="bt" x={160.0} y={70.0} style={{fontSize:"11px"}}>{"9"}</text>
        <text className="bt" x={260.0} y={70.0} style={{fontSize:"11px"}}>{"2"}</text>
        <rect className="p pl" x={6} y={82.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={60.0} y={98.0} style={{fontSize:"11px"}}>{"Oak"}</text>
        <text className="bt" x={160.0} y={98.0} style={{fontSize:"11px"}}>{"6"}</text>
        <text className="bt" x={260.0} y={98.0} style={{fontSize:"11px"}}>{"1"}</text>
      </svg>
      <p className="cap">{"Sort by points, then tie-breakers"}</p>
    </div>
  )
}
