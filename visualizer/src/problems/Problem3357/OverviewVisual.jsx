// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3357" role="img" aria-label={"Arrange values to shrink gaps. Minimise the largest neighbour gap"}>
      <style>{".ov3357{color:var(--text);font-size:13px;max-width:360px}\n.ov3357 .ttl{font-weight:600;margin-bottom:4px}\n.ov3357 svg{width:100%;height:auto;display:block}\n.ov3357 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3357 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3357 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3357 .p{fill:var(--primary)}\n.ov3357 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3357 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3357 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3357 .pl{animation:ov3357-pl 2.4s ease-in-out infinite}\n@keyframes ov3357-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3357 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Arrange values to shrink gaps"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={11.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={43.0} y={75}>{"1"}</text>
        <line className="ln pl" x1={77.0} y1={70} x2={87.0} y2={70} style={{animationDelay:"0.2s"}} />
        <rect className="b pl" x={89.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.4s"}} />
        <text className="bt" x={121.0} y={75}>{"4"}</text>
        <line className="ln pl" x1={155.0} y1={70} x2={165.0} y2={70} style={{animationDelay:"0.6s"}} />
        <rect className="b pl" x={167.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.8s"}} />
        <text className="bt" x={199.0} y={75}>{"6"}</text>
        <line className="ln pl" x1={233.0} y1={70} x2={243.0} y2={70} style={{animationDelay:"1.0s"}} />
        <rect className="b pl" x={245.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"1.2s"}} />
        <text className="bt" x={277.0} y={75}>{"9"}</text>
        <text className="t" x={160} y={125}>{"start"}</text>
      </svg>
      <p className="cap">{"Minimise the largest neighbour gap"}</p>
    </div>
  )
}
