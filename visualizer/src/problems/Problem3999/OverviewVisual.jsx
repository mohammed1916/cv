const CSS = `
.ov3999{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3999 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3999-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3999-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3999-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3999-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3999-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3999-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3999-s{opacity:0;animation:ov3999-w 16s infinite}
.ov3999-c0{animation-delay:0s}
.ov3999-c1{animation-delay:4s}
.ov3999-c2{animation-delay:8s}
.ov3999-c3{animation-delay:12s}
@keyframes ov3999-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3999 *{animation:none!important}.ov3999-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const words = ['abab', 'baba', 'cd']
  return (
    <figure className="ov3999" aria-label="Each word split into even and odd position letters, rotated to a canonical form, and words sharing a form grouped">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {words.map((w, i) => (
          <g key={w}>
            <rect className="ov3999-b" x={24} y={22 + i * 38} width={80} height={28} rx={6} />
            <text className="ov3999-t" x={64} y={36 + i * 38}>{w}</text>
            <text className="ov3999-d" x={150} y={36 + i * 38}>{i < 2 ? 'same group' : 'own group'}</text>
          </g>
        ))}
        <rect className="ov3999-hi ov3999-s ov3999-c1" x={130} y={22} width={100} height={66} rx={8} />
        <text className="ov3999-d ov3999-s ov3999-c2" x={160} y={116}>abab and baba share one canonical pair</text>
        <text className="ov3999-cap ov3999-s ov3999-c0" x={160} y={150}>Split each word into even and odd letters</text>
        <text className="ov3999-cap ov3999-s ov3999-c1" x={160} y={150}>Rotate each part to its smallest rotation</text>
        <text className="ov3999-cap ov3999-s ov3999-c2" x={160} y={150}>Equal canonical pairs form one group</text>
        <text className="ov3999-cap ov3999-s ov3999-c3 ov3999-e" x={160} y={172}>Goal: number of groups</text>
      </svg>
      <figcaption>Split each word into its even-position and odd-position letters, and rotate each part independently. Each word maps to a canonical pair of smallest rotations, and words sharing a pair form one group.</figcaption>
    </figure>
  )
}
