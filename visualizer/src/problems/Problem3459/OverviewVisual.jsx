// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3459" role="img" aria-label={"V-shaped diagonal walk. Turn at most once"}>
      <style>{".ov3459{color:var(--text);font-size:13px;max-width:360px}\n.ov3459 .ttl{font-weight:600;margin-bottom:4px}\n.ov3459 svg{width:100%;height:auto;display:block}\n.ov3459 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3459 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3459 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3459 .p{fill:var(--primary)}\n.ov3459 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3459 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3459 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3459 .pl{animation:ov3459-pl 2.4s ease-in-out infinite}\n@keyframes ov3459-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3459 *{animation:none!important}}\n@keyframes ov3459-dot{0.00%{transform:translate(118.0px,33.0px)}14.00%{transform:translate(118.0px,33.0px)}20.00%{transform:translate(146.0px,61.0px)}34.00%{transform:translate(146.0px,61.0px)}40.00%{transform:translate(174.0px,89.0px)}54.00%{transform:translate(174.0px,89.0px)}60.00%{transform:translate(202.0px,61.0px)}74.00%{transform:translate(202.0px,61.0px)}80.00%{transform:translate(174.0px,33.0px)}94.00%{transform:translate(174.0px,33.0px)}100%{transform:translate(118.0px,33.0px)}}\n"}</style>
      <div className="ttl">{"V-shaped diagonal walk"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={104.0} y={19.0} width={28} height={28} />
        <rect className="b" x={132.0} y={19.0} width={28} height={28} />
        <rect className="b" x={160.0} y={19.0} width={28} height={28} />
        <rect className="b" x={188.0} y={19.0} width={28} height={28} />
        <rect className="b" x={104.0} y={47.0} width={28} height={28} />
        <rect className="b" x={132.0} y={47.0} width={28} height={28} />
        <rect className="b" x={160.0} y={47.0} width={28} height={28} />
        <rect className="b" x={188.0} y={47.0} width={28} height={28} />
        <rect className="b" x={104.0} y={75.0} width={28} height={28} />
        <rect className="b" x={132.0} y={75.0} width={28} height={28} />
        <rect className="b" x={160.0} y={75.0} width={28} height={28} />
        <rect className="b" x={188.0} y={75.0} width={28} height={28} />
        <rect className="b" x={104.0} y={103.0} width={28} height={28} />
        <rect className="b" x={132.0} y={103.0} width={28} height={28} />
        <rect className="b" x={160.0} y={103.0} width={28} height={28} />
        <rect className="b" x={188.0} y={103.0} width={28} height={28} />
        <circle className="s" fill="none" r={7} style={{animation:"ov3459-dot 4.5s linear infinite"}} cx={0} cy={0} />
      </svg>
      <p className="cap">{"Turn at most once"}</p>
    </div>
  )
}
