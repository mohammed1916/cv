// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3314" role="img" aria-label={"Minimum bitwise partner. Smallest value meeting the relation for each prime"}>
      <style>{".ov3314{color:var(--text);font-size:13px;max-width:360px}\n.ov3314 .ttl{font-weight:600;margin-bottom:4px}\n.ov3314 svg{width:100%;height:auto;display:block}\n.ov3314 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3314 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3314 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3314 .p{fill:var(--primary)}\n.ov3314 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3314 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3314 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3314 .pl{animation:ov3314-pl 2.4s ease-in-out infinite}\n@keyframes ov3314-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3314 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Minimum bitwise partner"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={85.0} y={18} style={{fontWeight:600}}>{"prime"}</text>
        <text className="t" x={235.0} y={18} style={{fontWeight:600}}>{"answer"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={85.0} y={42.0} style={{fontSize:"11px"}}>{"2"}</text>
        <text className="bt" x={235.0} y={42.0} style={{fontSize:"11px"}}>{"-1"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={85.0} y={70.0} style={{fontSize:"11px"}}>{"3"}</text>
        <text className="bt" x={235.0} y={70.0} style={{fontSize:"11px"}}>{"1"}</text>
        <rect className="p pl" x={6} y={82.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={85.0} y={98.0} style={{fontSize:"11px"}}>{"5"}</text>
        <text className="bt" x={235.0} y={98.0} style={{fontSize:"11px"}}>{"4"}</text>
        <rect className="p pl" x={6} y={110.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"1.5s"}} />
        <text className="bt" x={85.0} y={126.0} style={{fontSize:"11px"}}>{"7"}</text>
        <text className="bt" x={235.0} y={126.0} style={{fontSize:"11px"}}>{"3"}</text>
      </svg>
      <p className="cap">{"Smallest value meeting the relation for each prime"}</p>
    </div>
  )
}
