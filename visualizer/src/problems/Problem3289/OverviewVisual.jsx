// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3289" role="img" aria-label={"Two values seen twice. Count each value across the list"}>
      <style>{".ov3289{color:var(--text);font-size:13px;max-width:360px}\n.ov3289 .ttl{font-weight:600;margin-bottom:4px}\n.ov3289 svg{width:100%;height:auto;display:block}\n.ov3289 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3289 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3289 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3289 .p{fill:var(--primary)}\n.ov3289 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3289 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3289 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3289 .pl{animation:ov3289-pl 2.4s ease-in-out infinite}\n@keyframes ov3289-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3289 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Two values seen twice"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <text className="t" x={85.0} y={18} style={{fontWeight:600}}>{"value"}</text>
        <text className="t" x={235.0} y={18} style={{fontWeight:600}}>{"count"}</text>
        <rect className="p pl" x={6} y={26.0} width={308} height={19.6} rx={4} opacity={0.18} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={85.0} y={39.8} style={{fontSize:"11px"}}>{"1"}</text>
        <text className="bt" x={235.0} y={39.8} style={{fontSize:"11px"}}>{"1"}</text>
        <rect className="p pl" x={6} y={49.6} width={308} height={19.6} rx={4} opacity={0.18} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={85.0} y={63.4} style={{fontSize:"11px"}}>{"2"}</text>
        <text className="bt" x={235.0} y={63.4} style={{fontSize:"11px"}}>{"2"}</text>
        <rect className="p pl" x={6} y={73.2} width={308} height={19.6} rx={4} opacity={0.18} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={85.0} y={87.0} style={{fontSize:"11px"}}>{"3"}</text>
        <text className="bt" x={235.0} y={87.0} style={{fontSize:"11px"}}>{"1"}</text>
        <rect className="p pl" x={6} y={96.8} width={308} height={19.6} rx={4} opacity={0.18} style={{animationDelay:"1.5s"}} />
        <text className="bt" x={85.0} y={110.6} style={{fontSize:"11px"}}>{"4"}</text>
        <text className="bt" x={235.0} y={110.6} style={{fontSize:"11px"}}>{"2"}</text>
        <rect className="p pl" x={6} y={120.4} width={308} height={19.6} rx={4} opacity={0.18} style={{animationDelay:"2.0s"}} />
        <text className="bt" x={85.0} y={134.2} style={{fontSize:"11px"}}>{"5"}</text>
        <text className="bt" x={235.0} y={134.2} style={{fontSize:"11px"}}>{"1"}</text>
      </svg>
      <p className="cap">{"Count each value across the list"}</p>
    </div>
  )
}
