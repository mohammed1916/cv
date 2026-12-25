import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Every word starts as a chain of length 1.' },
    { id: 'link', label: 'Extend', description: 'Extend an earlier chain when groups alternate and the words differ by one letter.' },
    { id: 'end', label: 'Best end', description: 'Find the word that ends the longest chain.' },
    { id: 'done', label: 'Complete', description: 'Walk back through the predecessors.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with words (short lowercase strings) and groups (0 or 1 for each word)',
  url: 'https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/',
  complexity: 'O(n^2 * L) time for n words of length L, and O(n) space. The visualization caps input at 10 words.',
  question: "Find the longest chain of words that differ by one letter at each step, using group labels that must alternate.",
  approaches: [
    { name: "Dynamic programming with predecessors", intuition: "Let dp[i] be the longest chain ending at word i, and extend from earlier words that differ by one letter and have a different group.", time: "O(n^2 L)", space: "O(n)" },
    { name: "Hash of words with one wildcard", intuition: "Use wildcard keys to find words that differ in one position quickly.", time: "O(n L^2)", space: "O(n L)" },
  ],
  examples: [
    { label: 'Single letters', input: '{"words":["a","b","c","d"],"groups":[1,0,1,0]}' },
    { label: 'One-letter steps', input: '{"words":["ab","ac","bc"],"groups":[0,1,0]}' },
    { label: "Single word", input: "{\"words\":[\"ab\"],\"groups\":[0]}" },
    { label: "Equal words in alternating groups", input: "{\"words\":[\"a\",\"b\",\"a\"],\"groups\":[0,1,0]}" },
    { label: "Maximum words, 10 entries", input: "{\"words\":[\"abc\",\"ab\",\"a\",\"b\",\"c\",\"cd\",\"d\",\"e\",\"f\",\"gg\"],\"groups\":[0,1,1,0,1,0,1,0,1,0]}" },
    { label: "Long run: 10 words", input: "{\"words\":[\"ke\",\"u\",\"ukh\",\"b\",\"mc\",\"ra\",\"of\",\"it\",\"p\",\"qxv\"],\"groups\":[1,1,0,1,1,1,1,1,1,0]}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="words" length={run.input.words.length} valueAt={i => `${run.input.words[i]} (g${run.input.groups[i]})`}
      active={step.index ?? -1} roleAt={i => `len ${step.dp[i]}`} />
    <p aria-label="Chain lengths">{`Longest chain ending here: ${step.dp.join(', ')}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function UnequalGroupsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Each word keeps the length of the longest valid chain that ends with it. A predecessor must have the other group and differ from it in exactly one letter.</p>
  </>} />
}
