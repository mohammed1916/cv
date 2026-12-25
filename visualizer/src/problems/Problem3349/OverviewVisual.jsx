// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3349" role="img" aria-label={"Two adjacent increasing runs. Check each pair of windows of length k"}>
      <style>{".ov3349{color:var(--text);font-size:13px;max-width:360px}\n.ov3349 .ttl{font-weight:600;margin-bottom:4px}\n.ov3349 svg{width:100%;height:auto;display:block}\n.ov3349 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3349 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3349 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3349 .p{fill:var(--primary)}\n.ov3349 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3349 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3349 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3349 .pl{animation:ov3349-pl 2.4s ease-in-out infinite}\n@keyframes ov3349-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3349 *{animation:none!important}}\n@keyframes ov3349-mv{0.00%{transform:translate(33.1px,0.0px)}35.00%{transform:translate(33.1px,0.0px)}50.00%{transform:translate(160.0px,0.0px)}85.00%{transform:translate(160.0px,0.0px)}100%{transform:translate(33.1px,0.0px)}}\n"}</style>
      <div className="ttl">{"Two adjacent increasing runs"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={20.0} y={99.5} width={26.2} height={16.5} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={33.1} y={128}>{"1"}</text>
        <rect className="b pl" x={62.3} y={83.0} width={26.2} height={33.0} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={75.4} y={128}>{"2"}</text>
        <rect className="b pl" x={104.6} y={66.5} width={26.2} height={49.5} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={117.7} y={128}>{"3"}</text>
        <rect className="b pl" x={146.9} y={99.5} width={26.2} height={16.5} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={160.0} y={128}>{"1"}</text>
        <rect className="b pl" x={189.2} y={83.0} width={26.2} height={33.0} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={202.3} y={128}>{"2"}</text>
        <rect className="b pl" x={231.5} y={66.5} width={26.2} height={49.5} rx={3} style={{animationDelay:"1.5s"}} />
        <text className="t" x={244.6} y={128}>{"3"}</text>
        <rect className="b pl" x={273.7} y={50.0} width={26.2} height={66.0} rx={3} style={{animationDelay:"1.8s"}} />
        <text className="t" x={286.9} y={128}>{"4"}</text>
        <g style={{animation:"ov3349-mv 2.5s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(33.1,4)"} /></g>
      </svg>
      <p className="cap">{"Check each pair of windows of length k"}</p>
    </div>
  )
}
