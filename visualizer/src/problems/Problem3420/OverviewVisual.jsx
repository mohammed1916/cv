// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3420" role="img" aria-label={"Non-decreasing after k operations. Count valid windows"}>
      <style>{".ov3420{color:var(--text);font-size:13px;max-width:360px}\n.ov3420 .ttl{font-weight:600;margin-bottom:4px}\n.ov3420 svg{width:100%;height:auto;display:block}\n.ov3420 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3420 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3420 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3420 .p{fill:var(--primary)}\n.ov3420 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3420 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3420 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3420 .pl{animation:ov3420-pl 2.4s ease-in-out infinite}\n@keyframes ov3420-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3420 *{animation:none!important}}\n@keyframes ov3420-mv{0.00%{transform:translate(123.0px,0.0px)}23.33%{transform:translate(123.0px,0.0px)}33.33%{transform:translate(197.0px,0.0px)}56.67%{transform:translate(197.0px,0.0px)}66.67%{transform:translate(271.0px,0.0px)}90.00%{transform:translate(271.0px,0.0px)}100%{transform:translate(123.0px,0.0px)}}\n"}</style>
      <div className="ttl">{"Non-decreasing after k operations"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={26.1} y={66.5} width={45.9} height={49.5} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={49.0} y={128}>{"3"}</text>
        <rect className="b pl" x={100.1} y={99.5} width={45.9} height={16.5} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={123.0} y={128}>{"1"}</text>
        <rect className="b pl" x={174.1} y={50.0} width={45.9} height={66.0} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={197.0} y={128}>{"4"}</text>
        <rect className="b pl" x={248.1} y={50.0} width={45.9} height={66.0} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={271.0} y={128}>{"4"}</text>
        <g style={{animation:"ov3420-mv 3.3s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(123.0,4)"} /></g>
      </svg>
      <p className="cap">{"Count valid windows"}</p>
    </div>
  )
}
