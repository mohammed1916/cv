import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'setup', label: 'Sort', description: 'Sort the values so the minimum and maximum of each subsequence are chosen positions.' },
    { id: 'gaps', label: 'Gap counts', description: 'Count the middle choices for each gap length.' },
    { id: 'prefix', label: 'Prefix sums', description: 'Accumulate the gap counts for quick range sums.' },
    { id: 'singles', label: 'Singles', description: 'Count the one-element subsequences.' },
    { id: 'pairs', label: 'Min and max', description: 'Add each value times the number of subsequences where it is the minimum or maximum.' },
    { id: 'done', label: 'Result', description: 'Reduce the total modulo 1000000007.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Array JSON with nums and k',
  url: 'https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/',
  complexity: 'O(n log n + n k) time and O(n + k) extra space for the sort and the binomial prefix sums. The visualization caps nums at 8 values.',
  question: "For subsequences of length up to k, add up each subsequence's largest value and smallest value across all choices.",
  approaches: [
    { name: "Sort and binomial counts", intuition: "Sort the values, then count how many subsequences use each value as the min or max with binomial coefficients.", time: "O(n log n + n k)", space: "O(n + k)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,1,7,2],"k":2}' },
    { label: 'Example 2', input: '{"nums":[0,9,3],"k":1}' },
    { label: 'Example 3', input: '{"nums":[2,2,5],"k":3}' },
    { label: 'Single value', input: '{"nums":[42],"k":1}' },
    { label: 'Equal values tie', input: '{"nums":[5,5,5,5],"k":2}' },
    { label: 'Extreme digits, full window', input: '{"nums":[99,0,99,0,99,0,99,0],"k":8}' },
    { label: 'Long run: 8 values', input: '{"nums":[66,79,31,70,73,81,5,37],"k":4}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Sorted values a" length={step.a.length} valueAt={index => step.a[index]}
      active={step.x} roleAt={index => (index <= step.x ? 'counted' : '')} />
    <IndexedSequence label="Prefix sums H" length={step.H.length} valueAt={index => (step.H[index] === null ? '–' : String(step.H[index]))}
      active={step.d ?? -1} roleAt={index => (step.H[index] !== null ? 'filled' : '')} />
    <p>Running total: {step.total === null ? 'not yet' : String(step.total)}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumMinimumSumsSubsequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A subsequence's minimum and maximum are its smallest and largest sorted positions, so each pair of positions contributes once for every valid choice of middle elements.</p>
  </>} />
}
