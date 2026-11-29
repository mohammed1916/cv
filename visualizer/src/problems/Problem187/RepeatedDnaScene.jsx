import { WINDOW } from './algorithm'

// Unique scene for Problem 187: the sequence with the sliding window, the windows seen so far
// and the repeated windows. It reads only the frame it is given.
export default function RepeatedDnaScene({ run, step }) {
  const letters = [...run.input]
  const inWindow = index => step.i >= 0 && step.i < letters.length && index >= step.i && index < step.i + WINDOW && step.window !== null
  return <div className="rdna-scene">
    <section aria-label="Sequence and window">
      <h4>Sequence, {WINDOW}-letter window</h4>
      <div className="rdna-strip">
        {letters.map((letter, index) => <span key={index}
          className={`rdna-letter${inWindow(index) ? ' rdna-letter--window' : ''}`}>{letter}</span>)}
      </div>
      <p className="rdna-current">{step.window ? <>Window {step.i}: <strong>{step.window}</strong></> : 'No window selected.'}</p>
    </section>
    <section aria-label="Seen windows">
      <h4>Seen windows ({step.seen.length})</h4>
      <div className="rdna-chips">
        {step.seen.length === 0 ? <span className="rdna-empty">none yet</span>
          : step.seen.map(window => <span key={window}
            className={`rdna-chip${window === step.window ? ' rdna-chip--current' : ''}`}>{window}</span>)}
      </div>
    </section>
    <section aria-label="Repeated windows">
      <h4>Repeated ({step.repeated.length} of {run.result.length})</h4>
      <div className="rdna-chips">
        {step.repeated.length === 0 ? <span className="rdna-empty">none yet</span>
          : step.repeated.map(window => <span key={window} className="rdna-repeat">{window}</span>)}
      </div>
    </section>
    <style>{`
      .rdna-scene{display:flex;flex-direction:column;gap:12px}
      .rdna-scene h4{margin:0 0 6px;font-size:12px}
      .rdna-strip{display:flex;flex-wrap:wrap;gap:2px;font-family:ui-monospace,monospace}
      .rdna-letter{padding:2px 3px;border-radius:3px;font-size:13px;background:var(--surface);border:1px solid var(--border)}
      .rdna-letter--window{background:#dbeafe;border-color:#0ea5e9;font-weight:700;color:#0f172a;}
      .rdna-current{margin:6px 0 0;font-size:12px}
      .rdna-chips{display:flex;gap:6px;flex-wrap:wrap;min-height:26px}
      .rdna-chip,.rdna-repeat{padding:3px 6px;border-radius:4px;font-family:ui-monospace,monospace;font-size:12px}
      .rdna-chip{border:1px solid var(--border)}
      .rdna-chip--current{border:2px solid #0ea5e9;background:#dbeafe;color:#0f172a;}
      .rdna-repeat{border:1px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:700}
      .rdna-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
