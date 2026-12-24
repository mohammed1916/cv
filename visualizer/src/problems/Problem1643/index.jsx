import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the full set of moves and the requested rank.' },
    { id: 'H', label: 'Choose H', description: 'The rank falls within the paths that start with H, so take H.' },
    { id: 'V', label: 'Choose V', description: 'Skip the paths that start with H and take V.' },
    { id: 'done', label: 'Complete', description: 'Report the instruction string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Destination (JSON object with destination as [rows, columns] and k)',
  url: 'https://leetcode.com/problems/kth-smallest-instructions/',
  complexity: 'O(rows + columns) binomial evaluations. The visualization caps each dimension at 6.',
  question: "Find the k-th lexicographically smallest path of right and down moves across a grid.",
  approaches: [
    { name: "Choose letter by letter", intuition: "At each step count the completions that start with each move, and pick the move that contains the k-th path.", time: "O(rows + columns) binomial evaluations", space: "O(1)" },
  ],
  examples: [
    { label: 'Two by five, option four', input: '{"destination":[2,5],"k":4}' },
    { label: 'Four by two, option five', input: '{"destination":[4,2],"k":5}' },
    { label: 'Single row, option six', input: '{"destination":[1,6],"k":6}' },
    { label: 'First path, 1 by 1', input: '{"destination":[1,1],"k":1}' },
    { label: 'Last path, 2 by 3', input: '{"destination":[2,3],"k":10}' },
    { label: 'Largest grid, last path', input: '{"destination":[6,6],"k":924}' },
    { label: 'Long run: 6 by 5 grid', input: '{"destination":[6,5],"k":300}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const length = run.total
    const placed = step.path.length
    return <>
      <IndexedSequence label="Moves" length={length} active={placed < length ? placed : -1}
        valueAt={i => step.path[i] ?? '·'}
        roleAt={i => (i < placed ? 'placed' : 'open')} />
      <output aria-label="Path">{`Path so far: ${step.path || '(empty)'} · rank k = ${step.k}`}</output>
      <output aria-label="Status">{step.message}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KthInstructions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The instructions are the paths in dictionary order, with H before V. The paths that start with H number C(h-1+v, v).</p>
    <p>If k fits within those, the next move is H. Otherwise skip them, subtract their count from k, and move V.</p>
  </>} />
}
