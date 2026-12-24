import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'First word', description: 'Start the table with the first word.' },
    { id: 'word', label: 'Join word', description: 'Join this word on either side of each stored string.' },
    { id: 'done', label: 'Complete', description: 'Report the shortest length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object {"words": array of 1 to 8 lowercase strings}',
  url: 'https://leetcode.com/problems/decremental-string-concatenation/',
  complexity: 'O(n * 26 * 26) time, since only the first and last letter of each state matter. The visualization caps input at 8 words.',
  question: "Given words, choose the order of concatenations that leaves the shortest final string, where merging drops a shared boundary letter.",
  approaches: [
    { name: "DP on first and last letters", intuition: "Track the shortest result for each first and last letter, since only those matter when joining.", time: "O(n * 26 * 26)", space: "O(26 * 26)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"words": ["aa", "ab", "bc"]}' },
    { label: 'Example 2', input: '{"words": ["ab", "b"]}' },
    { label: 'Single word', input: '{"words":["abc"]}' },
    { label: 'Equal words', input: '{"words":["aa","aa"]}' },
    { label: 'Longest words', input: '{"words":["abcdef","fedcba","zzzzzz"]}' },
    { label: 'Long run: 8 words', input: '{"words":["zu","aje","dadgzy","e","hgbm","ivapc","lm","mby"]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Words" length={run.input.words.length} valueAt={i => run.input.words[i]} active={step.index} roleAt={i => (i === step.index ? 'joining' : '')} />
    <output aria-label="Table entries">{`Entries: ${step.entries.map(e => `${e.first}..${e.last}=${e.length}`).join(', ') || 'none'}. Shortest ${step.best}`}</output>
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

export default function DecrementalStringConcatenation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Joining two strings removes at most one letter, and only when the left string ends with the letter the right string starts with.</p>
    <p>Later joins depend only on the first letter, the last letter and the length, so the table keeps the shortest length for each pair of end letters.</p>
  </>} />
}
