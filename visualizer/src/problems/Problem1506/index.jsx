import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import XorTallyView from './XorTallyView'
import { buildTrace, parseInput, code, python, phases } from './algorithm.js'

const definition = {
  number: '1506',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with vals (distinct node values) and children (each entry lists child values)',
  url: 'https://leetcode.com/problems/find-root-of-n-ary-tree/description/',
  complexity: 'O(n) time and O(1) extra space for n nodes: one pass XORs every value and every child reference. The visualization caps the tree at 12 nodes with values from 0 to 99. The result is the index of the supplied node.',
  question: "Find the root of an N-ary tree from a shuffled list of nodes.",
  approaches: [
    { name: "XOR of values and child references", intuition: "The root is the only node that never appears as a child; XOR cancels the others.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Shuffled list', input: '{"vals":[7,3,9,5],"children":[[],[7],[],[3,9]]}' },
    { label: 'Root in the middle', input: '{"vals":[2,8,4],"children":[[],[2,4],[]]}' },
    { label: 'Single node', input: '{"vals":[9],"children":[[]]}' },
    { label: 'Two nodes', input: '{"vals":[4,6],"children":[[6],[]]}' },
    { label: 'Value limits', input: '{"vals":[0,99,50],"children":[[99,50],[],[]]}' },
    { label: 'Chain of four', input: '{"vals":[1,2,3,4],"children":[[2],[3],[4],[]]}' },
    { label: 'Long run: 12 nodes', input: '{"vals":[7,90,87,97,6,13,81,21,12,45,47,40],"children":[[90,87,45,40],[81,21],[97,12],[6],[13],[],[],[47],[],[],[],[]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <XorTallyView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1506Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
