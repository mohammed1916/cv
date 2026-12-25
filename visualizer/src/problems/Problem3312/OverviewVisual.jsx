// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3312" role="img" aria-label={"Sorted pairwise gcd values. Answer queries on the sorted list"}>
      <style>{".ov3312{color:var(--text);font-size:13px;max-width:360px}\n.ov3312 .ttl{font-weight:600;margin-bottom:4px}\n.ov3312 svg{width:100%;height:auto;display:block}\n.ov3312 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3312 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3312 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3312 .p{fill:var(--primary)}\n.ov3312 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3312 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3312 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3312 .pl{animation:ov3312-pl 2.4s ease-in-out infinite}\n@keyframes ov3312-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3312 *{animation:none!important}}\n@keyframes ov3312-mv{0.00%{transform:translate(36.7px,0.0px)}23.33%{transform:translate(36.7px,0.0px)}33.33%{transform:translate(135.3px,0.0px)}56.67%{transform:translate(135.3px,0.0px)}66.67%{transform:translate(234.0px,0.0px)}90.00%{transform:translate(234.0px,0.0px)}100%{transform:translate(36.7px,0.0px)}}\n"}</style>
      <div className="ttl">{"Sorted pairwise gcd values"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={21.4} y={99.5} width={30.6} height={16.5} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={36.7} y={128}>{"2"}</text>
        <rect className="b pl" x={70.7} y={91.2} width={30.6} height={24.8} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={86.0} y={128}>{"3"}</text>
        <rect className="b pl" x={120.0} y={83.0} width={30.6} height={33.0} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={135.3} y={128}>{"4"}</text>
        <rect className="b pl" x={169.4} y={66.5} width={30.6} height={49.5} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={184.7} y={128}>{"6"}</text>
        <rect className="b pl" x={218.7} y={66.5} width={30.6} height={49.5} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={234.0} y={128}>{"6"}</text>
        <rect className="b pl" x={268.0} y={50.0} width={30.6} height={66.0} rx={3} style={{animationDelay:"1.5s"}} />
        <text className="t" x={283.3} y={128}>{"8"}</text>
        <g style={{animation:"ov3312-mv 3.3s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(36.7,4)"} /></g>
      </svg>
      <p className="cap">{"Answer queries on the sorted list"}</p>
    </div>
  )
}
