// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3421" role="img" aria-label={"Students who improved. Compare first and latest scores"}>
      <style>{".ov3421{color:var(--text);font-size:13px;max-width:360px}\n.ov3421 .ttl{font-weight:600;margin-bottom:4px}\n.ov3421 svg{width:100%;height:auto;display:block}\n.ov3421 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3421 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3421 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3421 .p{fill:var(--primary)}\n.ov3421 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3421 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3421 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3421 .pl{animation:ov3421-pl 2.4s ease-in-out infinite}\n@keyframes ov3421-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3421 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Students who improved"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={60.0} y={18} style={{fontWeight:600}}>{"student"}</text>
        <text className="t" x={160.0} y={18} style={{fontWeight:600}}>{"first"}</text>
        <text className="t" x={260.0} y={18} style={{fontWeight:600}}>{"last"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={60.0} y={42.0} style={{fontSize:"11px"}}>{"Ana"}</text>
        <text className="bt" x={160.0} y={42.0} style={{fontSize:"11px"}}>{"60"}</text>
        <text className="bt" x={260.0} y={42.0} style={{fontSize:"11px"}}>{"80"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={60.0} y={70.0} style={{fontSize:"11px"}}>{"Ben"}</text>
        <text className="bt" x={160.0} y={70.0} style={{fontSize:"11px"}}>{"70"}</text>
        <text className="bt" x={260.0} y={70.0} style={{fontSize:"11px"}}>{"65"}</text>
      </svg>
      <p className="cap">{"Compare first and latest scores"}</p>
    </div>
  )
}
