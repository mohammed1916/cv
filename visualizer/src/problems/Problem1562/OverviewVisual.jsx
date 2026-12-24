// Overview visual: five cells switched on in a given order; the last step where a run of exactly m lit cells exists. Own order.
const P = 'p1562'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-on{animation:${P}-on 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-on{0%{opacity:.25}1%,98%{opacity:1}99%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-on{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
// Flip order by position: 3 at step 1, 5 at step 1, 1 at step 2, 2 at step 3. Position 4 is flipped last.
const FLIP = { 3: 1, 5: 1, 1: 2, 2: 3, 4: 3 }
const STEPS = [
  'Five cells start off. The group size m = 1 means we want a run of exactly one lit cell.',
  'Light cells 3 and 5: two runs of length 1, so two groups of size m exist.',
  'Light cell 1: three separate runs, and all three have length 1.',
  'Light cell 2: cells 1 to 3 form one run of 3. Only cell 5 is still a group of size 1, so this step still counts.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 340 100" role="img" aria-label="Five cells switched on in order 3, 5, 1, 2">
          {[1, 2, 3, 4, 5].map(p => (
            <g key={p} className={FLIP[p] ? `${P}-on` : undefined} style={FLIP[p] ? { animationDelay: `${3 * FLIP[p]}s` } : undefined}>
              <rect x={30 + (p - 1) * 58} y="25" width="46" height="46" rx="6" fill="var(--surface2)" stroke="var(--primary)" />
              <text x={53 + (p - 1) * 58} y="54" textAnchor="middle" fontSize="13" fill="var(--text)">{p}</text>
            </g>
          ))}
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the last step at which a run of exactly m lit cells still exists.</div>
      </div>
    </>
  )
}
