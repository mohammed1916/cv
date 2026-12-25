import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Start the total and read N from its binary form.' },
    { id: 'one', label: 'x = 1', description: 'Count x = 1, which needs no operations.' },
    { id: 'class', label: 'By popcount', description: 'Count the values below N with each number of ones.' },
    { id: 'done', label: 'Complete', description: 'Report the number of k-reducible values.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s (binary N) and k, for example {"s":"111","k":1}',
  url: 'https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/',
  complexity: 'O(L^2) time for L binary digits of N, plus a constant number of popcount steps. The visualization caps s at 12 bits.',
  question: "Count the numbers below n that become 1 after at most k steps of a digit operation.",
  approaches: [
    { name: "Digit-count dynamic programming", intuition: "Count binary numbers below N by their number of set bits, reducing each step to a popcount.", time: "O(L^2)", space: "O(L^2)" },
  ],
  examples: [
    { label: 'Own: 1011001, k 2', input: '{"s":"1011001","k":2}' },
    { label: 'Four bits', input: '{"s":"1000","k":2}' },
    { label: 'Single bit', input: '{"s":"1","k":1}' },
    { label: 'All ones', input: '{"s":"111111111111","k":6}' },
    { label: 'Longest string, one set bit', input: '{"s":"100000000000","k":6}' },
    { label: 'Long run: 12 bits', input: '{"s":"101001000011","k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <output aria-label="Binary bound">{`N = ${run.input.s} (binary), k = ${run.input.k}`}</output>
    <output aria-label="Running count">{`Count so far: ${step.count}${step.popcount ? ` · popcount class ${step.popcount}` : ''}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KReducibleNumbers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Replacing x with its popcount always shrinks it, so the number of operations for x is one more than for its popcount. Only the popcount of each x matters.</p>
    <p>Binomial coefficients count how many numbers below N have each popcount, which avoids listing them.</p>
  </>} />
}
