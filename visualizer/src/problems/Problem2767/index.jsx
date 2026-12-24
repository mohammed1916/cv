import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'Zero characters need zero pieces.' },
    { id: 'piece', label: 'Beautiful piece', description: 'A piece without a leading zero that is a power of 5 extends the best count.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest pieces, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a binary string s (JSON)',
  url: 'https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/',
  complexity: 'O(n^2) substring checks, each in O(n) time. The visualization caps s at 15 characters.',
  question: "Split a binary string into the fewest substrings, where each piece has no leading zero and represents a power of five in binary.",
  approaches: [
    { name: "Dynamic programming over end positions", intuition: "Let dp[i] be the fewest pieces for the prefix ending at i, and try every valid start for the last piece.", time: "O(n^2) substring checks", space: "O(n)" },
    { name: "Precomputed powers of five", intuition: "Only a few powers of five fit in the length, so check each candidate against that short list instead of recomputing.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"1011"}' },
    { label: 'Example 2', input: '{"s":"111"}' },
    { label: 'Single zero', input: '{"s":"0"}' },
    { label: 'All ones, equal values', input: '{"s":"1111"}' },
    { label: 'Boundary: 15 characters', input: '{"s":"101010101010101"}' },
    { label: 'Long run: 15 random bits', input: '{"s":"110001101010111"}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Fewest pieces ending at each position (null = unset)" length={step.dp.length} valueAt={i => (step.dp[i] === null ? '-' : step.dp[i])}
      active={step.end} roleAt={i => (step.start >= 0 && i === step.start ? 'start' : '')} />
    <output aria-label="Piece">{step.start >= 0 ? `Piece ${run.input.s.slice(step.start, step.end)} from ${step.start} to ${step.end}` : `String ${run.input.s}`}</output>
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

export default function MinimumBeautifulSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A piece is beautiful when its binary value is a power of 5 and it does not start with a zero. Powers of 5 are sparse, so the check is quick.</p>
    <p>dp[i] is the fewest beautiful pieces covering the first i characters, which lets each position reuse the best earlier answer.</p>
  </>} />
}
