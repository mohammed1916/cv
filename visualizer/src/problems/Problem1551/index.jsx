import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const cell = { minWidth: 36, textAlign: 'center', border: '1px solid var(--border)', padding: 4, fontFamily: 'monospace' }

const definition = {
  number: '1551',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Length n (one integer)',
  url: 'https://leetcode.com/problems/minimum-operations-to-make-array-equal/',
  complexity: 'O(n) time for the loop over the lower half, and O(n) space for the array view.',
  question: "Find the minimum number of operations to make all values equal in an arithmetic sequence.",
  approaches: [
    { name: "Pair symmetric values", intuition: "Each value in the lower half needs the gap to the middle, and those gaps sum to the answer.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Smallest n', input: '1' },
    { label: 'Two entries', input: '2' },
    { label: 'Even count', input: '4' },
    { label: 'Odd count', input: '5' },
    { label: 'Ten', input: '10' },
    { label: 'Largest n', input: '100' },
  ],
}

export default function MinimumOperationsEqual() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
    const { arr, target, index, need, ops } = step.snapshot
    return <>
      <div aria-label="Array values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {arr.map((v, i) => <div key={i} style={{ ...cell, background: i === index ? 'var(--surface2)' : 'transparent', borderWidth: i === index ? 2 : 1 }}>{v}</div>)}
      </div>
      <p>Every value must reach <strong>{target}</strong>. Running operations: <strong>{ops}</strong>{need !== undefined && <> · this step's deficit: <strong>{need}</strong></>}</p>
    </>
  }} renderReasoning={() => <>
    <p><strong>Key idea:</strong> the values are the first n odd numbers, so their average is n. Each operation moves one unit, so the lower half's total deficit to n is the answer.</p>
    <p>The upper half needs the same amount lowered, so counting one half is enough.</p>
  </>} />
}
