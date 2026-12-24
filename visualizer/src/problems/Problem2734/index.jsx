import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Scan', description: 'Look for the first letter that is not a.' },
    { id: 'find', label: 'Start', description: 'Fix the start of the substring.' },
    { id: 'extend', label: 'Extend', description: 'Extend the substring while letters are not a.' },
    { id: 'shift', label: 'Shift', description: 'Shift every letter in the substring back one.' },
    { id: 'wrap', label: 'Wrap', description: 'Every letter is a, so the last one wraps to z.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase string of 1 to 20 letters (JSON string)',
  url: 'https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/',
  complexity: 'O(n) time and O(n) space for the output. The visualization caps input at 20 letters.',
  question: "Given a string, apply one substring operation that moves each letter to the previous letter, and return the lexicographically smallest result.",
  approaches: [
    { name: "Find the first non-a run", intuition: "Shift the first run of non-a letters backward and leave the rest unchanged.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six distinct letters', input: '"hqvaxr"' },
    { label: 'Repeated pairs', input: '"ffkkbb"' },
    { label: 'Single letter', input: '"a"' },
    { label: 'Equal run of 20', input: '"aaaaaaaaaaaaaaaaaaaa"' },
    { label: 'Reverse pair', input: '"ba"' },
    { label: 'Long run: 20 letters', input: '"aacbccbbbaabbcbaaaca"' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label="Current string" length={step.text.length} valueAt={i => step.text[i]}
      active={step.start} roleAt={i => (i >= step.start && i < step.end ? 'shifted' : '')} />
    <output aria-label="Current string value">{`String: ${step.text}`}</output>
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

export default function SmallestAfterShift() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Shifting a substring can only lower letters, and the earliest position that is not a is the one that matters most.</p>
    <p>Shifting from there up to the next a gives the smallest result, because the a at the end of the run must stay unchanged.</p>
  </>} />
}
