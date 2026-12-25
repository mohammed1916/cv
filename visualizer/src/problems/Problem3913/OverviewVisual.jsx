const CSS = `
.ov3913{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3913 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3913-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3913-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3913-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3913-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3913-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3913-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3913-s{opacity:0;animation:ov3913-w 16s infinite}
.ov3913-c0{animation-delay:0s}
.ov3913-c1{animation-delay:4s}
.ov3913-c2{animation-delay:8s}
.ov3913-c3{animation-delay:12s}
@keyframes ov3913-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3913 *{animation:none!important}.ov3913-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['b', 'a', 'o', 'e', 'k', 'u']
  const vow = [false, true, true, true, false, true]
  return (
    <figure className="ov3913" aria-label="Vowel slots filled in frequency order while consonants stay fixed in place">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((ch, i) => (
          <g key={i}>
            <rect className={vow[i] ? 'ov3913-hi' : 'ov3913-b'} x={22 + i * 48} y={40} width={40} height={36} rx={6} />
            <text className="ov3913-t" x={42 + i * 48} y={58}>{ch}</text>
          </g>
        ))}
        <text className="ov3913-d ov3913-s ov3913-c1" x={160} y={96}>vowels: a, e, o, u counted by frequency</text>
        <text className="ov3913-d ov3913-s ov3913-c2" x={160} y={112}>fill the highlighted slots from the ranked list</text>
        <text className="ov3913-cap ov3913-s ov3913-c0" x={160} y={140}>Highlighted slots are the vowel positions</text>
        <text className="ov3913-cap ov3913-s ov3913-c1" x={160} y={140}>Rank vowels by count, then first occurrence</text>
        <text className="ov3913-cap ov3913-s ov3913-c2" x={160} y={140}>Consonants b, k stay where they are</text>
        <text className="ov3913-cap ov3913-s ov3913-c3 ov3913-e" x={160} y={140}>Goal: the string with vowels reordered, consonants fixed</text>
      </svg>
      <figcaption>Count vowels, rank them by frequency and first occurrence, then fill only the original vowel slots.</figcaption>
    </figure>
  )
}
