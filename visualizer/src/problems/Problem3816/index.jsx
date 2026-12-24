import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Letters', description: 'Find the letters that must appear in the answer.' },
    { id: 'pick', label: 'Take a letter', description: 'Take the smallest letter that still leaves every other letter reachable.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest reachable string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase string (JSON object with s)',
  url: 'https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/',
  complexity: 'O(n * 26) time with suffix letter sets. The visualization caps the string at 10 letters.',
  question: "Remove duplicate letters so that each letter appears once and the result is lexicographically smallest.",
  approaches: [
    { name: "Stack with suffix letter sets", intuition: "Drop a larger letter from the stack when a copy of it remains later in the string.", time: "O(n * 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"aaccb"}' },
    { label: 'Ends early', input: '{"s":"bcdcbbc"}' },
    { label: 'One letter', input: '{"s":"a"}' },
    { label: 'Repeated letters', input: '{"s":"aaaa"}' },
    { label: 'Ten of one letter', input: '{"s":"zzzzzzzzzz"}' },
    { label: 'Long run: 10 letters', input: '{"s":"ouganvtujf"}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { s } = run.input
    const roleAt = i => (step.picks.includes(i) ? 'taken' : '')
    return <IndexedSequence label="Characters" length={s.length} valueAt={i => s[i]} active={step.index} roleAt={roleAt} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LexicographicallySmallestAfterDeletingDuplicates() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Deleting copies is allowed only while another copy remains, so the answer keeps every letter at least once. A shorter prefix sorts first, so the search stops as soon as every letter is included.</p>
  </>} />
}
