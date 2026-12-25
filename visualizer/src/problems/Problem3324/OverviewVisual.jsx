// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3324" role="img" aria-label={"Screen strings while typing. Show each string the key presses produce"}>
      <style>{".ov3324{color:var(--text);font-size:13px;max-width:360px}\n.ov3324 .ttl{font-weight:600;margin-bottom:4px}\n.ov3324 svg{width:100%;height:auto;display:block}\n.ov3324 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3324 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3324 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3324 .p{fill:var(--primary)}\n.ov3324 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3324 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3324 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3324 .pl{animation:ov3324-pl 2.4s ease-in-out infinite}\n@keyframes ov3324-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3324 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Screen strings while typing"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={50.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={82.0} y={75}>{"a"}</text>
        <line className="ln pl" x1={116.0} y1={70} x2={126.0} y2={70} style={{animationDelay:"0.2s"}} />
        <rect className="b pl" x={128.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.4s"}} />
        <text className="bt" x={160.0} y={75}>{"ab"}</text>
        <line className="ln pl" x1={194.0} y1={70} x2={204.0} y2={70} style={{animationDelay:"0.6s"}} />
        <rect className="b pl" x={206.0} y={50} width={64.0} height={40} rx={6} style={{animationDelay:"0.8s"}} />
        <text className="bt" x={238.0} y={75}>{"abc"}</text>
        <text className="t" x={160} y={125}>{"start"}</text>
      </svg>
      <p className="cap">{"Show each string the key presses produce"}</p>
    </div>
  )
}
