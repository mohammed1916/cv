// Overview visual: masked keys (one letter replaced by a star) that collide. Own wording.
const P = 'p1554'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:420px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const STEPS = [
  'Words of equal length. Each word is masked once per position: replace that letter with a star.',
  'Masking "cat" gives *at, c*t, ca*. Each key goes into a set as we go.',
  'Masking "bat" gives *at. It is already in the set, so "cat" and "bat" differ only in the first letter.',
  'A repeated key means a true answer. If no key repeats, the answer is false.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
const KEYS = ['*at', 'c*t', 'ca*', '*at']
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 120" role="img" aria-label="Masked keys for words cat and bat">
          <text x="20" y="28" fontSize="13" fill="var(--text)">cat</text>
          <text x="20" y="60" fontSize="13" fill="var(--text)">bat</text>
          {KEYS.map((key, k) => (
            <g key={k} className={`${P}-hl`} style={at(k)}>
              <rect x={110 + k * 66} y={k === 3 ? 74 : 14} width="56" height="26" rx="5" fill="var(--surface2)" stroke="var(--primary)" />
              <text x={138 + k * 66} y={k === 3 ? 92 : 32} textAnchor="middle" fontSize="12" fill="var(--text)">{key}</text>
            </g>
          ))}
          <text x="190" y="115" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the set of masked keys</text>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: find two words whose masked key matches.</div>
      </div>
    </>
  )
}
