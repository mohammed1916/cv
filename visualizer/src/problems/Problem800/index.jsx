import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Split', description: 'Separate the three channels.' },
    { id: 'channel', label: 'Snap a channel', description: 'Pick the nearest multiple of 17 for this channel.' },
    { id: 'done', label: 'Complete', description: 'Combine the three shorthand digits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Color (JSON string "#rrggbb")',
  url: 'https://leetcode.com/problems/similar-rgb-color/',
  complexity: 'O(1) time: each channel has only 16 candidates.',
  intuition: 'We do this step and repeat it until all three channels have a digit.',
  question: "Given a colour #RRGGBB, find the most similar shorthand colour #XYXYXY, minimising the squared distance.",
  approaches: [
    { name: "Nearest shorthand per channel", intuition: "Each shorthand channel is a multiple of 17, so round each channel to the nearest multiple of 17 independently.", time: "O(1)", space: "O(1)" },
    { name: "Try all shorthand values", intuition: "Test all 16 values for each channel and keep the closest.", time: "O(16^3)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '"#09f166"' },
    { label: 'Already short', input: '"#112233"' }, { label: 'All black', input: '"#000000"' }, { label: 'All white', input: '"#ffffff"' }, { label: 'Mid grey', input: '"#7f7f7f"' },
  ],
}

export default function SimilarRgb() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label={`Candidate shorthand values for ${step.channel === null ? 'the channel' : ['red', 'green', 'blue'][step.channel]} (digit d gives 17 * d)`} length={16} active={step.channel === null || step.digit === null ? -1 : step.digit}
      valueAt={d => d * 17} roleAt={d => step.value !== null && d === Math.round(step.value / 17) ? 'closest' : ''} />
    <IndexedSequence label="Chosen digits (red, green, blue)" length={3} active={step.channel ?? -1}
      valueAt={i => (step.digits[i] === undefined ? '-' : step.digits[i].toString(16) + step.digits[i].toString(16))} />
    <output aria-label="Channel">{step.value === null ? step.message : `Channel value ${step.value} → ${step.digit * 17}`}</output>
  </>} renderReasoning={() => <>
    <p>The channels do not affect each other, so the closest color is the closest value for each channel separately.</p>
    <p>A shorthand value is 17 times a digit, so each channel has just 16 candidates to compare. Dividing a channel by 17 and rounding gives the nearest candidate directly.</p>
  </>} />
}
