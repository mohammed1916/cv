import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import LcpRemovalView from './LcpRemovalView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '3460',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with first and second lowercase strings',
  url: 'https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/',
  complexity: 'O(n^2) time and O(1) extra space for strings of length n: the removal index scans up to the shared prefix, and each scan can compare up to n letters. The visualization caps each string at 20 letters.',
  question: "After removing at most one character from one string, find the longest common prefix with the other.",
  approaches: [
    { name: "Try each removal", intuition: "Try removing each character and measure the common prefix, stopping at the first match gap.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Gap closed', input: '{"first":"abxcd","second":"abcd"}' },
    { label: 'No help', input: '{"first":"xyz","second":"abc"}' },
    { label: 'Second ends early', input: '{"first":"mnop","second":"mn"}' },
    { label: 'Single letter each', input: '{"first":"a","second":"a"}' },
    { label: 'Equal strings tie', input: '{"first":"abc","second":"abc"}' },
    { label: 'Longest reversed', input: '{"first":"abcdefghijklmnopqrst","second":"tsrqponmlkjihgfedcba"}' },
    { label: 'Long run: 20 letters', input: '{"first":"gzwgmqxruqgssxplnnfp","second":"otsgyamtcikhkmriohyq"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <LcpRemovalView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LongestCommonPrefixAfterRemovalVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
