import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty kept suffix.' },
    { id: 'scan', label: 'Keep bit', description: 'Keep this bit because the value still fits.' },
    { id: 'stop', label: 'Stop', description: 'This one bit would exceed k, so the scan ends.' },
    { id: 'done', label: 'Complete', description: 'Report the longest length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object {"s": binary string, "k": integer}',
  url: 'https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/',
  complexity: 'O(n) time for the scan plus O(n) to count zeros. The visualization caps input at 20 bits.',
  question: "Find the length of the longest subsequence of a binary string whose value is at most k.",
  approaches: [
    { name: "Greedy from the right", intuition: "Keep every zero, and keep a one only while the value formed still fits within k.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Seven bits, k 3', input: '{"s":"0110100","k":3}' },
    { label: 'Four bits, k 2', input: '{"s":"1100","k":2}' },
    { label: 'Single bit fits', input: '{"s":"1","k":1}' },
    { label: 'Leading zeros are free', input: '{"s":"0000","k":1}' },
    { label: 'Twenty ones, k at the limit', input: '{"s":"11111111111111111111","k":1000000}' },
    { label: 'Long run: 20 bits', input: '{"s":"01001101000001111001","k":40000}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Bits" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index}
      roleAt={i => (i >= run.input.s.length - step.kept ? 'kept' : '')} />
    <output aria-label="Scan state">{`Value ${step.value} of at most ${run.input.k}, kept length ${step.kept}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function LongestBinarySubsequence() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Leading zeros add nothing to a value, so every zero to the left of the kept part is free to include.</p>
    <p>The kept part is the longest suffix whose binary value stays at most k. Extending it leftward only adds a larger place value, so the scan stops at the first one that does not fit.</p>
  </>} />
}
