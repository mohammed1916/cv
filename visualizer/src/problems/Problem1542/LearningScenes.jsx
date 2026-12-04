// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

export { getLearningSteps }

const bits = mask => (mask ?? 0).toString(2).padStart(10, '0')

// The input digits, each with the parity mask of the prefix that ends at it.
function MaskStrip({ run }) {
  const prefixes = run.frames.filter(f => f.phase === 'prefix').map(f => f.snapshot.mask)
  return <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', fontFamily: 'monospace' }}>
    {[...run.input].map((ch, i) => <div key={i} className="guided-learning__piece">
      <div>{ch}</div><small>{bits(prefixes[i])}</small>
    </div>)}
  </div>
}

// An edge example: the digits and the parity count that decides each one.
function EdgeView({ example }) {
  const counts = {}
  for (const ch of example.input) counts[ch] = (counts[ch] ?? 0) + 1
  return <>
    <p>Example input: <code>{example.input}</code>, answer {example.answer}.</p>
    <ul>{Object.entries(counts).map(([digit, count]) =>
      <li key={digit}>{`Digit ${digit}: ${count} ${count % 2 ? 'odd' : 'even'}`}</li>)}</ul>
  </>
}

export default function LearningScenes({ scene, run }) {
  if (scene.id.startsWith('phase-')) {
    const beats = getLearningSteps({ scene, run })
    return <ol>{beats.map((beat, i) => <li key={i}>{beat.step ? `${beat.step.message}` : beat.narration}</li>)}</ol>
  }
  const example = EDGE_EXAMPLES.find(e => e.sceneId === scene.id)
  if (example) return <EdgeView example={example} />
  return <MaskStrip run={run} />
}
