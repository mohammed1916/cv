import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set left and best to zero.' },
    { id: 'extend', label: 'Extend', description: 'Move the right edge one letter.' },
    { id: 'done', label: 'Complete', description: 'Return the best length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "word" (lowercase letters) and "forbidden" (list of strings), JSON',
  url: 'https://leetcode.com/problems/length-of-the-longest-valid-substring/',
  complexity: 'O(n times k times L) time for n letters, k forbidden strings and maximum length L. The visualization caps input at 20 letters.',
  question: "Find the length of the longest substring that contains none of the forbidden strings.",
  approaches: [
    { name: "Sliding window with a forbidden-end check", intuition: "Move the left edge past any forbidden string that ends at the current right edge.", time: "O(n k L)", space: "O(k)" },
    { name: "Check every substring", intuition: "Test all substrings directly against the forbidden list.", time: "O(n^2 k L)", space: "O(1)" },
  ],
  examples: [
    { label: 'Overlapping forbidden pairs', input: '{"word":"abcdabc","forbidden":["cd","abc"]}' },
    { label: 'Single-letter forbidden entry', input: '{"word":"stoplight","forbidden":["ht","s","gh"]}' },
    { label: 'Single letter', input: '{"word":"a","forbidden":["b"]}' },
    { label: 'Repeated letters', input: '{"word":"aaaa","forbidden":["aa"]}' },
    { label: 'Boundary: 20 letters, 4-letter bans', input: '{"word":"abcdefghijklmnopqrst","forbidden":["abcd","bcde","tsrq","zzzz","mnop","qrst"]}' },
    { label: 'Long run: 20 letters, 6 bans', input: '{"word":"mpdtqmcimfbzttaqadxr","forbidden":["aab","cd","ef","ghij","ab","zz"]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label='word' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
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

export default function LengthOfTheLongestValidSubstring() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A substring is valid when no forbidden string appears in it, so the left edge only ever needs to move right.</p>
    <p>Only forbidden strings that end at the current right edge can newly break the window.</p>
  </>} />
}
