import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'setup', label: 'Count', description: 'Count the ones and zeros of t.' },
    { id: 'position', label: 'Position', description: 'Choose the digit for this position.' },
    { id: 'done', label: 'Result', description: 'Report the maximum XOR.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and t (binary strings of equal length)',
  url: 'https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/',
  complexity: 'One pass with counts, so O(n) time. The visual caps the strings at 16 digits.',
  question: "Rearrange bits to maximise the XOR of two binary strings.",
  approaches: [
    { name: "Greedy by bit counts", intuition: "Give each bit of s the target that yields a 1 in the XOR when one is available.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"0011","t":"1101"}' },
    { label: 'All ones', input: '{"s":"1010","t":"1111"}' },
    { label: 'One bit', input: '{"s":"0","t":"1"}' },
    { label: 'Equal strings', input: '{"s":"1111","t":"1111"}' },
    { label: 'Sixteen bits, opposite', input: '{"s":"0000000000000000","t":"1111111111111111"}' },
    { label: 'Long run: 16 bits', input: '{"s":"1100011000110110","t":"1001100010101001"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s (fixed)" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.i}
      roleAt={i => (i < step.chosen.length ? 'done' : '')} />
    <IndexedSequence label="t digits used" length={step.chosen.length} valueAt={i => step.chosen[i]} active={step.chosen.length - 1} />
    <output aria-label="Counts">{`Ones left in t: ${step.ones} · zeros left: ${step.zeros} · result so far: ${step.result.join('')}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumBitwiseXorAfterRearrangement() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The leftmost bit matters most, so each position is decided from left to right and makes that bit a one whenever a suitable digit remains.</p>
    <p>Every choice keeps the counts of ones and zeros of t consistent, so the greedy choice never blocks a later position.</p>
  </>} />
}
