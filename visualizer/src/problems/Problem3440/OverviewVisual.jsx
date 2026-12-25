// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3440" role="img" aria-label={"Move one meeting. Widen the largest free stretch"}>
      <style>{".ov3440{color:var(--text);font-size:13px;max-width:360px}\n.ov3440 .ttl{font-weight:600;margin-bottom:4px}\n.ov3440 svg{width:100%;height:auto;display:block}\n.ov3440 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3440 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3440 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3440 .p{fill:var(--primary)}\n.ov3440 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3440 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3440 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3440 .pl{animation:ov3440-pl 2.4s ease-in-out infinite}\n@keyframes ov3440-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3440 *{animation:none!important}}\n@keyframes ov3440-cur{0%{transform:translate(0px,0px)}100%{transform:translate(292px,0px)}}\n"}</style>
      <div className="ttl">{"Move one meeting"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="p pl" x={12.0} y={34} width={58.4} height={14} rx={4} style={{animationDelay:"0.0s"}} />
        <rect className="p pl" x={158.0} y={62} width={58.4} height={14} rx={4} style={{animationDelay:"0.4s"}} />
        <rect className="p pl" x={274.8} y={90} width={29.2} height={14} rx={4} style={{animationDelay:"0.8s"}} />
        <line className="ln" x1={12} y1={22} x2={304} y2={22} />
        <line className="p" x1={12} y1={24} x2={12} y2={138} strokeWidth={2} style={{animation:"ov3440-cur 5s linear infinite"}} />
      </svg>
      <p className="cap">{"Widen the largest free stretch"}</p>
    </div>
  )
}
