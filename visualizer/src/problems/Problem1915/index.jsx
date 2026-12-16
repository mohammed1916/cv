import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1915',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Word of letters a to j (e.g. abab)',
  url: 'https://leetcode.com/problems/number-of-wonderful-substrings/',
  complexity: 'O(n · 10) time: each position checks its own mask and the ten masks one bit away. Space is 2^10 counters.',
  question: "Count substrings in which at most one letter appears an odd number of times.",
  approaches: [
    { name: "Prefix parity masks", intuition: "Store the parity mask of each prefix; a substring is wonderful when its two prefix masks differ in at most one bit.", time: "O(n * 10)", space: "O(1024)" },
  ],
  examples: [
    { label: 'Two letters', input: 'ab' },
    { label: 'Repeats', input: 'abab' },
    { label: 'Single letter', input: 'a' },
    { label: 'Repeated letter', input: 'jjjj' },
    { label: 'Long run: 16 letters', input: 'ifebidihgjabcfij' },
  ],
}

export default function Problem1915Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <>
      <table aria-label="Prefix parity masks" style={{ borderCollapse: 'collapse' }}>
        <thead><tr><th>Position</th><th>Letter</th><th>Mask (bit 0 = a … bit 9 = j)</th><th>Equal</th><th>One bit apart</th><th>Total</th></tr></thead>
        <tbody>{run.input.word.split('').map((ch, i) => {
          const done = step.i >= i
          const current = step.i === i
          return <tr key={i} style={{ background: current ? 'color-mix(in srgb, var(--primary) 18%, transparent)' : 'transparent', opacity: done ? 1 : 0.5 }}>
            <td>{i + 1}</td><td>{ch}</td><td style={{ fontFamily: 'monospace' }}>{done && current ? step.mask : ''}</td><td>{current ? step.same : ''}</td><td>{current ? step.oneOff : ''}</td><td>{current ? step.answer : ''}</td>
          </tr>
        })}</tbody>
      </table>
      <p>A substring is wonderful when its letters have at most one odd count, which means two prefix masks differ in at most one bit.</p>
      {step.result !== undefined && <output aria-label="Total">Wonderful substrings: {step.result}</output>}
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
