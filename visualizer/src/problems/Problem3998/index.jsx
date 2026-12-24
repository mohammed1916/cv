import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PrefixRaceView from './PrefixRaceView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3998',
  phases: [
    { id: 'start', label: 'Setup', description: 'Count the zeros in s.' },
    { id: 'count', label: 'Count', description: 'Compare the pattern with the required zero count.' },
    { id: 'reject', label: 'Reject', description: 'The pattern cannot have the right zero count or prefix race.' },
    { id: 'fill', label: 'Fill', description: 'Place zeros on the earliest question marks.' },
    { id: 'check', label: 'Prefix', description: 'Zeros of the candidate stay ahead of s.' },
    { id: 'fail', label: 'Fail', description: 'A prefix falls behind.' },
    { id: 'accept', label: 'Accept', description: 'The candidate is reachable.' },
    { id: 'done', label: 'Result', description: 'Report every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and patterns (e.g. {"s":"1010","patterns":["0?1?","11??"]})',
  url: 'https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/',
  complexity: 'O(n) time per pattern, so O(n * p) overall for p patterns. The visualization caps s at 12 characters and patterns at 5.',
  question: "Decide whether a binary pattern with question marks can match a string after sorting a chosen subsequence.",
  approaches: [
    { name: "Zero-order feasibility check", intuition: "Check whether some filling of the question marks keeps the zeros of the candidate in order.", time: "O(n) per pattern", space: "O(n)" },
  ],
  examples: [
    { label: 'Three patterns', input: '{"s":"1010","patterns":["0?1?","11??","??0?"]}' },
    { label: 'Zero counts', input: '{"s":"0000","patterns":["1111","0?0?"]}' },
    { label: "Single bit", input: '{"s":"1","patterns":["?"]}' },
    { label: "Exact match tie", input: '{"s":"0110","patterns":["0110","????"]}' },
    { label: "Longest string with wildcards", input: '{"s":"101010101010","patterns":["????????????","1?1?1?1?1?1?","0?0?0?0?0?0?","??????????01"]}' },
    { label: "Long run: 12 bits, five patterns", input: '{"s":"110111100011","patterns":["?0??1?01?000","?01?011011??","?01??0?0?10?","?00?1?101111","?1??0??0?100"]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PrefixRaceView run={run} step={step} />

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

export default function TransformBinaryStringSubsequenceSort() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Sorting a chosen subsequence only moves zeros toward the front, so each prefix can gain zeros but never lose them.</p>
    </>} />
}
