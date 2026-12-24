import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Only the empty sum is reachable.' },
    { id: 'base', label: 'Add base', description: 'Each base adds its power as a 0/1 choice.' },
    { id: 'done', label: 'Complete', description: 'Report the number of ways to reach n.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: n (1-60) and x (1-5)',
  url: 'https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/',
  complexity: 'O(n * n^(1/x)) time and O(n) space. The visualization caps n at 60.',
  question: "Count the ways to write n as a sum of distinct positive integers each raised to the power x.",
  approaches: [
    { name: "0/1 knapsack over powers", intuition: "Each base can be used at most once, so process bases and update sums from high to low.", time: "O(n * n^(1/x))", space: "O(n)" },
    { name: "Recursive search over bases", intuition: "Choose or skip each base recursively, pruning when the remainder becomes negative.", time: "exponential in the worst case", space: "O(n^(1/x))" },
  ],
  examples: [
    { label: 'Squares', input: '{"n":10,"x":2}' },
    { label: 'Linear', input: '{"n":4,"x":1}' },
    { label: 'Smallest n and x', input: '{"n":1,"x":1}' },
    { label: 'Largest n with x 5', input: '{"n":60,"x":5}' },
    { label: 'Long run: n 40, x 3', input: '{"n":40,"x":3}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Ways to reach each sum" length={run.input.n + 1} valueAt={i => step.ways[i]}
      active={run.input.n} roleAt={i => (step.power !== null && i >= step.power ? 'updated' : '')} />
    <output aria-label="Base">{step.base === null ? 'No base processed yet' : `Base ${step.base} adds ${step.power}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SumOfPowers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each base is used at most once, so processing bases in order and updating sums from high to low counts each set exactly once.</p>
  </>} />
}
