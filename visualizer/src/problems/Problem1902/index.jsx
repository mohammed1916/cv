import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import Tree1902View from './Tree1902View'
import './Tree1902View.css'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  phases: [
    { id: 'start', label: 'Empty tree', description: 'Begin with no nodes.' },
    { id: 'insert', label: 'Next value', description: 'Take the next value in the given order.' },
    { id: 'root', label: 'Root', description: 'The first value becomes the root.' },
    { id: 'compare', label: 'Descend', description: 'Compare the value with the current node.' },
    { id: 'attach', label: 'Attach', description: 'The empty child slot takes the value.' },
    { id: 'done', label: 'Result', description: 'Report the deepest level reached.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON list of distinct integers, in insertion order',
  url: 'https://leetcode.com/problems/depth-of-bst-given-insertion-order/',
  complexity: 'O(n * h) time and O(n) space, where h is the height of the tree built so far; a worst-case chain makes this O(n^2). The visualization caps the list at 15 values from 0 to 99.',
  question: "Insert values in the given order into an empty binary search tree and report the depth of the tree.",
  approaches: [
    { name: "Insert with parent depth", intuition: "Walk down from the root for each value, keeping the depth, and record the deepest level reached.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Balanced', input: '[4,2,6,1,3,5,7]' },
    { label: 'Zigzag', input: '[1,3,2]' },
    { label: 'Ascending', input: '[5,4,3,2,1]' },
  { label: 'Single value', input: "[42]" },
  { label: 'Two values', input: "[7,3]" },
  { label: 'Fifteen distinct values', input: "[50,25,75,12,37,62,87,6,18,31,43,56,68,81,93]" },
  { label: 'Long run: 15 values', input: "[41,21,20,45,66,57,3,69,16,82,70,64,99,58,39]" },
  ],
}

const renderVisualStep = ({ run, step }) => <Tree1902View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DepthOfBstVisualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
