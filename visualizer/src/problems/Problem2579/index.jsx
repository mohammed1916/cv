import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Minute 1', description: 'One cell is colored.' },
    { id: 'ring', label: 'Ring', description: 'Each minute adds a ring of cells around the colored diamond.' },
    { id: 'done', label: 'Complete', description: 'Report the total colored cells.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with minutes from 1 to 200, for example {"minutes":3}',
  url: 'https://leetcode.com/problems/count-total-number-of-colored-cells/',
  complexity: 'O(minutes) time for the visualization. The closed form 2n^2 - 2n + 1 runs in O(1).',
  question: "Count the colored cells after n minutes, where each minute colours the outer ring of a growing square.",
  approaches: [
    { name: "Add ring sizes minute by minute", intuition: "Each minute adds a ring of cells, so keep a running total.", time: "O(minutes)", space: "O(1)" },
    { name: "Closed form", intuition: "The total is 2n squared minus 2n plus 1, so evaluate it directly.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'One minute', input: '{"minutes":1}' },
    { label: 'Three minutes', input: '{"minutes":3}' },
    { label: 'Two minutes', input: '{"minutes":2}' },
    { label: 'Largest allowed minutes', input: '{"minutes":200}' },
    { label: 'Long run: 137 minutes', input: '{"minutes":137}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Cells added each minute" length={run.input.minutes} valueAt={index => (index === 0 ? 1 : 4 * index)} active={(step.minute ?? 1) - 1} indexOffset={1} />
    <output aria-label="Colored cells">{`Colored after minute ${step.minute}: ${step.count}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ColoredCells() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Colored cells form a diamond. Minute t adds the cells at distance t minus 1 from the start, which is four times t minus 1 cells.</p>
    <p>Summing the rings gives 2n squared minus 2n plus 1, which is the closed form used in the Python solution.</p>
  </>} />
}
