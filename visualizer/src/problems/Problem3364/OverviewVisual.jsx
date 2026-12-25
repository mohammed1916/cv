// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3364" role="img" aria-label={"Shortest positive-sum subarray. Scan windows inside the range"}>
      <style>{".ov3364{color:var(--text);font-size:13px;max-width:360px}\n.ov3364 .ttl{font-weight:600;margin-bottom:4px}\n.ov3364 svg{width:100%;height:auto;display:block}\n.ov3364 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3364 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3364 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3364 .p{fill:var(--primary)}\n.ov3364 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3364 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3364 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3364 .pl{animation:ov3364-pl 2.4s ease-in-out infinite}\n@keyframes ov3364-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3364 *{animation:none!important}}\n@keyframes ov3364-mv{0.00%{transform:translate(100.8px,0.0px)}23.33%{transform:translate(100.8px,0.0px)}33.33%{transform:translate(160.0px,0.0px)}56.67%{transform:translate(160.0px,0.0px)}66.67%{transform:translate(278.4px,0.0px)}90.00%{transform:translate(278.4px,0.0px)}100%{transform:translate(100.8px,0.0px)}}\n"}</style>
      <div className="ttl">{"Shortest positive-sum subarray"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={23.2} y={83.0} width={36.7} height={33.0} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={41.6} y={128}>{"-2"}</text>
        <rect className="b pl" x={82.4} y={66.5} width={36.7} height={49.5} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={100.8} y={128}>{"3"}</text>
        <rect className="b pl" x={141.6} y={99.5} width={36.7} height={16.5} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={160.0} y={128}>{"1"}</text>
        <rect className="b pl" x={200.8} y={99.5} width={36.7} height={16.5} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={219.2} y={128}>{"-1"}</text>
        <rect className="b pl" x={260.0} y={50.0} width={36.7} height={66.0} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={278.4} y={128}>{"4"}</text>
        <g style={{animation:"ov3364-mv 3.3s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(100.8,4)"} /></g>
      </svg>
      <p className="cap">{"Scan windows inside the range"}</p>
    </div>
  )
}
