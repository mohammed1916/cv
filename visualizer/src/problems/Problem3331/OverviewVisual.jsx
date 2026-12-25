// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3331" role="img" aria-label={"Re-parent to nearest same letter. Then count subtree sizes"}>
      <style>{".ov3331{color:var(--text);font-size:13px;max-width:360px}\n.ov3331 .ttl{font-weight:600;margin-bottom:4px}\n.ov3331 svg{width:100%;height:auto;display:block}\n.ov3331 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3331 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3331 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3331 .p{fill:var(--primary)}\n.ov3331 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3331 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3331 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3331 .pl{animation:ov3331-pl 2.4s ease-in-out infinite}\n@keyframes ov3331-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3331 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Re-parent to nearest same letter"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <line className="ln" x1={160.0} y1={26.0} x2={80.0} y2={68.0} />
        <line className="ln" x1={160.0} y1={26.0} x2={240.0} y2={68.0} />
        <line className="ln" x1={80.0} y1={68.0} x2={40.0} y2={110.0} />
        <line className="ln" x1={80.0} y1={68.0} x2={120.0} y2={110.0} />
        <line className="ln" x1={240.0} y1={68.0} x2={200.0} y2={110.0} />
        <circle className="b pl" cx={160.0} cy={26.0} r={12} style={{animationDelay:"0.00s"}} />
        <text className="bt" x={160.0} y={30.0} style={{fontSize:"10px"}}>{"A"}</text>
        <circle className="b pl" cx={80.0} cy={68.0} r={12} style={{animationDelay:"0.35s"}} />
        <text className="bt" x={80.0} y={72.0} style={{fontSize:"10px"}}>{"B"}</text>
        <circle className="b pl" cx={240.0} cy={68.0} r={12} style={{animationDelay:"0.70s"}} />
        <text className="bt" x={240.0} y={72.0} style={{fontSize:"10px"}}>{"C"}</text>
        <circle className="b pl" cx={40.0} cy={110.0} r={12} style={{animationDelay:"1.05s"}} />
        <text className="bt" x={40.0} y={114.0} style={{fontSize:"10px"}}>{"D"}</text>
        <circle className="b pl" cx={120.0} cy={110.0} r={12} style={{animationDelay:"1.40s"}} />
        <text className="bt" x={120.0} y={114.0} style={{fontSize:"10px"}}>{"E"}</text>
        <circle className="b pl" cx={200.0} cy={110.0} r={12} style={{animationDelay:"1.75s"}} />
        <text className="bt" x={200.0} y={114.0} style={{fontSize:"10px"}}>{"F"}</text>
      </svg>
      <p className="cap">{"Then count subtree sizes"}</p>
    </div>
  )
}
