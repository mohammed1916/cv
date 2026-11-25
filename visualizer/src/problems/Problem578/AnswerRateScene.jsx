// Question table with accepted counts and rate bars, the running best, and the result.
// This is a procedural view of the query steps, not a database engine.

export default function AnswerRateScene({ run, step }) {
  const { questions, answers } = run.input
  const acceptedRows = answers.filter(answer => answer.is_accepted === 1).length
  const rowsById = new Map((step?.rows ?? []).map(row => [row.questionId, row]))
  const best = step?.best ?? null
  const phase = step?.phase
  const showRates = phase === 'calculate_rate' || phase === 'find_highest' || phase === 'done'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16, height: '100%', overflow: 'auto' }}>
      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
        {questions.length} question(s), {answers.length} answer row(s), {acceptedRows} accepted.
      </div>

      <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }} aria-label="Questions and answer rates">
        <thead>
          <tr style={{ textAlign: 'left' }}>
            <th style={{ padding: '4px 8px' }}>question id</th>
            <th style={{ padding: '4px 8px' }}>submissions</th>
            <th style={{ padding: '4px 8px' }}>accepted</th>
            <th style={{ padding: '4px 8px' }}>rate</th>
          </tr>
        </thead>
        <tbody>
          {questions.map(question => {
            const row = rowsById.get(question.id)
            const isCurrent = step?.questionId === question.id
            const isBest = best && best.questionId === question.id
            const accepted = row ? row.accepted : null
            const rate = showRates && row ? row.rate : null
            const width = rate === null ? 0 : Math.min(Number(rate), 1) * 100
            return (
              <tr key={question.id} style={{ background: isBest ? 'rgba(34,197,94,0.18)' : isCurrent ? 'rgba(56,189,248,0.18)' : 'transparent' }}>
                <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{question.id}</td>
                <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{question.submissions}</td>
                <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{accepted ?? '…'}</td>
                <td style={{ padding: '4px 8px', minWidth: 160 }}>
                  {rate === null ? '…' : (
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <div style={{ flex: 1, height: 8, borderRadius: 4, background: 'var(--surface2)', overflow: 'hidden' }} aria-hidden="true">
                        <div style={{ width: `${width}%`, height: '100%', background: isBest ? '#22c55e' : '#38bdf8' }} />
                      </div>
                      <span style={{ fontFamily: 'monospace' }}>{rate}</span>
                    </div>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div style={{ fontSize: 13, padding: 12, borderRadius: 6, background: 'var(--surface2)' }} aria-live="polite">
        {step?.message ?? 'Press Play to begin.'}
      </div>
      {phase === 'done' && (
        <div style={{ padding: 12, borderRadius: 6, border: '2px solid #22c55e', fontWeight: 700 }}>
          Result: {step.result === null ? 'null' : `question ${step.result}`}
        </div>
      )}
    </div>
  )
}
