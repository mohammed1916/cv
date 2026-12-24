import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import LateFeeView from './LateFeeView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "List of late-day counts (e.g. [1,4,9])",
  url: "https://leetcode.com/problems/library-late-fee-calculator/",
  complexity: "O(n) time and O(1) extra space for n books. The visualization caps the list at 12 books, each from 1 to 60 days late.",
  question: "Given counts of late days for each book, compute the total late fee.",
  approaches: [
    { name: "Fee per count", intuition: "Compute the fee for each late count with its rule and add the fees together.", time: "O(k)", space: "O(1)" },
  ],
  examples: [
    { label: "One book in each tier", input: "[1,4,9]" },
    { label: "Long overdue books", input: "[12,3,1,5]" },
    { label: "Boundary days", input: "[5,6,2,1]" },
    { label: 'Single book', input: '[1]' },
    { label: 'Equal late counts', input: '[7,7,7]' },
    { label: 'Largest late counts', input: '[60,59,60]' },
    { label: 'No late books', input: '[]' },
    { label: 'Long run: 12 books', input: '[43,14,57,40,23,58,25,44,35,30,37,36]' },
  ],
}

const renderVisual = ({ run, step }) => <LateFeeView run={run} step={step} />

const renderReasoning = ({ run, step }) => (
        <p>
          {step ? step.message : ''} {run ? `Result: ${JSON.stringify(run.result)}.` : ''}
        </p>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3687Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
  )
}
