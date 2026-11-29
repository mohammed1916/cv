import { abbreviate } from './algorithm'

// Unique scene for Problem 527: each word split into kept prefix, omitted count and last letter,
// with clashing groups marked. It reads only the frame it is given.
export default function WordAbbreviationScene({ run, step }) {
  const clashIndices = new Set(step.groups.flat())
  const raised = new Set(step.raised)
  return <div className="wa-scene">
    <section aria-label="Words and prefix lengths">
      <h4>Round {step.round}: prefix length per word</h4>
      <table className="wa-table">
        <thead><tr><th>word</th><th>prefix k</th><th>abbreviation</th><th>status</th></tr></thead>
        <tbody>
          {run.input.map((word, index) => {
            const k = step.prefix[index]
            const value = step.values[index] ?? abbreviate(word, k)
            const kept = word.slice(0, k)
            const omitted = word.length - k - 1
            const isWhole = value === word
            const status = clashIndices.has(index) ? 'clash' : raised.has(index) ? 'lengthened' : isWhole ? 'kept whole' : 'unique'
            return <tr key={word} className={clashIndices.has(index) ? 'wa-row wa-row--clash' : 'wa-row'}>
              <td>{word}</td>
              <td>{Math.min(k, word.length)}</td>
              <td className="wa-code">
                {isWhole ? word : <>
                  <span className="wa-kept">{kept}</span><span className="wa-omit">{Math.max(omitted, 0)}</span><span className="wa-last">{word.at(-1)}</span>
                </>}
              </td>
              <td>{status}</td>
            </tr>
          })}
        </tbody>
      </table>
    </section>
    <p className="wa-summary" role="status">{step.message}</p>
    <style>{`
      .wa-scene{display:flex;flex-direction:column;gap:10px}
      .wa-scene h4{margin:0 0 6px;font-size:12px}
      .wa-table{border-collapse:collapse;font-size:13px;width:100%}
      .wa-table th,.wa-table td{padding:6px 8px;border-bottom:1px solid var(--border);text-align:left}
      .wa-code{font-family:monospace}
      .wa-kept{background:#dbeafe;color:#1e40af;padding:1px 3px;border-radius:3px;font-weight:700}
      .wa-omit{background:#f3f4f6;color:#111827;padding:1px 3px;border-radius:3px}
      .wa-last{background:#dcfce7;color:#166534;padding:1px 3px;border-radius:3px;font-weight:700}
      .wa-row--clash{background:#fef3c7;color:#0f172a;}
      .wa-summary{margin:0;font-size:13px;font-weight:600}
    `}</style>
  </div>
}
