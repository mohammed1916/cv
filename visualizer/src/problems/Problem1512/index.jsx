import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, phases, code, python } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1512',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers (JSON)',
  url: 'https://leetcode.com/problems/number-of-good-pairs/',
  complexity: 'O(n) expected time and O(n) space: one pass with a count for each value already seen.',
  question: 'Count pairs of equal values with the first index smaller than the second.',
  intuition: 'Each value adds the number of earlier equal values to the answer. Reading that count before storing the value keeps an index from pairing with itself.',
  approaches: [
    { name: 'Count map', intuition: 'Each value adds the number of earlier equal values to the answer.', time: 'O(n) expected', space: 'O(n)' },
  ],
  examples: [
    { label: 'Repeats across the array', input: '[4,2,4,4,2,9]' },
    { label: 'Interleaved values', input: '[8,6,8,6,8,6]' },
    { label: 'Single value', input: '[9]' },
    { label: 'Descending run', input: '[10,10,3,10,1]' },
    { label: 'Value range limits', input: '[1,100,1,100]' },
    { label: 'Long run: 60 values', input: '[1,8,2,9,3,10,4,11,5,12,6,13,7,1,8,2,9,3,10,4,11,5,12,6,13,7,1,8,2,9,3,10,4,11,5,12,6,13,7,1,8,2,9,3,10,4,11,5,12,6,13,7,1,8,2,9,3,10,4,11]' },
  ],
}

export default function NumberOfGoodPairs() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => {
      const { index, value, seen, good } = step.snapshot
      return <>
        <div role="img" aria-label="Array values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {run.input.map((v, i) => <div key={i} style={{
            minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
            border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
            background: i === index ? 'var(--surface2)' : 'transparent', color: 'var(--text)',
          }}><div>{v}</div><small>{i}</small></div>)}
        </div>
        <table aria-label="Counts seen" style={{ fontFamily: 'monospace', borderCollapse: 'collapse', marginTop: 8 }}>
          <thead><tr><th>value</th><th>count so far</th></tr></thead>
          <tbody>{seen.length === 0 ? <tr><td colSpan={2}>empty</td></tr> : seen.map(entry =>
            <tr key={entry.value}><td>{entry.value}{entry.value === value ? ' ←' : ''}</td><td>{entry.count}</td></tr>)}</tbody>
        </table>
        <p>Good pairs so far: <strong>{good}</strong></p>
      </>
    }}
    renderReasoning={() => <>
      <p><strong>Count before storing.</strong> Each earlier equal value forms one pair with the current index. Reading the count before incrementing keeps an index from pairing with itself.</p>
      <p><strong>Why a map:</strong> the count for a value is found in constant expected time, so one pass suffices.</p>
    </>} />
}
