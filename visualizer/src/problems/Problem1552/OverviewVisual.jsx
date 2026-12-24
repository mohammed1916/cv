// Overview visual: magnetic force. Balls on a line, a candidate gap, greedy placement. Own wording.
const P = 'p1552'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:400px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const x = p => 30 + (p - 1) * 50
const STEPS = [
  'Sorted positions sit on a line. Find the largest gap that still fits every ball.',
  'Try gap d = 3. Place the first ball at the leftmost position.',
  'The next ball must be at least 3 away, so it lands at 4, then the next lands at 7.',
  'Three balls fit with gap 3, so a bigger gap may fit. Search higher.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 120" role="img" aria-label="Balls at positions 1, 2, 3, 4 and 7 with greedy placement at gap 3">
          <line x1="20" y1="50" x2="360" y2="50" stroke="var(--border)" strokeWidth="2" />
          {[1, 2, 3, 4, 7].map(p => (
            <g key={p}>
              <circle cx={x(p)} cy="50" r="7" fill="var(--surface2)" stroke="var(--border)" />
              <text x={x(p)} y="78" textAnchor="middle" fontSize="11" fill="var(--text-dim)">{p}</text>
            </g>
          ))}
          <circle className={`${P}-hl`} style={at(1)} cx={x(1)} cy="50" r="11" fill="var(--primary)" />
          <g className={`${P}-hl`} style={at(2)}>
            <circle cx={x(4)} cy="50" r="11" fill="var(--primary)" />
            <circle cx={x(7)} cy="50" r="11" fill="var(--primary)" />
            <text x={x(2.5)} y="22" textAnchor="middle" fontSize="11" fill="var(--primary)">gap 3</text>
          </g>
          <g className={`${P}-hl`} style={at(3)}>
            <text x="190" y="108" textAnchor="middle" fontSize="12" fill="var(--text)">3 balls fit: raise the bound</text>
          </g>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the largest gap at which all m balls still fit.</div>
      </div>
    </>
  )
}
