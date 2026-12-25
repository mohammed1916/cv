// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3410" role="img" aria-label={"Remove one value, then max sum. Delete all copies first"}>
      <style>{".ov3410{color:var(--text);font-size:13px;max-width:360px}\n.ov3410 .ttl{font-weight:600;margin-bottom:4px}\n.ov3410 svg{width:100%;height:auto;display:block}\n.ov3410 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3410 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3410 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3410 .p{fill:var(--primary)}\n.ov3410 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3410 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3410 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3410 .pl{animation:ov3410-pl 2.4s ease-in-out infinite}\n@keyframes ov3410-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3410 *{animation:none!important}}\n@keyframes ov3410-mv{0.00%{transform:translate(160.0px,0.0px)}35.00%{transform:translate(160.0px,0.0px)}50.00%{transform:translate(278.4px,0.0px)}85.00%{transform:translate(278.4px,0.0px)}100%{transform:translate(160.0px,0.0px)}}\n"}</style>
      <div className="ttl">{"Remove one value, then max sum"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={23.2} y={76.4} width={36.7} height={39.6} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={41.6} y={128}>{"3"}</text>
        <rect className="b pl" x={82.4} y={50.0} width={36.7} height={66.0} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={100.8} y={128}>{"-5"}</text>
        <rect className="b pl" x={141.6} y={63.2} width={36.7} height={52.8} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={160.0} y={128}>{"4"}</text>
        <rect className="b pl" x={200.8} y={50.0} width={36.7} height={66.0} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={219.2} y={128}>{"-5"}</text>
        <rect className="b pl" x={260.0} y={89.6} width={36.7} height={26.4} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={278.4} y={128}>{"2"}</text>
        <g style={{animation:"ov3410-mv 2.5s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(160.0,4)"} /></g>
      </svg>
      <p className="cap">{"Delete all copies first"}</p>
    </div>
  )
}
