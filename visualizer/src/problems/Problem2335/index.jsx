import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read how much water each cup still needs.' },
    { id: 'fill', label: 'Fill two', description: 'Fill the two cups with the most water still needed.' },
    { id: 'done', label: 'Complete', description: 'All cups are full.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with amount: three integers from 0 to 12',
  url: 'https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/',
  complexity: 'O(t) time for t seconds, which is at most the total water. The visualization caps each cup at 12.',
  question: "Given amounts of three kinds of water, find the fewest seconds to fill all cups when two cups can be filled each second.",
  approaches: [
    { name: "Greedy take the two largest", intuition: "Each second, fill the two cups that need the most water.", time: "O(t)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: cups with an empty one', input: '{"amount":[3,0,7]}' },
    { label: 'Own: two large cups', input: '{"amount":[6,6,1]}' },
    { label: 'All cups empty', input: '{"amount":[0,0,0]}' },
    { label: 'Equal cups', input: '{"amount":[4,4,4]}' },
    { label: 'Largest cups', input: '{"amount":[12,12,12]}' },
    { label: 'Long run: mixed cups', input: '{"amount":[11,3,7]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Cups (water still needed)" length={step.cups.length} valueAt={index => step.cups[index]} roleAt={index => (step.pair.includes(index) ? 'filled' : '')} />
    <output aria-label="Seconds">{`Seconds elapsed: ${step.second}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function FillCups() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Filling the two largest remaining amounts every second is optimal. Either the largest cup finishes first, or every second reduces the total by two.</p>
    <p>That makes the answer the larger of the largest cup and the ceiling of half the total.</p>
  </>} />
}
