// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace state.
import { EXAMPLE_FOR, edgeExamples, listText } from './learningSteps'
import { buildTrace } from './algorithm'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

function Lists({ edges, lists }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>edges: {edges.map(([u, v]) => `${u}→${v}`).join('  ') || 'none'}</small>
    <table aria-label="Ancestor lists">
      <tbody>
        {lists.map((list, v) => <tr key={v}>
          <th scope="row">node {v}</th>
          <td style={chip}>{list.join(', ') || 'none'}</td>
        </tr>)}
      </tbody>
    </table>
  </div>
}

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>queue: {(step.queue ?? []).join(', ') || 'empty'}</small>
    <Lists edges={step.edges ?? []} lists={step.lists ?? []} />
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (beat?.step) return <StepState step={beat.step} />
  if (EXAMPLE_FOR[id]) {
    const input = edgeExamples[EXAMPLE_FOR[id]]
    const result = buildTrace(input).result
    return <>
      <p>Authored example for this edge case:</p>
      <Lists edges={input.edges} lists={result} />
    </>
  }
  if (id === 'edge-cycle-rejected') return <p role="note">A cycle is rejected by the input check, so no ancestor lists are produced.</p>
  if (id === 'expected-answer' && run?.result) return <output aria-label="Expected answer">{listText(run.result)}</output>
  if (id === 'input-output' && run?.input) return <Lists edges={run.input.edges} lists={run.result ?? []} />
  return null
}
