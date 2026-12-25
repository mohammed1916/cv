// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3285" role="img" aria-label={"Mountains above a threshold. Keep peaks whose neighbour is not stable"}>
      <style>{".ov3285{color:var(--text);font-size:13px;max-width:360px}\n.ov3285 .ttl{font-weight:600;margin-bottom:4px}\n.ov3285 svg{width:100%;height:auto;display:block}\n.ov3285 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3285 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3285 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3285 .p{fill:var(--primary)}\n.ov3285 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3285 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3285 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3285 .pl{animation:ov3285-pl 2.4s ease-in-out infinite}\n@keyframes ov3285-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3285 *{animation:none!important}}\n@keyframes ov3285-mv{0.00%{transform:translate(135.3px,0.0px)}35.00%{transform:translate(135.3px,0.0px)}50.00%{transform:translate(234.0px,0.0px)}85.00%{transform:translate(234.0px,0.0px)}100%{transform:translate(135.3px,0.0px)}}\n"}</style>
      <div className="ttl">{"Mountains above a threshold"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={21.4} y={74.8} width={30.6} height={41.2} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={36.7} y={128}>{"5"}</text>
        <rect className="b pl" x={70.7} y={107.8} width={30.6} height={8.2} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={86.0} y={128}>{"1"}</text>
        <rect className="b pl" x={120.0} y={58.2} width={30.6} height={57.8} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={135.3} y={128}>{"7"}</text>
        <rect className="b pl" x={169.4} y={91.2} width={30.6} height={24.8} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={184.7} y={128}>{"3"}</text>
        <rect className="b pl" x={218.7} y={50.0} width={30.6} height={66.0} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={234.0} y={128}>{"8"}</text>
        <rect className="b pl" x={268.0} y={99.5} width={30.6} height={16.5} rx={3} style={{animationDelay:"1.5s"}} />
        <text className="t" x={283.3} y={128}>{"2"}</text>
        <g style={{animation:"ov3285-mv 2.5s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(135.3,4)"} /></g>
      </svg>
      <p className="cap">{"Keep peaks whose neighbour is not stable"}</p>
    </div>
  )
}
