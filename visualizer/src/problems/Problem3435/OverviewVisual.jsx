// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3435" role="img" aria-label={"Shortest supersequences of words. Count strings per letter"}>
      <style>{".ov3435{color:var(--text);font-size:13px;max-width:360px}\n.ov3435 .ttl{font-weight:600;margin-bottom:4px}\n.ov3435 svg{width:100%;height:auto;display:block}\n.ov3435 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3435 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3435 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3435 .p{fill:var(--primary)}\n.ov3435 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3435 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3435 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3435 .pl{animation:ov3435-pl 2.4s ease-in-out infinite}\n@keyframes ov3435-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3435 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Shortest supersequences of words"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={89.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={121.0} y={75}>{"ab"}</text>
        <line className="ln pl" x1={155.0} y1={70} x2={165.0} y2={70} style={{animationDelay:"0.2s"}} />
        <rect className="b pl" x={167.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.4s"}} />
        <text className="bt" x={199.0} y={75}>{"bc"}</text>
        <text className="t" x={160} y={125}>{"start"}</text>
      </svg>
      <p className="cap">{"Count strings per letter"}</p>
    </div>
  )
}
