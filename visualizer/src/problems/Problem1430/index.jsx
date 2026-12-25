import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PathMatchView from './PathMatchView'
import { buildTrace, parseInput, code, python, phases } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1430',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with tree (LeetCode level-order array, null for missing children) and arr',
  url: 'https://leetcode.com/problems/check-if-a-string-is-a-valid-sequence-from-root-to-leaves-path-in-a-binary-tree/description/',
  complexity: 'O(n) time for n tree nodes, with O(h) recursion depth. The visualization caps the tree at 15 positions, values at 0 to 9 and arr at 10 entries; the draft does not verify the official bounds.',
  question: "Check whether an array of values forms a downward path from the root of a tree.",
  approaches: [
    { name: "Depth-first matching", intuition: "Follow children while the array's next value matches.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Valid path', input: '{"tree":[0,1,0,0,1,0,null,null,1,0,0],"arr":[0,1,0,1]}' },
    { label: 'Prefix ends early', input: '{"tree":[0,1,0,0,1,0,null,null,1,0,0],"arr":[0,0,1]}' },
    { label: 'Mismatch at root', input: '{"tree":[1,2,3],"arr":[2,3]}' },
    { label: 'Single node', input: '{"tree":[1],"arr":[1]}' },
    { label: 'Equal values in the tree', input: '{"tree":[1,1,1],"arr":[1,1]}' },
    { label: 'Largest tree: 15 nodes', input: '{"tree":[9,9,9,9,9,9,9,9,9,9,9,9,9,9,9],"arr":[9,9,9,9,9,9,9,9,9,9]}' },
    { label: 'Long run: 15 nodes, 10 values', input: '{"tree":[2,3,7,1,2,7,9,2,2,3,2,0,4,0,4],"arr":[7,3,8,5,3,1,6,2,4,1]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <PathMatchView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1430Visualizer() {
  return (
    <GuidedProblemWorkspace edgeCases={edgeCases}
      definition={definition}
      renderOverview={() => <OverviewVisual />}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
