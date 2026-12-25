import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Order the stone positions.' },
    { id: 'most', label: 'Most moves', description: 'The outer gaps bound the longest game.' },
    { id: 'window', label: 'Window', description: 'Check a window of span n that holds the most stones.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest and most moves.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with distinct stones positions (JSON)',
  url: 'https://leetcode.com/problems/moving-stones-until-consecutive-ii/',
  complexity: 'O(n log n) time for sorting and O(n) for the window. The visualization caps input at 10 stones.',
  question: "Given distinct stone positions, find the minimum and maximum moves until the stones occupy consecutive positions, where each move takes an end stone to an empty spot.",
  intuition: "We sort the stones, slide a window of span n across them, and repeat until the last window is checked; the window holding the most stones needs the fewest moves.",
  approaches: [
    { name: "Sorted sliding window", intuition: "After sorting, each window of stones that fits a block of the right size needs only the missing spots counted; the minimum is the best window.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"stones":[7,4,9]}' },
    { label: 'Example 2', input: '{"stones":[6,5,4,3,10]}' },
    { label: 'Already consecutive', input: '{"stones":[1,2,3]}' },
    { label: 'Unsorted input, same answer', input: '{"stones":[30,1,15]}' },
    { label: 'Full run of stones', input: '{"stones":[1,2,3,4,5,6,7,8,9,10]}' },
    { label: 'Long run: ten stones', input: '{"stones":[17,30,23,12,1,15,7,4,21,3]}' },
  ],
}

export default function MovingStones() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label="Sorted stones" length={step.sorted.length} valueAt={i => step.sorted[i]} active={step.i}
      roleAt={i => (step.i < 0 ? '' : i === step.i ? 'l' : i === step.j ? 'r' : i > step.i && i < step.j ? 'window' : '')} />
    <output aria-label="Result">{`Window from l to r holds ${step.j >= 0 && step.i >= 0 ? step.j - step.i + 1 : 0} stones. Fewest so far: ${step.least ?? '-'}. Most: ${step.most ?? '-'}.`}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>An endpoint stone may only move to an empty cell that is strictly inside the span, so the outer gaps decide the most moves.</p>
    <p>For the fewest moves, the best plan keeps as many stones as possible inside one window of span n. The pointers l and r mark that window as it slides right.</p>
  </>} />
}
