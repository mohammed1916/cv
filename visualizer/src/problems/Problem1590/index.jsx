import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { code, python, pythonLineMap, parseInput, buildTrace, phases, examples } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  question: "Remove the shortest subarray so that the total sum is divisible by p.",
  intuition: "Track prefix remainders. A removed run fixes the total exactly when its remainder equals the total remainder, and the latest earlier prefix with that remainder gives the shortest run.",
  approaches: [
    { name: "Prefix remainders in a map", intuition: "Find the latest earlier prefix with the required remainder, so the gap between them is the removed subarray.", time: "O(n)", space: "O(min(n, p))" },
  ],
  number: '1590', phases, parse: parseInput, build: buildTrace, code, python, pythonLineMap, examples,
  inputLabel: 'Object with nums and p (JSON)',
  url: 'https://leetcode.com/problems/make-sum-divisible-by-p/',
  complexity: 'O(n) time with a map of prefix remainders, and O(min(n, p)) extra space.',
}

export default function SumDivisibleVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
    const s = step.snapshot
    const rows = run.input.nums.slice(0, (s.r ?? -1) + 1).map((v, i) => ({ position: i, value: v }))
    return <>
      <IndexedSequence label={`Array (sum mod ${s.p} must become ${0})`} length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={s.r ?? -1}
        roleAt={i => (s.l !== undefined && i === s.l ? 'l' : s.r !== undefined && i === s.r ? 'r' : (s.l !== undefined && i > s.l && i < s.r ? 'removed' : ''))} />
      <RecordStateTable label="Positions scanned" columns={['position', 'value']} rows={rows} activeRow={s.r ?? -1} />
      <p>Total remainder to remove: <strong>{s.total}</strong>. Shortest removal so far: <strong>{s.best === run.input.nums.length ? 'none yet' : s.best}</strong>.</p>
    </>
  }} renderReasoning={({ step }) => <>
    <p><strong>Prefix remainders:</strong> a subarray removal fixes the total when its remainder equals the total remainder, so a map from earlier prefix remainders finds the shortest one.</p>
    <p>{step.message}</p>
  </>} />
}
