// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3412" role="img" aria-label={"Mirror letter scores. Pair each letter with its mirror"}>
      <style>{".ov3412{color:var(--text);font-size:13px;max-width:360px}\n.ov3412 .ttl{font-weight:600;margin-bottom:4px}\n.ov3412 svg{width:100%;height:auto;display:block}\n.ov3412 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3412 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3412 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3412 .p{fill:var(--primary)}\n.ov3412 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3412 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3412 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3412 .pl{animation:ov3412-pl 2.4s ease-in-out infinite}\n@keyframes ov3412-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3412 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Mirror letter scores"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={104.0} y={52} width={28.0} height={32} />
        <text className="bt" x={118.0} y={73}>{"a"}</text>
        <rect className="b" x={132.0} y={52} width={28.0} height={32} />
        <text className="bt" x={146.0} y={73}>{"b"}</text>
        <rect className="b" x={160.0} y={52} width={28.0} height={32} />
        <text className="bt" x={174.0} y={73}>{"y"}</text>
        <rect className="b" x={188.0} y={52} width={28.0} height={32} />
        <text className="bt" x={202.0} y={73}>{"z"}</text>
        <rect className="p pl" x={107.0} y={55} width={22.0} height={26} rx={3} />
        <rect className="p pl" x={135.0} y={55} width={22.0} height={26} rx={3} />
        <rect className="p pl" x={163.0} y={55} width={22.0} height={26} rx={3} />
        <rect className="p pl" x={191.0} y={55} width={22.0} height={26} rx={3} />
      </svg>
      <p className="cap">{"Pair each letter with its mirror"}</p>
    </div>
  )
}
