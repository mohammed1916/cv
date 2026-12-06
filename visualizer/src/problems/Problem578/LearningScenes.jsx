// Guided-story scenes for Problem 578. Every beat is drawn from a real trace frame in algorithm.js.
// Narration here is independently written; it does not reproduce any statement text or examples.

const PHASE_NOTE = {
  load_questions: 'Each question carries its own submission count, and that count is the rate denominator.',
  load_answers: 'Rows that are not accepted never touch a count, so they cannot raise a rate.',
  join_data: 'The join matches accepted rows by question id. A question with no matches simply counts zero.',
  aggregate: 'The count is the number of joined rows, so every question is tallied the same way.',
  calculate_rate: 'A zero denominator is handled before the division, so it never produces a crash or a fake rate.',
  find_highest: 'The running best is replaced only when the new rate is strictly larger, or equal with a smaller id.',
  done: 'Once every question has been compared, the best one is the answer, or null when the table is empty.',
}

// Scene id -> the trace phases it narrates. Scenes that match no phase fall back to the whole trace.
const PHASES_OF_SCENE = {
  'load-questions': ['load_questions'],
  'load-answers': ['load_answers'],
  'join-and-count': ['join_data', 'aggregate'],
  'rate': ['calculate_rate'],
  'compare-best': ['find_highest'],
  'result': ['done'],
}

function phasesFor(scene) {
  if (PHASES_OF_SCENE[scene?.id]) return PHASES_OF_SCENE[scene.id]
  if (scene?.phase) return [scene.phase]
  return null
}

function beatTitle(scene, frame) {
  return scene?.title ?? frame?.phase ?? 'Step'
}

function narrate(frame) {
  const note = PHASE_NOTE[frame.phase] ?? ''
  return [frame.why, frame.message, note].filter(Boolean).join(' ')
}

// One beat per trace frame in the scene's phases. A run that is missing yields no beats.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) return []
  const phases = phasesFor(scene)
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  if (frames.length === 0) {
    return [{ title: beatTitle(scene), narration: 'This scene has no operation for the current input.', frame: null }]
  }
  return frames.map(frame => ({ title: beatTitle(scene, frame), narration: narrate(frame), frame }))
}

// Question table: each row shows submissions, accepted count, and rate once it is known.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1) ?? null
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  const questions = run?.input?.questions ?? []
  const rowsById = new Map((frame.rows ?? []).map(row => [row.questionId, row]))
  const best = frame.best ?? null
  const showRates = ['calculate_rate', 'find_highest', 'done'].includes(frame.phase)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <table aria-label="Question rates" style={{ borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ textAlign: 'left' }}>
            <th style={{ padding: '4px 8px' }}>id</th>
            <th style={{ padding: '4px 8px' }}>submissions</th>
            <th style={{ padding: '4px 8px' }}>accepted</th>
            <th style={{ padding: '4px 8px' }}>rate</th>
          </tr>
        </thead>
        <tbody>
          {questions.map(question => {
            const row = rowsById.get(question.id)
            const isCurrent = frame.questionId === question.id
            const isBest = best && best.questionId === question.id
            const rate = showRates && row ? row.rate : '…'
            return (
              <tr key={question.id} style={{ background: isBest ? 'rgba(34,197,94,0.18)' : isCurrent ? 'rgba(56,189,248,0.18)' : 'transparent' }}>
                <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{question.id}</td>
                <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{question.submissions}</td>
                <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{row ? row.accepted : '…'}</td>
                <td style={{ padding: '4px 8px', fontFamily: 'monospace' }}>{rate}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {frame.compare && (
        <p role="status">
          {frame.compare.left.label} {frame.compare.op} {frame.compare.right.label}: {frame.compare.verdict}
        </p>
      )}
      {frame.phase === 'done' && (
        <p role="status"><strong>Answer: {frame.result === null ? 'null' : frame.result}</strong></p>
      )}
    </div>
  )
}
