// Overview visual for Problem 3790: track the remainder of the all-ones numbers 1, 11, 111, ... modulo k until one is divisible by k.
const GOAL = 'Track the remainder of 1, 11, 111, ... mod k until one divides evenly'

const K = 3

export default function OverviewVisual() {
  const seq = []
  let r = 0
  for (let i = 1; i <= 4; i++) {
    r = (r * 10 + 1) % K
    seq.push({ n: '1'.repeat(i), r })
  }
  return (
    <div className="ov3790" role="img" aria-label={GOAL}>
      <style>{`
.ov3790{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3790 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3790 .cell{fill:var(--surface);stroke:var(--border)}
.ov3790 .step{animation:ov3790-step 9s steps(1,end) infinite;opacity:.25}
.ov3790 .s1{animation-delay:0s}.ov3790 .s2{animation-delay:2s}.ov3790 .s3{animation-delay:4s}.ov3790 .s4{animation-delay:6s}
@keyframes ov3790-step{0%{opacity:.25}5%,20%{opacity:1}25%,100%{opacity:.25}}
.ov3790 .hit{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3790 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3790 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3790 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3790 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3790 *{animation:none!important}.ov3790 .step{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">k = {K}: remainders of 1, 11, 111, 1111 come from the previous one</text>
        {seq.map((s, i) => (
          <g key={s.n} className={`step s${i + 1}`}>
            <rect className={s.r === 0 ? 'hit' : 'cell'} x={30 + i * 100} y="36" width="84" height="36" rx="6" />
            <text className="txt" x={72 + i * 100} y="54">{s.n}</text>
            <text className="lbl" x={72 + i * 100} y="88">mod {s.r}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="116">111 has remainder 0, so it is the first all-ones number divisible by 3</text>
        <text className="lbl" x="220" y="138">Each step is one multiply-by-ten and add-one on the remainder</text>
      </svg>
      <div className="cap">Keep only the remainder: each new all-ones number is the last one times ten plus one, mod k.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
