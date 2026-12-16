import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1963',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Even-length string of [ and ] (e.g. ][][)',
  url: 'https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/',
  complexity: 'O(n) time and O(1) extra space: one scan with a running count.',
  question: "Find the fewest swaps that make a bracket string balanced.",
  approaches: [
    { name: "Count unmatched closers", intuition: "Scan with a count of open brackets; every unmatched closer needs one swap, and each swap fixes two.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'One swap', input: ']][[' },
    { label: 'Three swaps', input: ']]]]][[[[[' },
    { label: 'Already balanced', input: '[[]]' },
    { label: 'One reversed pair', input: '[]][' },
    { label: 'Long run: 22 characters', input: '[][[]]][[][]][][[[[]]]' },
  ],
}

export default function Problem1963Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <>
      <div aria-label="Brackets" style={{ display: 'flex', gap: 4 }}>
        {[...run.input.s].map((ch, i) => {
          const st = step.status[i]
          return <span key={i} style={{ width: 34, height: 40, display: 'grid', placeItems: 'center', fontFamily: 'monospace', fontSize: '1.2rem', borderRadius: 6, border: i === step.i ? '2px solid var(--primary)' : '1px solid var(--border)', background: st === 'unmatched' ? 'color-mix(in srgb, var(--danger, #dc2626) 18%, var(--surface2))' : st === 'matched' ? 'color-mix(in srgb, var(--success, #16a34a) 18%, var(--surface2))' : st === 'open' ? 'color-mix(in srgb, var(--primary) 12%, var(--surface2))' : 'var(--surface2)' }}>{ch}</span>
        })}
      </div>
      <p>Green: a ] matched an earlier [. Red: a ] with nothing open before it. Blue: a [ still waiting.</p>
      <output aria-label="Open and unmatched">Open: {step.open} · unmatched ]: {step.unmatched}</output>
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
