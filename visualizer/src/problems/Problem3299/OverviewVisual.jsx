// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3299" role="img" aria-label={"Sum each consecutive run. Add the values of every run"}>
      <style>{".ov3299{color:var(--text);font-size:13px;max-width:360px}\n.ov3299 .ttl{font-weight:600;margin-bottom:4px}\n.ov3299 svg{width:100%;height:auto;display:block}\n.ov3299 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3299 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3299 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3299 .p{fill:var(--primary)}\n.ov3299 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3299 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3299 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3299 .pl{animation:ov3299-pl 2.4s ease-in-out infinite}\n@keyframes ov3299-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3299 *{animation:none!important}}\n@keyframes ov3299-mv{0.00%{transform:translate(41.6px,0.0px)}14.00%{transform:translate(41.6px,0.0px)}20.00%{transform:translate(100.8px,0.0px)}34.00%{transform:translate(100.8px,0.0px)}40.00%{transform:translate(160.0px,0.0px)}54.00%{transform:translate(160.0px,0.0px)}60.00%{transform:translate(219.2px,0.0px)}74.00%{transform:translate(219.2px,0.0px)}80.00%{transform:translate(278.4px,0.0px)}94.00%{transform:translate(278.4px,0.0px)}100%{transform:translate(41.6px,0.0px)}}\n"}</style>
      <div className="ttl">{"Sum each consecutive run"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={23.2} y={94.0} width={36.7} height={22.0} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={41.6} y={128}>{"1"}</text>
        <rect className="b pl" x={82.4} y={72.0} width={36.7} height={44.0} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={100.8} y={128}>{"2"}</text>
        <rect className="b pl" x={141.6} y={50.0} width={36.7} height={66.0} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={160.0} y={128}>{"3"}</text>
        <rect className="b pl" x={200.8} y={72.0} width={36.7} height={44.0} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={219.2} y={128}>{"2"}</text>
        <rect className="b pl" x={260.0} y={94.0} width={36.7} height={22.0} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={278.4} y={128}>{"1"}</text>
        <g style={{animation:"ov3299-mv 5.5s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(41.6,4)"} /></g>
      </svg>
      <p className="cap">{"Add the values of every run"}</p>
    </div>
  )
}
