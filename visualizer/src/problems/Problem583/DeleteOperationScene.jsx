import './DeleteOperationScene.css'

// LCS table view: both strings with the characters being compared, the DP table with the current cell,
// and the deletion count. Reads only the current frame (step) and the parsed run.
export default function DeleteOperationScene({ run, step }) {
  const s1 = run?.input?.s1 ?? ''
  const s2 = run?.input?.s2 ?? ''
  const dp = step?.dp ?? null
  const finalCell = step && (step.phase === 'compute_lcs' || step.phase === 'done')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 14, height: '100%', overflow: 'auto' }}>
      <div className="do-string-comparison">
        <div className="do-string-row">
          <div className="do-string-label">s1:</div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[...s1].map((char, index) => (
              <div key={`s1-${index}`} className={`do-char ${step?.i === index + 1 ? 'highlight' : ''}`}>{char}</div>
            ))}
          </div>
        </div>
        <div className="do-string-row">
          <div className="do-string-label">s2:</div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[...s2].map((char, index) => (
              <div key={`s2-${index}`} className={`do-char ${step?.j === index + 1 ? 'highlight' : ''}`}>{char}</div>
            ))}
          </div>
        </div>
        {step?.message && <div style={{ fontSize: 12 }}>{step.message}</div>}
      </div>

      {dp && (
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>DP table (LCS length of each prefix pair)</div>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ display: 'inline-block' }}>
              <div style={{ display: 'flex' }}>
                <div className="do-dp-cell header">ε</div>
                {[...s2].map((char, index) => <div key={`h-${index}`} className="do-dp-cell header">{char}</div>)}
              </div>
              {dp.map((row, i) => (
                <div key={`row-${i}`} style={{ display: 'flex' }}>
                  <div className="do-dp-cell header">{i === 0 ? 'ε' : s1[i - 1]}</div>
                  {row.map((value, j) => {
                    const isCurrent = step.i === i && step.j === j
                    const isTarget = finalCell && i === s1.length && j === s2.length
                    return (
                      <div key={`cell-${i}-${j}`} className={`do-dp-cell ${isCurrent ? 'current' : ''} ${isTarget ? 'lcs' : ''}`}>
                        {value}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {step?.lcs !== null && step?.lcs !== undefined && !step.done && (
        <div className="do-result" style={{ borderColor: '#22c55e', color: '#178740' }}>
          <div className="do-result-label">LCS length</div>
          <div className="do-result-value" style={{ color: '#178740' }}>{step.lcs}</div>
        </div>
      )}

      {step?.done && (
        <div className="do-result">
          <div className="do-result-label">Minimum deletions</div>
          <div className="do-result-value">{step.deletions}</div>
          <div className="do-result-desc">
            LCS length: {step.lcs}
            <br />
            {s1.length} + {s2.length} - 2 × {step.lcs} = {step.deletions}
          </div>
        </div>
      )}
    </div>
  )
}
