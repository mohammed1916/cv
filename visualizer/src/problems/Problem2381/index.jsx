import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare a difference array over positions.' },
    { id: 'mark', label: 'Mark', description: 'Each shift changes its two endpoints only.' },
    { id: 'apply', label: 'Apply', description: 'A running net shift moves each letter.' },
    { id: 'done', label: 'Complete', description: 'Return the shifted string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and shifts (JSON)',
  url: 'https://leetcode.com/problems/shifting-letters-ii/',
  complexity: 'O(n + m) time and O(n) space. The visualization caps input at 20 letters and 8 shifts.',
  question: "Apply a list of range shifts to a string, where each shift moves a range of letters forward or backward in the alphabet.",
  approaches: [
    { name: "Difference array", intuition: "Record the start and end of each shift in a difference array, then apply the prefix sums to each letter.", time: "O(n + m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three shifts on five letters', input: '{"s":"mnopq","shifts":[[0,1,1],[2,4,0],[1,3,1]]}' },
    { label: 'Backward full shift', input: '{"s":"lkjh","shifts":[[0,3,0],[2,2,1]]}' },
    { label: 'Single letter', input: '{"s":"a","shifts":[[0,0,1]]}' },
    { label: 'Forward and backward on same range', input: '{"s":"aaaa","shifts":[[0,3,1],[0,3,0]]}' },
    { label: 'Longest string, 8 shifts', input: '{"s":"zzzzzzzzzzzzzzzzzzzz","shifts":[[0,19,0],[0,19,1],[0,19,0],[0,19,1],[0,19,0],[0,19,1],[0,19,0],[0,19,1]]}' },
    { label: 'Long run: 20 letters, 8 shifts', input: '{"s":"dfdrbsbwjqteljuzuvsh","shifts":[[4,13,1],[5,15,1],[0,5,1],[15,17,0],[1,14,1],[7,9,1],[16,18,0],[2,6,1]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => step.letters?.[i] ?? run.input.s[i]} roleAt={i => (step.nets && i < step.nets.length ? `net ${step.nets[i]}` : '')} active={step.index} />
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function ShiftingLetters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A shift over a range only needs two marks in a difference array, so m shifts cost O(m) work rather than O(n m).</p>
    <p>The running sum at each position is the net shift that letter receives, wrapping around the alphabet.</p>
  </>} />
}
