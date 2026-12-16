import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyGuide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { EXAMPLE_INPUTS } from './learningSteps.js'

const definition = {
  number: '1523',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with low and high (JSON)',
  url: 'https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/',
  complexity: 'O(1) time and O(1) space: two floor divisions replace any loop over the interval.',
  question: 'Count the odd integers in an inclusive range.',
  intuition: 'The odd count up to a value is a floor division by two. Subtract the count below low from the count up to high.',
  approaches: [
    { name: 'Formula', intuition: 'The count of odd numbers up to a value is a floor division by two.', time: 'O(1)', space: 'O(1)' },
  ],
  examples: EXAMPLE_INPUTS.map(({ label, input }) => ({ label, input: JSON.stringify(input) })),
}

export default function OddInterval() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => {
      const { low, high, upto, below, answer } = step.snapshot
      const short = high - low <= 20
      const values = []
      for (let x = low; x <= high && short; x++) values.push(x)
      return <>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <div><small>Odd integers 0 to high</small><div style={{ fontFamily: 'monospace' }}>{upto ?? '…'}</div></div>
          <div><small>Odd integers below low</small><div style={{ fontFamily: 'monospace' }}>{below ?? '…'}</div></div>
          <div><small>Answer</small><div style={{ fontFamily: 'monospace' }}>{answer ?? '…'}</div></div>
        </div>
        {short ? <div role="img" aria-label="Integers in the interval" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 8 }}>
          {values.map(x => <div key={x} style={{
            minWidth: 30, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box',
            border: '1px solid var(--border)', background: x % 2 === 1 ? 'var(--surface2)' : 'transparent',
          }}>{x}</div>)}
        </div> : <p>The interval is too long to list. The formula uses only the two bounds.</p>}
        <p>Interval [{run.input.low}, {run.input.high}]</p>
      </>
    }}
    renderReasoning={() => <>
      <p><strong>Prefix trick:</strong> the odd integers in 0..n number (n + 1) // 2, so subtracting the count below low leaves the interval.</p>
      <p><strong>No loop:</strong> the bounds can reach 10^9, so the trace never enumerates the interval.</p>
    </>} />
}
