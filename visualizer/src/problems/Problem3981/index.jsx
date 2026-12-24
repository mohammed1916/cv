import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Nothing is matched yet, with one way and no index used.' },
    { id: 'char', label: 'Match character', description: 'Each target character extends every way in either word, at a later index.' },
    { id: 'done', label: 'Return', description: 'Only ways that used both words are counted.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"word1": "...", "word2": "...", "target": "..."}',
  url: 'https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/',
  complexity: 'O(|target| * |word1| * |word2|) states and transitions with a table of next-free index pairs. The visualization caps each string at 6 characters.',
  question: "Count the ways to form a target string by taking characters from two words in order.",
  approaches: [
    { name: "DP over next-free index pairs", intuition: "Track the number of ways to reach each pair of next-free indices, one target character at a time.", time: "O(|target| x |word1| x |word2|)", space: "O(|word1| x |word2|)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word1":"abc","word2":"bac","target":"abc"}' },
    { label: 'Example 4', input: '{"word1":"ab","word2":"cde","target":"ace"}' },
    { label: "Single letters", input: '{"word1":"a","word2":"b","target":"ab"}' },
    { label: "Equal words", input: '{"word1":"ab","word2":"ab","target":"aabb"}' },
    { label: "Longest words", input: '{"word1":"abcdef","word2":"uvwxyz","target":"fedcba"}' },
    { label: "Long run: six letters each", input: '{"word1":"ujqapg","word2":"ulibga","target":"uoacxt"}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => <>
    <output aria-label="Ways so far">{`Ways after this character: ${step.ways}. ${step.message}`}</output>
  </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CountDistinctWaysTwoStrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A way is decided by which word supplies each target character and at which index, and within one word the indices must rise.</p>
    <p>Only the next free index in each word matters for the future, so the table keyed by those two positions counts every way exactly once.</p>
  </>} />
}
