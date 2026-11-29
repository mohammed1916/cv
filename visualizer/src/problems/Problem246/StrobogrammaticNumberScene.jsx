import { ROTATION } from './algorithm'

// Unique scene for Problem 246: the digit strip with the outer pointers and each digit's rotation.
// It reads only the frame it is given, so seeking backward needs no history.
export default function StrobogrammaticNumberScene({ run, step }) {
  const digits = [...run.input]
  const checked = new Set()
  if (step.left !== null) {
    for (let k = 0; k < digits.length; k++) {
      if (k < step.left || k > step.right) checked.add(k)
    }
  }
  return <div className="sn1-scene">
    <section aria-label="Digit strip">
      <h4>Digits, read from both ends</h4>
      <div className="sn1-strip">
        {digits.map((digit, index) => {
          const pointer = step.left === index ? 'left' : step.right === index ? 'right' : ''
          const rotation = ROTATION[digit] ?? 'none'
          const ends = step.left !== null && (index === step.left || index === step.right)
          return <div key={index} className={`sn1-column${pointer ? ' sn1-column--pointer' : ''}${checked.has(index) ? ' sn1-column--done' : ''}`}>
            <span className="sn1-pointer">{pointer}</span>
            <span className={`sn1-digit${ends ? ' sn1-digit--active' : ''}`}>{digit}</span>
            <small>rotates to {rotation}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Verdict">
      <p className="sn1-verdict" role="status">
        {step.phase === 'reject' ? 'Mismatch: not strobogrammatic.'
          : step.phase === 'done' ? `Result: ${step.ok ? 'strobogrammatic (true)' : 'not strobogrammatic (false)'}.`
          : step.ok === true ? 'Pair matches so far.' : 'Checking the outer pair.'}
      </p>
    </section>
    <style>{`
      .sn1-scene{display:flex;flex-direction:column;gap:12px}
      .sn1-scene h4{margin:0 0 6px;font-size:12px}
      .sn1-strip{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
      .sn1-column{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:4px;border-radius:6px;border:1px solid transparent;font-size:11px;color:var(--text-muted)}
      .sn1-column--pointer{border-color:#0ea5e9}
      .sn1-column--done{opacity:.55}
      .sn1-pointer{min-height:14px;font-weight:700;color:#0369a1}
      .sn1-digit{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:8px;background:var(--surface);border:1px solid var(--border);font-size:18px;font-weight:700;color:var(--text)}
      .sn1-digit--active{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .sn1-verdict{margin:0;font-size:13px;font-weight:700}
    `}</style>
  </div>
}
