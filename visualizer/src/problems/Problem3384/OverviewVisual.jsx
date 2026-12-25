// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3384" role="img" aria-label={"Team dominance by pass success. Rank teams by success rate"}>
      <style>{".ov3384{color:var(--text);font-size:13px;max-width:360px}\n.ov3384 .ttl{font-weight:600;margin-bottom:4px}\n.ov3384 svg{width:100%;height:auto;display:block}\n.ov3384 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3384 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3384 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3384 .p{fill:var(--primary)}\n.ov3384 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3384 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3384 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3384 .pl{animation:ov3384-pl 2.4s ease-in-out infinite}\n@keyframes ov3384-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3384 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Team dominance by pass success"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={85.0} y={18} style={{fontWeight:600}}>{"team"}</text>
        <text className="t" x={235.0} y={18} style={{fontWeight:600}}>{"success"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={85.0} y={42.0} style={{fontSize:"11px"}}>{"Red"}</text>
        <text className="bt" x={235.0} y={42.0} style={{fontSize:"11px"}}>{"83"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={85.0} y={70.0} style={{fontSize:"11px"}}>{"Blue"}</text>
        <text className="bt" x={235.0} y={70.0} style={{fontSize:"11px"}}>{"91"}</text>
        <rect className="p pl" x={6} y={82.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={85.0} y={98.0} style={{fontSize:"11px"}}>{"Gold"}</text>
        <text className="bt" x={235.0} y={98.0} style={{fontSize:"11px"}}>{"78"}</text>
      </svg>
      <p className="cap">{"Rank teams by success rate"}</p>
    </div>
  )
}
