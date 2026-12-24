import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Powers', description: 'Split n into the powers of two given by its set bits.' },
    { id: 'query', label: 'Query', description: 'Start a product over the chosen range.' },
    { id: 'multiply', label: 'Multiply', description: 'Multiply in the next power, modulo 1e9 + 7.' },
    { id: 'record', label: 'Record', description: 'Store the product as this query’s answer.' },
    { id: 'done', label: 'Complete', description: 'Report every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'n and queries as JSON, e.g. {"n": 15, "queries": [[0,1],[2,2],[0,3]]}',
  url: 'https://leetcode.com/problems/range-product-queries-of-powers/',
  complexity: 'O(log n + q * log n) time for q queries, since at most 30 powers exist.',
  question: "Build the product of the powers of two that sum to n, then answer range-product queries over that list modulo 1000000007.",
  approaches: [
    { name: "Power list and per-query product", intuition: "Write n in binary to get the powers, then multiply the powers inside each query range.", time: "O(log n + q log n)", space: "O(log n)" },
  ],
  examples: [
    { label: 'Five-bit value, count 3', input: '{"n":21,"queries":[[0,2],[1,1]]}' },
    { label: 'Single bit', input: '{"n":1,"queries":[[0,0]]}' },
    { label: 'Repeated query', input: '{"n":8,"queries":[[0,0],[0,0]]}' },
    { label: 'Largest n', input: '{"n":1000,"queries":[[0,5],[1,4]]}' },
    { label: 'Long run: 10 queries', input: '{"n":736,"queries":[[1,3],[0,1],[0,3],[3,3],[2,3],[1,3],[3,3],[1,3],[0,0],[2,2]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const [left, right] = step.query ?? [-1, -2]
    return <>
      <IndexedSequence label={`Powers of two for n = ${run.input.n}`} length={step.powers.length} valueAt={i => step.powers[i]}
        active={step.k ?? -1} roleAt={i => (i >= left && i <= right ? 'in-range' : '')} />
      <output aria-label="Product so far">{`Product: ${step.product}. Answers: [${step.answers.join(', ')}]`}</output>
      <p>{step.phase === 'multiply' ? `Multiply by ${step.powers[step.k]}` : ''}</p>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RangeProductPowers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => (
    <>
      <p>The binary digits of n list exactly the powers of two that sum to n, and their order is fixed, so every query is a slice of one array.</p>
      <p>Each product is taken modulo 1000000007 after every multiplication so the running value stays small.</p>
    </>
  )} />
}
