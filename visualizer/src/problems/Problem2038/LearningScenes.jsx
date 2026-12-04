// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps.js'
import { buildTrace } from './algorithm.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// A row of pieces, with the removable middle pieces of the example highlighted.
function PieceRow({ colors }) {
  const { frames } = buildTrace(colors)
  const removable = new Set()
  for (let i = 1; i + 1 < colors.length; i++) {
    if (colors[i - 1] === colors[i] && colors[i] === colors[i + 1]) removable.add(i)
  }
  const result = frames[frames.length - 1].snapshot
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Pieces" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {[...colors].map((c, i) => <span key={i} style={{ ...chip, border: removable.has(i) ? '2px solid var(--text)' : chip.border }}>{c}</span>)}
    </div>
    <small>Alice moves: {result.alice} · Bob moves: {result.bob}</small>
  </div>
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { colors, l, r, index, alice, bob } = step.snapshot
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Pieces" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {[...colors].map((c, i) => <span key={i} style={{ ...chip, border: i === index && index >= 0 ? '2px solid var(--text)' : chip.border, background: i >= l && i <= r && index >= 0 ? 'var(--surface)' : chip.background }}>{c}</span>)}
    </div>
    <small>Alice moves: {alice} · Bob moves: {bob}</small>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a line of A and B pieces, given as JSON. Output: true when Alice wins, otherwise false.</p>
    {run && <PieceRow colors={run.input} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
  </>
  if (id === 'removal-rule') return <>
    <p>A middle piece is removable when both neighbours have its colour. In this example the highlighted pieces are the removable ones.</p>
    <PieceRow colors={edgeExamples.longRun} />
  </>
  if (id === 'edge-single-piece') return <>
    <p>Example: one piece has no neighbours on both sides, so it can never be removed.</p>
    <PieceRow colors={edgeExamples.single} />
  </>
  if (id === 'edge-runs-of-two') return <>
    <p>Example: each run has length two, so every piece is an endpoint.</p>
    <PieceRow colors={edgeExamples.runsOfTwo} />
  </>
  if (id === 'edge-alternating') return <>
    <p>Example: the colours alternate, so no piece has two matching neighbours.</p>
    <PieceRow colors={edgeExamples.alternating} />
  </>
  if (id === 'edge-bob-ahead') return <>
    <p>Example: Bob’s run is longer, so he gets more removable pieces.</p>
    <PieceRow colors={edgeExamples.bobAhead} />
  </>
  if (id === 'edge-long-run') return <>
    <p>Example: one run of six gives its owner four moves.</p>
    <PieceRow colors={edgeExamples.longRun} />
  </>
  if (id === 'edge-tie-max-length') return <>
    <p>Example: the longest allowed line, split into two equal runs.</p>
    <PieceRow colors={edgeExamples.maxLength} />
  </>
  if (id === 'edge-empty') return <p role="note">An empty string is rejected by the input check. The answer needs at least one piece.</p>
  if (id === 'edge-invalid-letter') return <p role="note">Only A and B are accepted. Any other letter is rejected before the trace starts.</p>
  if (beat?.step) return <StepState step={beat.step} />
  if (beat?.narration) return <p role="status">{beat.narration}</p>
  return null
}
