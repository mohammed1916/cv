// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace state.
import { edgeExamples, solveExample, getLearningSteps } from './learningSteps.js'
import { CASES, FLOW } from './learningSteps.js'
import { formatInput } from './flow.js'
import { teachingDefinition } from './teaching'
import { FullJumpWindow } from './JumpWindowView.jsx'
import { CaseScene } from '../../components/shared/CaseScene'
export { getLearningSteps }

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

const EXAMPLE_FOR = {
  'edge-last-blocked': edgeExamples.lastBlocked,
  'edge-empty-window': edgeExamples.emptyWindow,
  'edge-fixed-distance': edgeExamples.fixedDistance,
  'edge-expired-launch': edgeExamples.expiredLaunch,
  'edge-two-cells': edgeExamples.twoCells,
  'edge-no-open-landing': edgeExamples.noOpenLanding,
}

// Shows a string as cells with its minimum and maximum jump, and the reference answer.
function ExampleCells({ example }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example cells">
      {[...example.s].map((ch, k) => <span key={k} style={{ ...chip, borderColor: ch === '1' ? 'var(--primary)' : 'var(--border)' }}>{k}:{ch}</span>)}
    </div>
    <small>minJump {example.minJump} · maxJump {example.maxJump}</small>
    <output aria-label="Answer for this example">{`Answer: ${solveExample(example) ? 'true' : 'false'}`}</output>
  </div>
}

// Implementation beat: the destination, its legal window and the running count after this operation.
function StepState({ step }) {
  const w = step.jumpWindow ?? {}
  const range = w.earliest === null || w.earliest === undefined ? 'empty' : `[${w.earliest}..${w.latest}]`
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>destination {w.destination} · window {range} · count {w.count ?? 'not updated'}</small>
    <div style={row} aria-label="Reachable flags">
      {[...(step.sequence ?? '')].map((_, k) => <span key={k} style={chip}>{k}:{w.reachable?.[k] ? 'R' : '·'}</span>)}
    </div>
  </div>
}

export default function LearningScenes({ scene, beat, seekBeat }) {
  const item = CASES.find(entry => entry.id === scene.id)
  if (item) return <CaseScene definition={teachingDefinition} cases={CASES} item={item} flow={FLOW} formatInput={formatInput}
    renderState={step => <FullJumpWindow step={step} />} seekBeat={seekBeat} />
  if (beat?.step) return <StepState step={beat.step} />
  if (EXAMPLE_FOR[scene.id]) return <ExampleCells example={EXAMPLE_FOR[scene.id]} />
  if (scene.id === 'walkthrough') return null
  return null
}
