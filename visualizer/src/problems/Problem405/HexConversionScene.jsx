// Unique scene for Convert to Hex: the 32-bit pattern in eight nibbles, the nibble being
// taken now, and the digits collected so far (least significant first, reversed at the end).
// It reads only run and step; the bit pattern is recomputed from step.value.
const DIGITS = '0123456789abcdef'

export default function HexConversionScene({ run, step }) {
  const num = run.input
  const unsigned = num < 0 ? num + 2 ** 32 : num
  const bits = unsigned.toString(2).padStart(32, '0')
  const nibbleCount = 8
  const working = step.value ?? 0
  const workingUnsigned = working < 0 ? working + 2 ** 32 : working
  const workingBits = workingUnsigned.toString(2).padStart(32, '0')
  const activeNibble = step.phase === 'digit' ? nibbleCount - 1 - (step.out.length - 1) : null
  const nibbles = Array.from({ length: nibbleCount }, (_, i) => bits.slice(i * 4, i * 4 + 4))

  return <div className="hex-scene">
    <section aria-label="Input">
      <h4>Number {num} as a 32-bit pattern {num < 0 ? '(two\'s complement)' : ''}</h4>
      <div className="hex-nibbles">
        {nibbles.map((nibble, index) => {
          const hexDigit = DIGITS[parseInt(nibble, 2)]
          return <span key={index} className={`hex-nibble${index === activeNibble ? ' hex-nibble--active' : ''}`} title={`nibble ${index}`}>
            <b>{nibble}</b><small>{hexDigit}</small>
          </span>
        })}
      </div>
      <p className="hex-note">The unsigned value is {unsigned}. The first hex digit comes from the rightmost nibble.</p>
    </section>

    <section aria-label="Working value">
      <h4>Working value: {working}</h4>
      <div className="hex-working">{workingBits.match(/.{1,4}/g).join(' ')}</div>
      <p className="hex-line">{step.message}</p>
    </section>

    <section aria-label="Digits collected">
      <h4>Digits collected (reversed at the end): {step.out.length === 0 ? 'none' : step.out.join('')}</h4>
      <div className="hex-digits">
        {step.out.length === 0 ? <span className="hex-empty">no digits yet</span>
          : step.out.map((digit, index) => <span key={index} className={index === step.out.length - 1 && step.phase === 'digit' ? 'hex-digit hex-digit--new' : 'hex-digit'}>{digit}</span>)}
      </div>
    </section>

    <style>{`
      .hex-scene{display:flex;flex-direction:column;gap:12px;font-size:13px}
      .hex-scene h4{margin:0 0 6px;font-size:12px}
      .hex-nibbles{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px}
      .hex-nibble{display:flex;flex-direction:column;align-items:center;padding:6px 2px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-family:monospace}
      .hex-nibble b{font-size:12px;color:var(--text)}
      .hex-nibble small{font-size:11px;color:#6d28d9;font-weight:700}
      .hex-nibble--active{border:2px solid #8b5cf6;background:#ede9fe;color:#0f172a;}
      .hex-working{padding:8px;border-radius:6px;background:var(--surface);font-family:monospace;word-break:break-all}
      .hex-note,.hex-line{margin:6px 0 0;color:var(--text-muted);font-size:12px}
      .hex-digits{display:flex;gap:6px;flex-wrap:wrap;min-height:32px;padding:6px;border-radius:6px;background:var(--surface)}
      .hex-digit{padding:4px 10px;border:1px solid #8b5cf6;border-radius:4px;background:#ede9fe;color:#5b21b6;font-family:monospace;font-weight:700}
      .hex-digit--new{border:2px solid #7c3aed;background:#ddd6fe;color:#0f172a;}
      .hex-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
