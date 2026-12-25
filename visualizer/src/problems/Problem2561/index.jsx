import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Compare how often each cost appears in the two baskets.' },
    { id: 'swap', label: 'Route', description: 'Each surplus fruit is moved at the cheaper of its own cost or twice the cheapest fruit.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum cost, or -1 if the baskets cannot match.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with basket1 and basket2 (equal-length arrays, 1 to 4 entries, costs 1 to 5)',
  url: 'https://leetcode.com/problems/rearranging-fruits/',
  complexity: 'O(n log n) time for the sort of the surplus costs. The visualization caps input at 4 fruits per basket.',
  question: "Swap fruits between two baskets, each swap costing the smaller of the two fruit costs, so the baskets match; minimise total cost.",
  approaches: [
    { name: "Count and sort surplus costs", intuition: "Find the fruits that must move, sort their costs, and route the cheapest ones through the cheapest swap.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four fruits, mixed costs', input: '{"basket1":[4,2,5,1],"basket2":[3,3,1,5]}' },
    { label: 'Two fruits', input: '{"basket1":[2,2],"basket2":[5,1]}' },
    { label: 'Single fruit each', input: '{"basket1":[1],"basket2":[1]}' },
    { label: 'Equal baskets', input: '{"basket1":[3,3],"basket2":[3,3]}' },
    { label: 'Largest costs in four positions', input: '{"basket1":[5,1,5,1],"basket2":[1,5,1,5]}' },
    { label: 'Long run: four fruits per basket', input: '{"basket1":[2,2,2,3],"basket2":[1,3,4,3]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Basket 1 (left) and basket 2 (right) fruit costs" length={run.input.basket1.length} valueAt={i => `${run.input.basket1[i]} / ${run.input.basket2[i]}`} active={-1} roleAt={() => ''} />
    <output aria-label="Cost so far">{`Cost so far: ${step.cost}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RearrangingFruits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>After the counts balance, the surplus fruits must be swapped pairwise. A swap costs the smaller of the two fruits, or the cheapest fruit overall used twice as a relay.</p>
    <p>Sorting the surplus and taking the cheaper route for the smaller half gives the minimum cost.</p>
  </>} />
}
