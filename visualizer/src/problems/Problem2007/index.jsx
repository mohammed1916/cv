import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2007',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Changed array (JSON)',
  url: 'https://leetcode.com/problems/find-original-array-from-doubled-array/',
  complexity: 'O(n log n) time for the sort and O(n) for the count map.',
  question: "Recover an original array from a doubled array that contains each original value and its double.",
  approaches: [
    { name: "Sort and match smallest", intuition: "Sort the values and match each smallest unmatched value with its double.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Doubled', input: '[1,1,2,2]' },
    { label: 'Chained', input: '[2,4,4,8]' },
    { label: 'Missing double', input: '[1,3,6,8]' },
    { label: 'Zeros', input: '[0,0,0,0]' },
    { label: 'Odd length', input: '[5,10,20]' },
  ],
}

export default function FindOriginalArray() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ step }) => {
    const { changed, value, original, counts } = step.snapshot
    return <>
      <p>Remaining counts (value × copies): {counts.length ? counts.map(([v, c]) => `${v}×${c}`).join(' · ') : 'none left'}</p>
      <p>Smallest unmatched value: <strong>{value ?? '-'}</strong>{value !== null ? `, its double ${2 * value}` : ''}.</p>
      <p>Originals so far: <strong>{original.length ? original.join(', ') : 'none'}</strong></p>
      <p>Input length {changed.length}: {changed.length % 2 ? 'odd, so no answer' : 'even, so matching is possible'}.</p>
    </>
  }} renderReasoning={() => <p>The smallest remaining value cannot be a double of anything left, so it must be an original and its double must be present. Repeating this from the smallest value decides the answer.</p>} />
}
