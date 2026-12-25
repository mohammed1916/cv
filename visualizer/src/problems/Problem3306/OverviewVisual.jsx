// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3306" role="img" aria-label={"Vowel window, longer text. Count windows with at least k consonants"}>
      <style>{".ov3306{color:var(--text);font-size:13px;max-width:360px}\n.ov3306 .ttl{font-weight:600;margin-bottom:4px}\n.ov3306 svg{width:100%;height:auto;display:block}\n.ov3306 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3306 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3306 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3306 .p{fill:var(--primary)}\n.ov3306 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3306 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3306 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3306 .pl{animation:ov3306-pl 2.4s ease-in-out infinite}\n@keyframes ov3306-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3306 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Vowel window, longer text"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={62.0} y={52} width={28.0} height={32} />
        <text className="bt" x={76.0} y={73}>{"a"}</text>
        <rect className="b" x={90.0} y={52} width={28.0} height={32} />
        <text className="bt" x={104.0} y={73}>{"e"}</text>
        <rect className="b" x={118.0} y={52} width={28.0} height={32} />
        <text className="bt" x={132.0} y={73}>{"i"}</text>
        <rect className="b" x={146.0} y={52} width={28.0} height={32} />
        <text className="bt" x={160.0} y={73}>{"x"}</text>
        <rect className="b" x={174.0} y={52} width={28.0} height={32} />
        <text className="bt" x={188.0} y={73}>{"o"}</text>
        <rect className="b" x={202.0} y={52} width={28.0} height={32} />
        <text className="bt" x={216.0} y={73}>{"u"}</text>
        <rect className="b" x={230.0} y={52} width={28.0} height={32} />
        <text className="bt" x={244.0} y={73}>{"b"}</text>
        <rect className="s pl" x={59.0} y={46} width={118.0} height={44} rx={5} style={{animationDelay:"0.0s"}} />
        <rect className="s pl" x={115.0} y={46} width={146.0} height={44} rx={5} style={{animationDelay:"0.8s"}} />
      </svg>
      <p className="cap">{"Count windows with at least k consonants"}</p>
    </div>
  )
}
