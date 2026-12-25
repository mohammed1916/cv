import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { template } from './templates'
import ReverseTutorialVisual from './ReverseTutorial'
import './ReverseTutorial.css'

const definition = {
  number: '206',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of node values (e.g. [12, 5, 19]); 0 to 12 values',
  url: 'https://leetcode.com/problems/reverse-linked-list/',
  complexity: 'O(n) time and O(1) extra space: three pointers, one pass.',
  question: "Reverse a singly linked list.",
  intuition: "We do this step and repeat it until the current node is None. Each step turns one pointer around and moves the two pointers forward.",
  approaches: [
    { name: "Iterative pointer reversal", intuition: "Walk the list and point each node back to the previous one.", time: "O(n)", space: "O(1)" },
    { name: "Recursive reversal", intuition: "Reverse the rest of the list first, then attach the current node to its end.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Long list with repeated values', input: '[12,5,19,5,3,14,8,21,6]' },
    { label: 'Two nodes', input: '[7,13]' },
    { label: 'Singleton', input: '[17]' },
    { label: 'Empty', input: '[]' },
  ],
}

const renderVisualStep = ({ run, step }) => <ReverseTutorialVisual run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem206Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    template={template}
    renderVisual={renderVisualStep}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
