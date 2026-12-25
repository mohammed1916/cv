// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3453" role="img" aria-label={"Split squares area in half. Find the horizontal line"}>
      <style>{".ov3453{color:var(--text);font-size:13px;max-width:360px}\n.ov3453 .ttl{font-weight:600;margin-bottom:4px}\n.ov3453 svg{width:100%;height:auto;display:block}\n.ov3453 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3453 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3453 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3453 .p{fill:var(--primary)}\n.ov3453 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3453 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3453 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3453 .pl{animation:ov3453-pl 2.4s ease-in-out infinite}\n@keyframes ov3453-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3453 *{animation:none!important}}\n@keyframes ov3453-cur{0%{transform:translate(0px,0px)}100%{transform:translate(292px,0px)}}\n"}</style>
      <div className="ttl">{"Split squares area in half"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="p pl" x={12.0} y={34} width={146.0} height={14} rx={4} style={{animationDelay:"0.0s"}} />
        <rect className="p pl" x={60.7} y={62} width={146.0} height={14} rx={4} style={{animationDelay:"0.4s"}} />
        <rect className="p pl" x={109.3} y={90} width={194.7} height={14} rx={4} style={{animationDelay:"0.8s"}} />
        <line className="ln" x1={12} y1={22} x2={304} y2={22} />
        <line className="p" x1={12} y1={24} x2={12} y2={138} strokeWidth={2} style={{animation:"ov3453-cur 5s linear infinite"}} />
      </svg>
      <p className="cap">{"Find the horizontal line"}</p>
    </div>
  )
}
