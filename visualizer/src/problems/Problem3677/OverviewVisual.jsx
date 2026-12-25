// Overview visual for Problem 3677: a first half is mirrored into a palindrome; each bit length adds its valid halves to the total.
const GOAL = 'Add up the binary palindromes that are at most n'

export default function OverviewVisual() {
  return (
    <div className="ov3677" role="img" aria-label={GOAL}>
      <style>{`
.ov3677{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3677 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3677 .box{fill:var(--surface);stroke:var(--border)}
.ov3677 .half{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3677 .txt{font:600 15px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3677 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3677 .tot{font:600 13px monospace;fill:var(--primary);text-anchor:middle}
.ov3677 .mir{animation:ov3677-mir 8s ease-in-out infinite}
.ov3677 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3677 .goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ov3677-mir{0%,15%{opacity:0;transform:translateX(-14px)}35%,85%{opacity:1;transform:none}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3677 *{animation:none!important}.ov3677 .mir{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 140" aria-hidden="true">
        <text className="lbl" x="220" y="18">Half 10 is kept; its mirror 01 fills the other side</text>
        <rect className="half" x="150" y="36" width="56" height="44" rx="6" />
        <text className="txt" x="178" y="58">1 0</text>
        <g className="mir">
          <rect className="box" x="214" y="36" width="56" height="44" rx="6" />
          <text className="txt" x="242" y="58">0 1</text>
        </g>
        <text className="tot" x="220" y="108">Palindrome 1001 for length 4</text>
        <text className="lbl" x="220" y="128">each length adds its valid halves to the total</text>
      </svg>
      <div className="cap">Each first half is mirrored into a palindrome that must stay at most n.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
