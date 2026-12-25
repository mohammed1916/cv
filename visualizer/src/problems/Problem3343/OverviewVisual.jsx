// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3343" role="img" aria-label={"Balanced permutations of digits. Even-slot sum equals odd-slot sum"}>
      <style>{".ov3343{color:var(--text);font-size:13px;max-width:360px}\n.ov3343 .ttl{font-weight:600;margin-bottom:4px}\n.ov3343 svg{width:100%;height:auto;display:block}\n.ov3343 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3343 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3343 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3343 .p{fill:var(--primary)}\n.ov3343 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3343 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3343 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3343 .pl{animation:ov3343-pl 2.4s ease-in-out infinite}\n@keyframes ov3343-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3343 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Balanced permutations of digits"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={85.0} y={18} style={{fontWeight:600}}>{"slot"}</text>
        <text className="t" x={235.0} y={18} style={{fontWeight:600}}>{"digit"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={85.0} y={42.0} style={{fontSize:"11px"}}>{"even"}</text>
        <text className="bt" x={235.0} y={42.0} style={{fontSize:"11px"}}>{"1"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={85.0} y={70.0} style={{fontSize:"11px"}}>{"odd"}</text>
        <text className="bt" x={235.0} y={70.0} style={{fontSize:"11px"}}>{"3"}</text>
        <rect className="p pl" x={6} y={82.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={85.0} y={98.0} style={{fontSize:"11px"}}>{"even"}</text>
        <text className="bt" x={235.0} y={98.0} style={{fontSize:"11px"}}>{"2"}</text>
      </svg>
      <p className="cap">{"Even-slot sum equals odd-slot sum"}</p>
    </div>
  )
}
