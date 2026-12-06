// Scenes for the guided story. Edge and intuition scenes show a small index row; implementation scenes use the trace beat.
import { buildTrace } from './algorithm.js'
import { edgeExamples } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = (active, extra = {}) => ({
  fontFamily: 'monospace', padding: '4px 8px', minWidth: 44, textAlign: 'center',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)', borderRadius: 6,
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  color: 'var(--text)', ...extra,
})

// One box per index: even indices take five digits, odd indices take four.
function PositionRow({ n }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label={`Positions for length ${n}`}>
      {Array.from({ length: n }, (_, index) => <span key={index} style={chip(index % 2 === 0)}>
        <small>{index}</small><br />{index % 2 === 0 ? '5 even' : '4 prime'}
      </span>)}
    </div>
    <small style={{ color: 'var(--text-dim)' }}>Highlighted boxes are even indices (5 choices); the others are odd indices (4 choices).</small>
  </div>
}

const EDGE_N = {
  'edge-minimum': edgeExamples.minimum,
  'edge-two-positions': edgeExamples.twoPositions,
  'edge-odd-length': edgeExamples.odd,
  'edge-equal-parity': edgeExamples.equal,
  'edge-modulus': edgeExamples.modulus,
  'edge-largest': edgeExamples.largest,
}

// The exponent in binary, most significant bit on the left. The bit being tested this step is highlighted,
// and bits already shifted out are dimmed. The frame's `remaining` is the exponent before this step's shift,
// so its binary length locates the current bit inside the full string.
function BitLadder({ bits, remaining }) {
  if (!bits) return null
  const current = remaining === undefined || remaining === 0 ? -1 : remaining.toString(2).length - 1
  return <div aria-label="Exponent bits" style={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
    {[...bits].map((bit, index) => {
      const hot = index === current
      const used = current >= 0 && index > current
      return <span key={index} style={{ ...chip(hot), opacity: used ? 0.45 : 1, minWidth: 28 }}>
        <small>{index === bits.length - 1 ? 'LSB' : ''}</small>{bit}
      </span>
    })}
  </div>
}

function StepState({ step }) {
  const testing = step.remaining !== undefined
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <BitLadder bits={step.bits} remaining={step.remaining} />
    <div aria-label="Exponent state" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      {step.exponent !== undefined && step.exponent !== null ? <span style={chip(false)}>exponent {step.exponent}</span> : null}
      {testing ? <span style={chip(false)}>remaining {step.remaining}</span> : null}
      {step.base !== null && step.base !== undefined ? <span style={chip(false)}>square {step.base}</span> : null}
      <span style={chip(true)}>result {step.result ?? '-'}</span>
    </div>
    {step.bits ? <small style={{ color: 'var(--text-dim)' }}>{testing ? 'Test the low bit; if it is 1, multiply the result, then square the base and shift the exponent right.' : 'Start with result 1 and the base reduced modulo 1000000007.'}</small> : null}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a length n from 1 to 40. Output: how many digit strings of length n fit the parity rule, modulo 1000000007.</p>
    {run && <PositionRow n={run.input.n} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : '-'}</output>
  </>
  if (id in EDGE_N) return <>
    <PositionRow n={EDGE_N[id]} />
    <output aria-label="Answer for this example">{`Answer for length ${EDGE_N[id]}: ${buildTrace({ n: EDGE_N[id] }).result}`}</output>
    <p>{beat?.narration}</p>
  </>
  if (id === 'edge-zero-rejected' || id === 'edge-above-cap') return <p role="note">{beat?.narration}</p>
  if (id === 'positions-alternate') return <PositionRow n={6} />
  if (beat?.step) return <StepState step={beat.step} />
  return <p>{beat?.narration}</p>
}
