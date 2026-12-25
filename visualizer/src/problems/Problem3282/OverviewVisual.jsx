// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3282" role="img" aria-label={"Jump from first to last index. Each landing adds its value to the score"}>
      <style>{".ov3282{color:var(--text);font-size:13px;max-width:360px}\n.ov3282 .ttl{font-weight:600;margin-bottom:4px}\n.ov3282 svg{width:100%;height:auto;display:block}\n.ov3282 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3282 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3282 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3282 .p{fill:var(--primary)}\n.ov3282 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3282 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3282 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3282 .pl{animation:ov3282-pl 2.4s ease-in-out infinite}\n@keyframes ov3282-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3282 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Jump from first to last index"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={10.0} y={50} width={48.8} height={40} rx={6} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={34.4} y={75}>{"3"}</text>
        <line className="ln pl" x1={60.8} y1={70} x2={70.8} y2={70} style={{animationDelay:"0.2s"}} />
        <rect className="b pl" x={72.8} y={50} width={48.8} height={40} rx={6} style={{animationDelay:"0.4s"}} />
        <text className="bt" x={97.2} y={75}>{"-1"}</text>
        <line className="ln pl" x1={123.6} y1={70} x2={133.6} y2={70} style={{animationDelay:"0.6s"}} />
        <rect className="b pl" x={135.6} y={50} width={48.8} height={40} rx={6} style={{animationDelay:"0.8s"}} />
        <text className="bt" x={160.0} y={75}>{"4"}</text>
        <line className="ln pl" x1={186.4} y1={70} x2={196.4} y2={70} style={{animationDelay:"1.0s"}} />
        <rect className="b pl" x={198.4} y={50} width={48.8} height={40} rx={6} style={{animationDelay:"1.2s"}} />
        <text className="bt" x={222.8} y={75}>{"2"}</text>
        <line className="ln pl" x1={249.2} y1={70} x2={259.2} y2={70} style={{animationDelay:"1.4s"}} />
        <rect className="b pl" x={261.2} y={50} width={48.8} height={40} rx={6} style={{animationDelay:"1.6s"}} />
        <text className="bt" x={285.6} y={75}>{"5"}</text>
        <text className="t" x={160} y={125}>{"start"}</text>
      </svg>
      <p className="cap">{"Each landing adds its value to the score"}</p>
    </div>
  )
}
