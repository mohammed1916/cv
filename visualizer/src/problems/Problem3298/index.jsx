import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty window.' },
    { id: 'extend', label: 'Extend', description: 'Add letters on the right until the window covers word2.' },
    { id: 'count', label: 'Count', description: 'Every end from the window to the string end works for this start.' },
    { id: 'shrink', label: 'Shrink', description: 'Remove the left letter before the next start.' },
    { id: 'done', label: 'Complete', description: 'Report the number of qualifying substrings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with word1 and word2',
  url: 'https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/',
  complexity: 'O(n * 26) time with one sliding window. The visualization caps word1 at 16 letters and word2 at 5.',
  question: "Count substrings of word1 that contain every letter of word2 at least as often as word2 does, for longer inputs.",
  approaches: [
    { name: "Sliding window with counts", intuition: "Grow the right end until the window is valid, then count every longer end at once by moving the left end.", time: "O(n * 26)", space: "O(26)" },
  ],
  examples: [
    { label: 'Match in the middle', input: '{"word1":"tuvw","word2":"uv"}' },
    { label: 'Repeated letter pattern', input: '{"word1":"oooooooo","word2":"ooo"}' },
    { label: 'Single letter', input: '{"word1":"a","word2":"a"}' },
    { label: 'Repeated letters', input: '{"word1":"zzzzzzzzzzzzzzzz","word2":"zz"}' },
    { label: 'Longest word1, mixed letters', input: '{"word1":"abcdabcdabcdabcd","word2":"abcd"}' },
    { label: 'Long run: sixteen generated letters', input: '{"word1":"cabacabcabccaabb","word2":"bacba"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="word1" length={run.input.word1.length} valueAt={i => run.input.word1[i]} active={Math.min(step.right, run.input.word1.length - 1)}
      roleAt={i => (i >= step.left && i < step.right ? 'window' : '')} />
    <output aria-label="Window">{`Window ${step.left} to ${step.right - 1}: counts ${step.have || 'none'}. Total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RearrangeableSubstringsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The window's right end never moves backward, so the whole scan takes one pass over word1.</p>
  </>} />
}
