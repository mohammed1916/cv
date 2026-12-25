// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3365" role="img" aria-label={"Block moves rearrange substrings. Match the target string"}>
      <style>{".ov3365{color:var(--text);font-size:13px;max-width:360px}\n.ov3365 .ttl{font-weight:600;margin-bottom:4px}\n.ov3365 svg{width:100%;height:auto;display:block}\n.ov3365 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3365 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3365 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3365 .p{fill:var(--primary)}\n.ov3365 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3365 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3365 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3365 .pl{animation:ov3365-pl 2.4s ease-in-out infinite}\n@keyframes ov3365-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3365 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Block moves rearrange substrings"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={50.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={82.0} y={75}>{"ab"}</text>
        <line className="ln pl" x1={116.0} y1={70} x2={126.0} y2={70} style={{animationDelay:"0.2s"}} />
        <rect className="b pl" x={128.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.4s"}} />
        <text className="bt" x={160.0} y={75}>{"cd"}</text>
        <line className="ln pl" x1={194.0} y1={70} x2={204.0} y2={70} style={{animationDelay:"0.6s"}} />
        <rect className="b pl" x={206.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.8s"}} />
        <text className="bt" x={238.0} y={75}>{"ef"}</text>
        <text className="t" x={160} y={125}>{"start"}</text>
      </svg>
      <p className="cap">{"Match the target string"}</p>
    </div>
  )
}
