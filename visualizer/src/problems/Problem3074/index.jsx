import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Find the total number of apples.' },
    { id: 'take', label: 'Take box', description: 'Add the next largest box.' },
    { id: 'done', label: 'Complete', description: 'Report the number of boxes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with apple and capacity arrays of 1 to 6 integers (JSON)',
  url: 'https://leetcode.com/problems/apple-redistribution-into-boxes/',
  complexity: 'O(m log m) for the sort, where m is the number of boxes.',
  question: "Find the fewest boxes needed to hold the apples, using the largest boxes first.",
  approaches: [
    { name: "Sort capacities descending", intuition: "Sort the box capacities from largest to smallest and add boxes until the total covers the apples.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two apple packs', input: '{"apple":[3,1],"capacity":[2,4,1]}' },
    { label: 'Four packs, three boxes', input: '{"apple":[7,2,5,1],"capacity":[9,6,4]}' },
    { label: 'Single apple', input: '{"apple":[1],"capacity":[1]}' },
    { label: 'Equal boxes', input: '{"apple":[2,2],"capacity":[2,2,2]}' },
    { label: 'Largest values', input: '{"apple":[10,10,10,10,10,10],"capacity":[10,10,10,10,10,10]}' },
    { label: 'Long run: 6 apples', input: '{"apple":[4,5,6,1,6,3],"capacity":[10,10,10,10,10,10]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const ranked = [...run.input.capacity].sort((a, b) => b - a)
    return <>
      <IndexedSequence label="Boxes, largest first" length={ranked.length} valueAt={i => ranked[i]}
        roleAt={i => (i < step.count ? 'taken' : '')} />
      <output aria-label="Apples held">{`Held ${step.held} of ${step.need} apples`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function AppleBoxes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The number of boxes is what matters, so the largest boxes are always the best to use.</p>
    <p>Taking boxes in decreasing capacity order reaches the apple total with the fewest boxes.</p>
  </>} />
}
