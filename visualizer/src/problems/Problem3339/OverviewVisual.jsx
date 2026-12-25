// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3339" role="img" aria-label={"Exactly k even adjacent pairs. Count arrays with a DP over positions"}>
      <style>{".ov3339{color:var(--text);font-size:13px;max-width:360px}\n.ov3339 .ttl{font-weight:600;margin-bottom:4px}\n.ov3339 svg{width:100%;height:auto;display:block}\n.ov3339 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3339 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3339 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3339 .p{fill:var(--primary)}\n.ov3339 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3339 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3339 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3339 .pl{animation:ov3339-pl 2.4s ease-in-out infinite}\n@keyframes ov3339-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3339 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Exactly k even adjacent pairs"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={60} y={12} width={200} height={24} rx={12} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={160} y={28} style={{fontSize:"11px"}}>{"n positions"}</text>
        <rect className="b pl" x={60} y={44} width={200} height={24} rx={12} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={160} y={60} style={{fontSize:"11px"}}>{"m values"}</text>
        <rect className="b pl" x={60} y={76} width={200} height={24} rx={12} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={160} y={92} style={{fontSize:"11px"}}>{"k even pairs"}</text>
      </svg>
      <p className="cap">{"Count arrays with a DP over positions"}</p>
    </div>
  )
}
