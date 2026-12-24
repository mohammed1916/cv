import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare an empty set.' },
    { id: 'scan', label: 'Scan', description: 'Add each letter to the set.' },
    { id: 'done', label: 'Complete', description: 'Return the size of the set.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "s" (lowercase letters), JSON',
  url: 'https://leetcode.com/problems/minimize-string-length/',
  complexity: 'O(n) time and O(1) extra space for 26 letters. The visualization caps s at 20 letters.',
  question: "Given a string, repeatedly remove a character that appears more than once, and return the minimum possible length.",
  approaches: [
    { name: "Count distinct letters", intuition: "The result is the count of letters that appear at least once.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"aaabc"}' },
    { label: 'Example 2', input: '{"s":"dddaaa"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Two distinct letters', input: '{"s":"ba"}' },
    { label: 'Equal letters', input: '{"s":"zzzzzz"}' },
    { label: 'Long run: 20 letters', input: '{"s":"aacbbcaccccaabbcbaab"}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label='Characters of s' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimizeStringLength() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each operation keeps the chosen character and removes its nearest equal neighbours, so a letter never disappears while it is present.</p>
    <p>Removing repeats until every letter is unique leaves one copy per distinct letter.</p>
  </>} />
}
