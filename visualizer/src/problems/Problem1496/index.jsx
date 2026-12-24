import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EXAMPLES } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  question: "Decide whether a walk of unit moves crosses its own path.",
  intuition: 'Remember every position the walk has reached. The first move that lands on a remembered position is a crossing.',
  approaches: [
    { name: "Visited-position set", intuition: "Record each position and stop when a move lands on a recorded one.", time: "O(n)", space: "O(n)" },
  ],
  number: '1496', phases, parse: parseInput, build: buildTrace, code, python, examples: EXAMPLES,
  inputLabel: 'Object with a path string (JSON)',
  url: 'https://leetcode.com/problems/path-crossing/',
  complexity: 'O(n) time and O(n) space for the set of visited positions.',
}

const renderVisual = ({ run, step }) => {
      const s = step.snapshot
      return <>
        <StackLane title="Path so far" items={[...run.input.slice(0, s.visited.length - 1)].map((c, i) => `${i + 1}. ${c}`)} />
        <StackLane title="Visited positions" items={s.visited.map(v => `(${v})`)} note={`now at (${s.x}, ${s.y})${s.crossed ? ' - crossing' : ''}`} />
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>Remember every point:</strong> a set of visited coordinates answers "have we been here" in constant time per step.</p>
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

export default function PathCrossingVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
