// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3316" role="img" aria-label={"Keep the pattern as subsequence. Drop as many letters as safely possible"}>
      <style>{".ov3316{color:var(--text);font-size:13px;max-width:360px}\n.ov3316 .ttl{font-weight:600;margin-bottom:4px}\n.ov3316 svg{width:100%;height:auto;display:block}\n.ov3316 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3316 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3316 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3316 .p{fill:var(--primary)}\n.ov3316 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3316 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3316 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3316 .pl{animation:ov3316-pl 2.4s ease-in-out infinite}\n@keyframes ov3316-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3316 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Keep the pattern as subsequence"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={90.0} y={52} width={28.0} height={32} />
        <text className="bt" x={104.0} y={73}>{"a"}</text>
        <rect className="b" x={118.0} y={52} width={28.0} height={32} />
        <text className="bt" x={132.0} y={73}>{"b"}</text>
        <rect className="b" x={146.0} y={52} width={28.0} height={32} />
        <text className="bt" x={160.0} y={73}>{"c"}</text>
        <rect className="b" x={174.0} y={52} width={28.0} height={32} />
        <text className="bt" x={188.0} y={73}>{"b"}</text>
        <rect className="b" x={202.0} y={52} width={28.0} height={32} />
        <text className="bt" x={216.0} y={73}>{"d"}</text>
        <rect className="p pl" x={93.0} y={55} width={22.0} height={26} rx={3} />
        <rect className="p pl" x={149.0} y={55} width={22.0} height={26} rx={3} />
        <rect className="p pl" x={205.0} y={55} width={22.0} height={26} rx={3} />
      </svg>
      <p className="cap">{"Drop as many letters as safely possible"}</p>
    </div>
  )
}
