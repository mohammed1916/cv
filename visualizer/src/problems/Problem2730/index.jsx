import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the first digit as the window.' },
    { id: 'compare', label: 'Compare', description: 'Check whether the new digit repeats the one before it.' },
    { id: 'move', label: 'Move start', description: 'A second repeat forces the window to start after the older pair.' },
    { id: 'record', label: 'Record', description: 'Keep the longest window seen so far.' },
    { id: 'done', label: 'Complete', description: 'Report the longest semi-repetitive substring.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s, a string of digits',
  url: 'https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 20 digits.',
  question: "Given a digit string, find the longest substring that has at most one pair of adjacent equal digits.",
  approaches: [
    { name: "Sliding window", intuition: "Expand the window while it has at most one equal adjacent pair, and shrink it when a second appears.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"52233"}' },
    { label: 'Two pairs', input: '{"s":"1111111"}' },
    { label: 'Single digit', input: '{"s":"7"}' },
    { label: 'Two equal digits', input: '{"s":"11"}' },
    { label: 'Zeros', input: '{"s":"0000"}' },
    { label: 'Long run: 20 digits', input: '{"s":"98583690501476703618"}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Digits" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.end}
      roleAt={i => (i >= step.start && i <= step.end ? 'window' : (step.pair !== null && i === step.pair ? 'pair' : ''))} />
    <output aria-label="Window">{`Window ${step.start} to ${step.end}, best ${step.best}`}</output>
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

export default function LongestSemiRepetitiveSubstring() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Only the most recent equal pair matters: an older pair must lie outside the window before a new one is accepted.</p>
  </>} />
}
