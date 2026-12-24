// Overview visual: compare each value with the one m places later and grow a run of matches. Own array [1,2,1,2,1,2].
const P = 'p1566'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:420px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const ARR = [1, 2, 1, 2, 1, 2]
const M = 2
const X = i => 30 + i * 60
const STEPS = [
  'Pattern length m = 2 repeated k = 3 times. Three copies back to back need 4 consecutive matches: (k - 1) times m.',
  'Compare each value with the one m = 2 places later. Positions 0 and 2 match, 1 and 3 match: the run grows.',
  'Positions 2 and 3 also match, so the run reaches 4 consecutive matches.',
  'Four matches mean a block of 3 copies of [1, 2] sits back to back. Answer: true.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 130" role="img" aria-label="Array 1 2 1 2 1 2 with pairs m places apart compared">
          {ARR.map((v, i) => (
            <g key={i}>
              <rect x={X(i) - 22} y="30" width="44" height="40" rx="6" fill="var(--surface2)" stroke="var(--border)" />
              <text x={X(i)} y="56" textAnchor="middle" fontSize="15" fill="var(--text)">{v}</text>
              <text x={X(i)} y="92" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{i}</text>
            </g>
          ))}
          {[0, 1, 2, 3].map(i => (
            <path key={i} className={`${P}-hl`} style={at(i < 2 ? 1 : i === 2 ? 2 : 3)} d={`M${X(i)} 20 Q${X(i) + M * 30} -6 ${X(i + M)} 20`} fill="none" stroke="var(--primary)" strokeWidth="2" />
          ))}
          <text x="190" y="120" textAnchor="middle" fontSize="11" fill="var(--text-dim)">arcs join values m = 2 apart that match</text>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: a run of matches long enough for k copies.</div>
      </div>
    </>
  )
}
