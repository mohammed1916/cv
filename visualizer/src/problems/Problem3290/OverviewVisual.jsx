// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3290" role="img" aria-label={"Match two lists in index order. Multiply matched pairs for the best total"}>
      <style>{".ov3290{color:var(--text);font-size:13px;max-width:360px}\n.ov3290 .ttl{font-weight:600;margin-bottom:4px}\n.ov3290 svg{width:100%;height:auto;display:block}\n.ov3290 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3290 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3290 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3290 .p{fill:var(--primary)}\n.ov3290 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3290 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3290 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3290 .pl{animation:ov3290-pl 2.4s ease-in-out infinite}\n@keyframes ov3290-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3290 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Match two lists in index order"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <line className="ln pl" x1={92} y1={30.0} x2={228} y2={30.0} style={{animationDelay:"0.0s"}} />
        <line className="ln pl" x1={92} y1={80.0} x2={228} y2={80.0} style={{animationDelay:"0.5s"}} />
        <line className="ln pl" x1={92} y1={130.0} x2={228} y2={130.0} style={{animationDelay:"1.0s"}} />
        <circle className="b" cx={80} cy={30.0} r={13} />
        <text className="bt" x={80} y={34.0} style={{fontSize:"11px"}}>{"2"}</text>
        <circle className="b" cx={80} cy={80.0} r={13} />
        <text className="bt" x={80} y={84.0} style={{fontSize:"11px"}}>{"5"}</text>
        <circle className="b" cx={80} cy={130.0} r={13} />
        <text className="bt" x={80} y={134.0} style={{fontSize:"11px"}}>{"1"}</text>
        <circle className="b" cx={240} cy={30.0} r={13} />
        <text className="bt" x={240} y={34.0} style={{fontSize:"11px"}}>{"3"}</text>
        <circle className="b" cx={240} cy={80.0} r={13} />
        <text className="bt" x={240} y={84.0} style={{fontSize:"11px"}}>{"4"}</text>
        <circle className="b" cx={240} cy={130.0} r={13} />
        <text className="bt" x={240} y={134.0} style={{fontSize:"11px"}}>{"6"}</text>
      </svg>
      <p className="cap">{"Multiply matched pairs for the best total"}</p>
    </div>
  )
}
