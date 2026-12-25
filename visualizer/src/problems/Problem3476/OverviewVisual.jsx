// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3476" role="img" aria-label={"Task assignment profit. Match tasks to skilled workers"}>
      <style>{".ov3476{color:var(--text);font-size:13px;max-width:360px}\n.ov3476 .ttl{font-weight:600;margin-bottom:4px}\n.ov3476 svg{width:100%;height:auto;display:block}\n.ov3476 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3476 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3476 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3476 .p{fill:var(--primary)}\n.ov3476 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3476 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3476 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3476 .pl{animation:ov3476-pl 2.4s ease-in-out infinite}\n@keyframes ov3476-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3476 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Task assignment profit"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={60.0} y={18} style={{fontWeight:600}}>{"task"}</text>
        <text className="t" x={160.0} y={18} style={{fontWeight:600}}>{"worker"}</text>
        <text className="t" x={260.0} y={18} style={{fontWeight:600}}>{"profit"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={60.0} y={42.0} style={{fontSize:"11px"}}>{"T1"}</text>
        <text className="bt" x={160.0} y={42.0} style={{fontSize:"11px"}}>{"W2"}</text>
        <text className="bt" x={260.0} y={42.0} style={{fontSize:"11px"}}>{"5"}</text>
        <rect className="p pl" x={6} y={54.0} width={308} height={24.0} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={60.0} y={70.0} style={{fontSize:"11px"}}>{"T2"}</text>
        <text className="bt" x={160.0} y={70.0} style={{fontSize:"11px"}}>{"W1"}</text>
        <text className="bt" x={260.0} y={70.0} style={{fontSize:"11px"}}>{"3"}</text>
      </svg>
      <p className="cap">{"Match tasks to skilled workers"}</p>
    </div>
  )
}
