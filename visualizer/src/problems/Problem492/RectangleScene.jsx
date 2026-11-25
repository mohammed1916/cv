// Unique scene for Problem 492: the widths tried from floor(sqrt(area)) downward, each with its
// remainder, and the final rectangle drawn to scale once a width divides the area.
export default function RectangleScene({ run, step }) {
  const area = run.input
  const current = step.width
  const maxSide = Math.max(1, Math.floor(Math.sqrt(area)))
  const found = step.found && step.length !== null
  const [length, width] = found ? [step.length, step.width] : [null, null]
  // Scale the drawing so the longest side fits in about 220 pixels.
  const scale = found ? Math.min(220 / length, 220 / Math.max(1, width)) : 1

  return <div className="rc-scene">
    <p className="rc-note">Area {area}. Widths are tested from floor(sqrt({area})) = {maxSide} downward; the first width that divides the area gives the closest pair.</p>

    <section aria-label="Widths tried">
      <h4>Widths tried</h4>
      <div className="rc-chips">
        {step.tested.length === 0 && !found ? <span className="rc-empty">none yet</span> : null}
        {step.tested.map((entry, index) => <span key={`${index}-${entry.width}`}
          className={`rc-chip${entry.remainder === 0 ? ' rc-chip--fit' : ''}`}>
          w={entry.width}: {area} mod {entry.width} = {entry.remainder}
        </span>)}
        {!found && current !== null && <span className="rc-chip rc-chip--now">now testing w={current}</span>}
      </div>
    </section>

    <section aria-label="Rectangle">
      <h4>Rectangle</h4>
      {found
        ? <div className="rc-box" style={{ width: length * scale, height: width * scale }}
          role="img" aria-label={`Rectangle with length ${length} and width ${width}`}>
          <span>{length} x {width}</span>
        </div>
        : <p className="rc-note">Not drawn yet. The rectangle appears when a width divides the area.</p>}
    </section>

    <p className="rc-note">
      {found ? `Length - width = ${length - width}, the smallest difference for area ${area}.` : `Searching: width ${current ?? '-'}.`}
    </p>

    <style>{`
      .rc-scene{display:flex;flex-direction:column;gap:12px}
      .rc-scene h4{margin:0 0 6px;font-size:12px}
      .rc-chips{display:flex;gap:6px;flex-wrap:wrap}
      .rc-chip{padding:4px 8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);font-size:12px;font-family:monospace}
      .rc-chip--now{border-color:#0ea5e9;background:#e0f2fe;color:#0c4a6e}
      .rc-chip--fit{border-color:#16a34a;background:#dcfce7;color:#14532d;font-weight:700}
      .rc-box{display:flex;align-items:center;justify-content:center;border:3px solid #0891b2;background:#cffafe;color:#164e63;font-weight:700;border-radius:4px;min-width:24px;min-height:24px}
      .rc-note{margin:0;font-size:12px}
      .rc-empty{font-size:12px;opacity:.7}
    `}</style>
  </div>
}
