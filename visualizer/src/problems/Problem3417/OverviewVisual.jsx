// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3417" role="img" aria-label={"Zigzag traversal with skips. Visit cells in zigzag order"}>
      <style>{".ov3417{color:var(--text);font-size:13px;max-width:360px}\n.ov3417 .ttl{font-weight:600;margin-bottom:4px}\n.ov3417 svg{width:100%;height:auto;display:block}\n.ov3417 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3417 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3417 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3417 .p{fill:var(--primary)}\n.ov3417 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3417 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3417 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3417 .pl{animation:ov3417-pl 2.4s ease-in-out infinite}\n@keyframes ov3417-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3417 *{animation:none!important}}\n@keyframes ov3417-dot{0.00%{transform:translate(118.0px,47.0px)}11.67%{transform:translate(118.0px,47.0px)}16.67%{transform:translate(146.0px,47.0px)}28.33%{transform:translate(146.0px,47.0px)}33.33%{transform:translate(174.0px,47.0px)}45.00%{transform:translate(174.0px,47.0px)}50.00%{transform:translate(174.0px,75.0px)}61.67%{transform:translate(174.0px,75.0px)}66.67%{transform:translate(146.0px,75.0px)}78.33%{transform:translate(146.0px,75.0px)}83.33%{transform:translate(146.0px,103.0px)}95.00%{transform:translate(146.0px,103.0px)}100%{transform:translate(118.0px,47.0px)}}\n"}</style>
      <div className="ttl">{"Zigzag traversal with skips"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={104.0} y={33.0} width={28} height={28} />
        <rect className="b" x={132.0} y={33.0} width={28} height={28} />
        <rect className="b" x={160.0} y={33.0} width={28} height={28} />
        <rect className="b" x={188.0} y={33.0} width={28} height={28} />
        <rect className="b" x={104.0} y={61.0} width={28} height={28} />
        <rect className="b" x={132.0} y={61.0} width={28} height={28} />
        <rect className="b" x={160.0} y={61.0} width={28} height={28} />
        <rect className="b" x={188.0} y={61.0} width={28} height={28} />
        <rect className="b" x={104.0} y={89.0} width={28} height={28} />
        <rect className="b" x={132.0} y={89.0} width={28} height={28} />
        <rect className="b" x={160.0} y={89.0} width={28} height={28} />
        <rect className="b" x={188.0} y={89.0} width={28} height={28} />
        <circle className="p pl" cx={146.0} cy={75.0} r={8} />
        <circle className="s" fill="none" r={7} style={{animation:"ov3417-dot 5.4s linear infinite"}} cx={0} cy={0} />
      </svg>
      <p className="cap">{"Visit cells in zigzag order"}</p>
    </div>
  )
}
