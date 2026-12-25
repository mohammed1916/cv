import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the left edge with no flips yet.' },
    { id: 'skip', label: 'Keep', description: 'A one at the start of the window is left alone.' },
    { id: 'flip', label: 'Flip', description: 'A zero at the start forces a flip of the next three values.' },
    { id: 'stuck', label: 'Stuck', description: 'A zero is left where no window fits.' },
    { id: 'done', label: 'Complete', description: 'Report the number of flips.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Binary array of 1 to 12 entries, for example [0,1,1,1,0,0]',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the array at 12 entries.',
  question: "Find the fewest flips of three consecutive values needed to make every value in a binary array equal to one.",
  approaches: [
    { name: "Forced left-to-right flips", intuition: "A zero at the start of the scan forces a flip of the window starting there, so the scan proceeds greedily.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four entries, mixed', input: '[1,0,0,1]' },
    { label: 'Seven entries, mixed', input: '[0,1,1,0,1,0,0]' },
    { label: 'Single zero', input: '[0]' },
    { label: 'All ones at maximum length', input: '[1,1,1,1,1,1,1,1,1,1,1,1]' },
    { label: 'Alternating bits', input: '[1,0,1,0,1,0,1,0,1,0,1,0]' },
    { label: 'Long run: 12 entries', input: '[0,0,0,0,0,0,0,0,0,0,0,0]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Current array" length={run.input.length} valueAt={index => step.values[index]} active={step.index}
      roleAt={index => (index >= step.from && index <= step.to ? 'flipped' : '')} />
    <output aria-label="Flips">{`Flips so far: ${step.operations}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FlipThreeToOnes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Position 0 can only be fixed by a window that starts there, so a zero at the start of the scan forces a flip.</p>
    <p>Every window starting at the left is therefore forced, and the scan stops with -1 if a zero is left in the last two positions.</p>
  </>} />
}
