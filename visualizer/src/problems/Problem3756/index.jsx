import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Prefixes', description: 'Build prefix arrays for the concatenation, the count and the sum.' },
    { id: 'skip', label: 'Zero', description: 'A zero adds no digit to x.' },
    { id: 'collect', label: 'Digit', description: 'A nonzero digit extends the concatenation.' },
    { id: 'window', label: 'Query', description: 'Pick the window for this query.' },
    { id: 'combine', label: 'Combine', description: 'Subtract the prefix to read x, then multiply by the digit sum.' },
    { id: 'done', label: 'Result', description: 'Every query has its answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (digits) and queries ([l, r] pairs)',
  url: 'https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/',
  complexity: 'O(m + q) time after the prefix arrays, with products kept modulo 1000000007. The visualization caps s at 20 digits.',
  question: "For each query, read the nonzero digits in a window as one number and multiply by their sum, modulo 1000000007.",
  approaches: [
    { name: "Prefix arrays with powers of ten", intuition: "Precompute prefix values so each query is answered from a few subtractions and products.", time: "O(m + q)", space: "O(m)" },
    { name: "Scan each window", intuition: "Read each window's digits for every query.", time: "O(m * q)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"3014","queries":[[0,2],[1,3]]}' },
    { label: 'Longer', input: '{"s":"907060","queries":[[0,5],[2,4]]}' },
    { label: "Single digit", input: "{\"s\":\"5\",\"queries\":[[0,0]]}" },
    { label: "Equal digits", input: "{\"s\":\"1111\",\"queries\":[[0,3],[1,2]]}" },
    { label: "Longest string, 20 digits", input: "{\"s\":\"10203040506070809010\",\"queries\":[[0,19],[5,14]]}" },
    { label: "Long run: 8 queries", input: "{\"s\":\"02763489367850013664\",\"queries\":[[13,17],[4,9],[2,13],[12,16],[9,19],[5,15],[0,0],[4,15]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.at}
      roleAt={i => {
        if (!step.span) return ''
        const [l, r] = step.span
        if (i === l) return 'l'
        if (i === r) return 'r'
        return i > l && i < r ? 'window' : ''
      }} />
    <output aria-label="Query reading">{step.x === null
      ? `Window ${step.span ? `${step.span[0]} to ${step.span[1]}` : 'not chosen yet'}`
      : `x = ${step.x}, digit sum = ${step.sum}, answer = ${step.answer}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ConcatenateNonZeroDigitsAndMultiplyBySumII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Nonzero digits are read as one number, so a prefix can store the number built so far and each window can remove the older part by a power of ten.</p>
    <p>The digit sum and the nonzero count are prefix sums too, so every query costs constant work after the preparation.</p>
  </>} />
}
