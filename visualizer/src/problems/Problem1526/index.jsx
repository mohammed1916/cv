import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1526',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Target heights (JSON array of integers)',
  url: 'https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/',
  complexity: 'O(n) time and O(1) extra space: one pass comparing each height with the one before it.',
  question: "Find the fewest increments of subarrays needed to build a target array from zeros.",
  intuition: 'Every rise above the previous height needs new layers that start there. Drops cost nothing, because the layers already placed can stop earlier.',
  approaches: [
    { name: "Sum of rises", intuition: "The answer is the first value plus every positive step up between neighbours.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Zero target', input: '[0,0,0,0]' },
    { label: 'Plateau', input: '[2,2,2,2,2]' },
    { label: 'Strict descent', input: '[6,5,4,3]' },
    { label: 'Single bar', input: '[9]' },
    { label: 'Valley refill', input: '[5,0,5]' },
    { label: 'Spike and drop', input: '[1,7,0,7]' },
  ],
}

export default function MinIncrements() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
    const { heights, index, previous } = step.snapshot
    const max = Math.max(1, ...heights)
    return <>
      <div role="img" aria-label="Target heights as columns" style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 180 }}>
        {heights.map((h, i) => <div key={i} data-index={i} style={{ width: 44, textAlign: 'center', fontFamily: 'monospace' }}>
          <div style={{ height: `${(h / max) * 140}px`, background: i === index ? 'var(--surface2)' : i < (index ?? -1) ? 'var(--surface2)' : 'var(--surface2)', border: '1px solid var(--border)', boxSizing: 'border-box' }} />
          <div>{h}</div><small>{i}</small>
        </div>)}
      </div>
      <p>{index === null ? 'Starting line at height 0.' : `Previous height ${previous}, current height ${heights[index]}.`}</p>
      <p>Running total: <strong>{step.snapshot.total}</strong></p>
    </>
  }} renderReasoning={() => <>
    <p><strong>Layer view:</strong> each operation adds one layer to a stretch of the line, so a rise of r above the previous height must start r new layers.</p>
    <p><strong>Why drops cost nothing:</strong> when a height falls or stays level, the layers already placed can simply stop earlier, so only rises are paid for.</p>
  </>} />
}
