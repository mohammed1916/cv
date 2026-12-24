import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, phases, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  question: "Find the last moment an ant falls off a plank when ants move in both directions.",
  intuition: 'Ants that turn around at a collision behave like ants that pass through each other, so the answer is the farthest any single ant has to walk to an end.',
  approaches: [
    { name: "Ants pass through each other", intuition: "Treat collisions as passing, so the answer is the furthest distance an ant must travel to an edge.", time: "O(n)", space: "O(1)" },
  ],
  number: '1503', phases, parse: parseInput, build: buildTrace, code, python,
  examples: [
    { label: 'Mixed sides', input: '{"length":10,"left":[1,4],"right":[6,9]}' },
    { label: 'Right side decides', input: '{"length":12,"left":[2],"right":[3,5]}' },
    { label: 'Only leftward', input: '{"length":7,"left":[0,5],"right":[]}' },
    { label: 'Empty plank', input: '{"length":3,"left":[],"right":[]}' },
    { label: 'Twenty-unit plank', input: '{"length":20,"left":[1,8],"right":[11,17,19]}' },
  ],
  inputLabel: 'Object with length, left and right (JSON)',
  url: 'https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/',
  complexity: 'O(n) time for the ants and O(1) extra space.',
}

const renderVisual = ({ run, step }) => {
      const s = step.snapshot
      const n = run.input.length
      const marks = Array.from({ length: n + 1 }, (_, i) => i)
      const valueAt = i => (run.input.left.includes(i) ? '←' : run.input.right.includes(i) ? '→' : '·')
      return <>
        <IndexedSequence label={`Plank positions 0 to ${n} (← walks left, → walks right)`} length={marks.length} valueAt={valueAt}
          active={s.current ?? -1} roleAt={i => (s.current === i ? (s.side === 'left' ? 'left ant' : 'right ant') : '')} />
        <StackLane title="Slowest time so far" items={[String(s.answer)]} />
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>Ants pass through:</strong> collisions only swap labels, so the time is decided by the ant that has the farthest to go in its direction.</p>
      <p>{step.message}</p>
    </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function PlankAntsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
