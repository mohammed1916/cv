import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import HeightPairView from './HeightPairView'
import { buildTrace, parseInput, code, python, phases } from './algorithm.js'

const definition = {
  number: '1522',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with children (ordered child indices per node; node 0 is the root)',
  url: 'https://leetcode.com/problems/diameter-of-n-ary-tree/description/',
  complexity: 'O(n) time and O(h) recursion depth for n nodes. The visualization caps the tree at 12 nodes.',
  question: "Find the diameter of an N-ary tree, the longest path between two nodes.",
  approaches: [
    { name: "DFS returning depth", intuition: "Each node combines its two deepest children into a candidate diameter.", time: "O(n)", space: "O(h)" },
  ],
  examples: [
    { label: 'Diameter 5', input: '{"children":[[1,2,3],[4,5],[],[6],[],[],[7],[]]}' },
    { label: 'Single node', input: '{"children":[[]]}' },
    { label: 'Path of three', input: '{"children":[[1],[2],[]]}' },
    { label: 'Two nodes', input: '{"children":[[1],[]]}' },
    { label: 'Two equal branches', input: '{"children":[[1,2],[],[]]}' },
    { label: 'Wide star', input: '{"children":[[1,2,3,4,5,6,7,8,9,10,11],[],[],[],[],[],[],[],[],[],[],[]]}' },
    { label: 'Long run: 12 nodes', input: '{"children":[[1,2,3,4],[5,9],[],[11],[6],[7],[8,10],[],[],[],[],[]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <HeightPairView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1522Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
