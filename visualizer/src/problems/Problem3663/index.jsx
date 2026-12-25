import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import FrequencyCountTable from '../../components/shared/FrequencyCountTable'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Digits', description: 'Write n as its decimal digits.' },
    { id: 'count', label: 'Count digits', description: 'Tally each digit as it is read.' },
    { id: 'compare', label: 'Compare', description: 'Keep the digit with the smaller count, preferring smaller digits on ties.' },
    { id: 'done', label: 'Complete', description: 'Report the least frequent digit.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer n from 1 to 1000000000 (JSON object)',
  url: 'https://leetcode.com/problems/find-the-least-frequent-digit/',
  complexity: 'O(d) time, where d is the number of decimal digits of n.',
  question: "Find the least frequent digit of a number, breaking ties by the smaller digit.",
  approaches: [
    { name: "Count digits", intuition: "Count each digit in the number and pick the least frequent one, using the smaller digit to break ties.", time: "O(d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed digits', input: '{"n":1553322}' },
    { label: 'Tie', input: '{"n":1223}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Twelve', input: '{"n":12}' },
    { label: 'Largest n', input: '{"n":1000000000}' },
    { label: 'Long run: n = 987654321', input: '{"n":987654321}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const digits = String(run.input.n)
    return <>
      <IndexedSequence label="Digits of n" length={digits.length} valueAt={i => digits[i]} active={step.index}
        roleAt={i => (step.index >= 0 && i <= step.index ? 'seen' : '')} />
      <FrequencyCountTable title="Digit counts" entries={step.counts} active={step.key} />
      <output aria-label="Best digit">{step.best === null ? 'No best digit yet.' : `Best digit so far: ${step.best}`}</output>
    </>
  }

const renderReasoning = () => <>
    <p>Only digits that appear are candidates, so the scan visits the distinct digits in increasing order.</p>
    <p>A digit replaces the best only when its count is strictly smaller, so ties keep the smaller digit.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function LeastFrequentDigit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
