import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import FlipRowsView from './FlipRowsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2128',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Binary grid as JSON rows (e.g. [[1,0],[0,1]])',
  url: 'https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/',
  complexity: 'O(m * n) time and O(n) extra space for m rows of length n. The visualization caps the grid at 6 x 6 so every row can be compared on screen.',
  question: "Decide whether a grid can be made all zeros by repeatedly flipping whole rows and whole columns.",
  approaches: [
    { name: "Normalise each row", intuition: "Flip each row so its first cell is zero; then the grid is clearable exactly when every row equals the first row or its complement.", time: "O(m * n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Complementary rows', input: '[[1,0],[0,1]]' },
    { label: 'Mismatched rows', input: '[[1,0,1],[1,1,0]]' },
    { label: 'All ones', input: '[[1,1],[1,1]]' }, { label: "Single cell", input: "[[1]]" }, { label: "Equal rows", input: "[[1,1],[1,1]]" }, { label: "Largest grid", input: "[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]" }, { label: "Long run: 6 by 6", input: "[[1,0,0,1,1,0],[0,0,0,1,0,0],[0,1,0,1,0,1],[1,1,0,1,1,0],[1,1,1,1,1,1],[0,0,1,1,0,0]]" },
  ],
}

const renderVisualStep = ({ run, step }) => <FlipRowsView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2128Visualizer() {
  return (
    <GuidedProblemWorkspace edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
