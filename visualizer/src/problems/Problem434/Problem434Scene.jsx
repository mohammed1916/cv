// Unique scene for Problem 434: the character strip with each character marked as a space,
// a segment start, or inside a segment, with the scan pointer and the count. It reads only its frame.
export default function SegmentScanScene({ run, step }) {
  const s = run.input
  return <div className="sg-scene">
    <section aria-label="Character scan">
      <h4>Character scan</h4>
      {s.length === 0 ? <p className="sg-empty">Empty string: 0 segments.</p>
        : <div className="sg-chars">
          {[...s].map((ch, index) => {
            const mark = step.marks[index]
            const pointer = step.pointer === index
            return <div key={index} className={`sg-char${mark ? ` sg-char--${mark}` : ''}${pointer ? ' sg-char--pointer' : ''}`}>
              <span className="sg-glyph">{ch === ' ' ? '␣' : ch}</span>
              <span className="sg-index">{index}</span>
            </div>
          })}
        </div>}
      <div className="sg-legend">
        <span><i className="sg-swatch sg-char--start" /> segment start</span>
        <span><i className="sg-swatch sg-char--inside" /> inside segment</span>
        <span><i className="sg-swatch sg-char--space" /> space</span>
      </div>
    </section>
    <section aria-label="Counter">
      <h4>Counter</h4>
      <div className="sg-stats">
        <span className="sg-stat">count <strong>{step.count}</strong></span>
        <span className="sg-stat">i <strong>{step.pointer ?? '—'}</strong></span>
        <span className="sg-stat">starts found at {step.starts.length ? step.starts.join(', ') : 'none yet'}</span>
      </div>
    </section>
    {step.phase === 'done' && <section aria-label="Segments">
      <h4>Segments</h4>
      <div className="sg-words">{run.words.length ? run.words.map((word, index) => <span key={`${index}-${word}`} className="sg-word">{index + 1}. {word}</span>) : <span className="sg-empty">none</span>}</div>
    </section>}
    <style>{`
      .sg-scene{display:flex;flex-direction:column;gap:12px}
      .sg-scene h4{margin:0 0 6px;font-size:12px}
      .sg-chars{display:flex;flex-wrap:wrap;gap:3px}
      .sg-char{display:flex;flex-direction:column;align-items:center;min-width:22px;padding:4px 3px;border:1px solid var(--border);border-radius:4px;background:var(--surface)}
      .sg-glyph{font-family:monospace;font-size:13px;font-weight:700}
      .sg-index{font-size:9px;color:var(--text-muted)}
      .sg-char--start{background:#86efac;border-color:#16a34a;color:#0f172a;}
      .sg-char--inside{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .sg-char--space{background:#f3f4f6;border-style:dashed;color:#0f172a;}
      .sg-char--pointer{outline:2px solid #f59e0b;outline-offset:1px}
      .sg-legend{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;font-size:11px;color:var(--text-muted)}
      .sg-swatch{display:inline-block;width:10px;height:10px;border:1px solid var(--border);border-radius:2px;margin-right:3px;vertical-align:middle}
      .sg-stats{display:flex;gap:12px;flex-wrap:wrap;font-size:12px}
      .sg-stat strong{font-family:monospace}
      .sg-words{display:flex;gap:6px;flex-wrap:wrap}
      .sg-word{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;font-size:12px;color:#0f172a;}
      .sg-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
