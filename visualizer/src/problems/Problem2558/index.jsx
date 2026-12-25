import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Piles', description: 'Every pile starts in the max heap.' },
    { id: 'take', label: 'Take', description: 'Take the richest pile and leave the floor of its square root.' },
    { id: 'done', label: 'Complete', description: 'Sum the gifts left.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"gifts": [...], "k": seconds}',
  url: 'https://leetcode.com/problems/take-gifts-from-the-richest-pile/',
  complexity: 'O(k log n) time with a max heap. The visualization caps input at 6 piles and 8 seconds.',
  question: "Each second, take the largest pile and leave the floor of its square root; find the total left after k seconds.",
  approaches: [
    { name: "Max heap", intuition: "Keep the piles in a max heap and replace the top with its reduced value each second.", time: "O(k log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four piles, two rounds', input: '{"gifts":[36,81,16,49],"k":2}' },
    { label: 'Two piles, six rounds', input: '{"gifts":[1,9],"k":6}' },
    { label: 'Single pile', input: '{"gifts":[1],"k":1}' },
    { label: 'Equal piles', input: '{"gifts":[16,16,16],"k":2}' },
    { label: 'Six largest piles, eight picks', input: '{"gifts":[100,100,100,100,100,100],"k":8}' },
    { label: 'Long run: six piles, eight picks', input: '{"gifts":[74,48,9,93,69,39],"k":8}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Piles" length={step.piles.length} valueAt={i => step.piles[i]} active={step.picked} />
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RichestPile() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each second the richest pile is the only one that changes, so a max heap always gives the pile to reduce.</p>
    <p>Taking the square root shrinks large piles quickly, which is why the total falls fast even for large counts.</p>
  </>} />
}
