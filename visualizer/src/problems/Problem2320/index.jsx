import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Base cases', description: 'Zero or one plot: the first two counts.' },
    { id: 'extend', label: 'Extend', description: 'Each count is the sum of the two before it.' },
    { id: 'done', label: 'Square', description: 'The two sides of the street are independent.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Number of plots on one side (integer 1 to 60)',
  url: 'https://leetcode.com/problems/count-number-of-ways-to-place-houses/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 60 plots.',
  question: "Count the ways to place houses on both sides of a street so that no two houses on one side are adjacent.",
  approaches: [
    { name: "Fibonacci-style DP", intuition: "The count for one side follows a simple recurrence, and the two sides multiply.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'One plot', input: '1' },
    { label: 'Three plots', input: '3' },
    { label: 'Two plots', input: '2' },
    { label: 'Five plots', input: '5' },
    { label: 'Largest street, 60 plots', input: '60' },
    { label: 'Long run: 45 plots', input: '45' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Arrangements on one side, by plot count" length={step.ways.length} valueAt={index => step.ways[index]} active={step.i} />
    <output aria-label="Step">{step.message}</output>
    {step.phase === 'done' && <output aria-label="Answer">Answer: {run.result}</output>}
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function PlaceHouses() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Houses can sit on plots that are not next to each other, so a side with i plots has a Fibonacci-style count.</p>
    <p>Both sides of the street are independent, so the total is the single-side count squared.</p>
  </>} />
}
