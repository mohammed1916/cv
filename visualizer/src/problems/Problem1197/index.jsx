import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import KnightWaveView from './KnightWaveView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1197',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with integer x and y (e.g. {"x":5,"y":5})',
  url: 'https://leetcode.com/problems/minimum-knight-moves/',
  complexity: 'O(W²) time and space for a search window of side W = 2·max(|x|,|y|) + 5. The visualization caps |x| and |y| at 12; the official bounds were not verified.',
  question: "Find the fewest knight moves needed to reach a target square on an infinite board.",
  intuition: "We expand one ring of knight moves at a time and repeat until the target square is popped from the queue.",
  approaches: [
    { name: "Breadth-first on a window", intuition: "Search outward from the origin on a bounded window that reaches past the target.", time: "O(W^2)", space: "O(W^2)" },
  ],
  examples: [
    { label: 'One move', input: '{"x":-1,"y":2}' },
    { label: 'Four moves', input: '{"x":6,"y":-4}' },
    { label: 'Already at the origin', input: '{\"x\":0,\"y\":0}' },
    { label: 'Equal coordinates', input: '{\"x\":4,\"y\":4}' },
    { label: 'Far corner of the range', input: '{\"x\":12,\"y\":12}' },
    { label: 'Long run: opposite far corner', input: '{\"x\":-12,\"y\":11}' },
  ],
}

export default function MinimumKnightMoves() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <KnightWaveView run={run} step={step} />}
      renderReasoning={({ run, step }) => (
        <p>
          Breadth-first search expands cells in rings of equal distance, so the first time the target is popped its distance is minimal.
          {run ? ` The answer is ${run.answer}.` : ''} {step.isNew === false ? 'Cells already reached keep their first, shortest distance.' : ''}
        </p>
      )}
    />
  )
}
