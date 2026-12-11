// Minimal visualizer wired to the shared workspace: algorithm parts, a definition and one scene.
import StepModeWorkspace from '../../components/shared/StepModeWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm'

// Phases name the kinds of step; every frame uses one of these ids.
const phases = [
  { id: 'start', label: 'Start', description: 'Take the first value as the best so far.' },
  { id: 'compare', label: 'Compare', description: 'Compare the next value with the best so far.' },
  { id: 'update', label: 'Update', description: 'The value is larger, so it becomes the best so far.' },
  { id: 'done', label: 'Done', description: 'Every value was compared: return the best.' },
]

// Pseudocode; each frame points at one line with activeLine (counted from 1).
const code = `best = values[0]
for i from 1 to n - 1:
  if values[i] > best:
    best = values[i]
return best`

function parseInput(text) {
  const values = String(text ?? '').split(',').map(part => part.trim()).filter(Boolean).map(Number)
  if (values.length === 0 || values.some(value => !Number.isFinite(value))) throw new Error('Enter numbers separated by commas.')
  return values
}

function buildTrace(values) {
  const frames = []
  let best = values[0]
  frames.push({ phase: 'start', activeLine: 1, message: `best = ${best}`, index: 0, best })
  for (let i = 1; i < values.length; i += 1) {
    frames.push({ phase: 'compare', activeLine: 3, message: `Is ${values[i]} > ${best}?`, index: i, best })
    if (values[i] > best) {
      best = values[i]
      frames.push({ phase: 'update', activeLine: 4, message: `best = ${best}`, index: i, best })
    }
  }
  frames.push({ phase: 'done', activeLine: 5, message: `The largest value is ${best}.`, index: -1, best })
  return { values, frames }
}

const algorithm = defineWorkspaceAlgorithm({ phases, code })

const definition = {
  ...algorithm,
  number: 'demo',
  parse: parseInput,
  build: values => assertWorkspaceRun(algorithm, buildTrace(values)),
  inputLabel: 'Numbers separated by commas',
  examples: [{ label: 'Mixed values', input: '4, 9, 2, 11, 7' }],
  question: 'Find the largest value in a list.',
  complexity: 'Time O(n): each value is compared once. Space O(1).',
}

function Scene({ run, step }) {
  return <IndexedSequence label="values" length={run.values.length} valueAt={i => run.values[i]}
    active={step.index} roleAt={i => (run.values[i] === step.best ? 'best' : '')} />
}

export default function RunningMaximumVisualizer() {
  return <StepModeWorkspace definition={definition} renderVisual={({ run, step }) => <Scene run={run} step={step} />} />
}
