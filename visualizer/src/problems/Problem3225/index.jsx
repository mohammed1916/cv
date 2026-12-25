import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Heights', description: 'Each column becomes a black height from 0 to n.' },
    { id: 'improve', label: 'Improve', description: 'This height choice beats the best seen so far.' },
    { id: 'done', label: 'Result', description: 'The best total over every choice.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grid (square array, at most 5 by 5)',
  url: 'https://leetcode.com/problems/maximum-score-from-grid-operations/description/',
  complexity: 'Brute force over (n + 1)^n height choices, each scored in O(n^2). The visualization caps n at 5.',
  question: "Choose the height of each column in a grid so that the total score of white cells is maximised.",
  approaches: [
    { name: "Try every height combination", intuition: "Each column is one height, so every combination of heights is scored on a small grid.", time: "O((n + 1)^n * n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Small', input: '{"grid":[[0,0,0],[0,2,0],[3,0,0]]}' },
    { label: 'Two columns', input: '{"grid":[[4,6],[4,6]]}' },
    { label: 'Single cell', input: '{"grid":[[0]]}' },
    { label: 'Largest value', input: '{"grid":[[99]]}' },
    { label: 'Equal cells 2 by 2', input: '{"grid":[[7,7],[7,7]]}' },
    { label: 'Long run: 5 by 5', input: '{"grid":[[5,3,10,95,33],[62,45,44,87,84],[86,81,5,36,75],[44,88,29,42,54],[33,46,41,65,61]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="black height per column" length={run.input.grid.length}
      valueAt={i => (step.heights ? step.heights[i] : 0)} active={-1} />
    <output aria-label="Height choice score">{step.score == null
      ? 'Trying height choices.'
      : `heights ${step.heights.join(', ')}: score ${step.score}, best ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumScoreFromGridOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An operation blacks a column from the top down to one row, so a column's several operations collapse to its tallest one. Each column is therefore one number, its height.</p>
    <p>A white cell scores when a neighbouring column is taller than the cell's row. Trying every height combination on a small grid finds the best total.</p>
  </>} />
}
