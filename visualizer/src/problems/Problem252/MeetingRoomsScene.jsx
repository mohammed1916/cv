// Unique scene for Problem 252: meetings sorted by start, drawn on one time axis, with the
// neighbouring pair being compared and any conflict highlighted. It reads only the frame it is given.
export default function MeetingRoomsScene({ run, step }) {
  const maxEnd = Math.max(1, ...run.input.map(([, end]) => end))
  const pct = time => `${(time / maxEnd) * 100}%`
  const verdictText = step.verdict === null ? 'not decided yet' : step.verdict ? 'yes, every meeting fits' : 'no, two meetings overlap'
  return <div className="mr-scene">
    <section aria-label="Meetings sorted by start">
      <h4>Meetings sorted by start time</h4>
      {step.sorted.length === 0 ? <p className="mr-muted">No meetings, so nothing overlaps.</p> : step.sorted.map(([start, end], i) => {
        const previous = step.index !== null && i === step.index - 1
        const current = step.index !== null && i === step.index
        const conflict = step.phase === 'conflict' && (previous || current)
        const cls = `mr-row${conflict ? ' mr-row--conflict' : previous || current ? ' mr-row--active' : ''}`
        return <div key={`${start}-${end}-${i}`} className={cls}>
          <span className="mr-label">{start}–{end}</span>
          <div className="mr-track"><div className="mr-bar" style={{ left: pct(start), width: `${((end - start) / maxEnd) * 100}%` }} /></div>
        </div>
      })}
      <div className="mr-axis"><span>0</span><span>{maxEnd}</span></div>
    </section>
    <p className="mr-verdict">Can attend all: <strong>{verdictText}</strong></p>
    <p className="mr-legend">Blue rows: the pair being compared. Red rows: the conflicting pair.</p>
    <style>{`
      .mr-scene{display:flex;flex-direction:column;gap:10px}
      .mr-scene h4{margin:0 0 6px;font-size:12px}
      .mr-muted,.mr-legend{color:var(--text-muted);font-size:12px;margin:0}
      .mr-row{display:flex;gap:8px;align-items:center;padding:4px 6px;border-radius:6px;border:1px solid transparent;margin-bottom:4px}
      .mr-row--active{border-color:#06b6d4;background:#ecfeff;color:#0f172a;}
      .mr-row--conflict{border-color:#dc2626;background:#fef2f2;color:#0f172a;}
      .mr-label{width:72px;font-size:12px;font-family:monospace}
      .mr-track{position:relative;flex:1;height:16px;background:#f3f4f6;border-radius:4px;color:#0f172a;}
      .mr-bar{position:absolute;top:0;bottom:0;background:#06b6d4;border-radius:4px;min-width:4px}
      .mr-row--conflict .mr-bar{background:#dc2626}
      .mr-axis{display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-left:80px}
      .mr-verdict{margin:0;font-size:13px}
    `}</style>
  </div>
}
