import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const LETTERS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i))

const definition = {
  number: '1974',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Lowercase word (e.g. bza)',
  url: 'https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/',
  complexity: 'O(n) time for a word of n letters, with constant work per letter.',
  question: "Find the minimum time needed to type a word on a circular typewriter where each letter costs the shorter way around plus one press.",
  approaches: [
    { name: "Circular distance sum", intuition: "Sum the shorter circular distance between consecutive letters, plus one press for each letter.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Wrap backward', input: 'az' },
    { label: 'Opposite letters tie', input: 'an' },
  ],
}

export default function Problem1974Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => <>
      <div aria-label="Typewriter dial" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, maxWidth: 360 }}>
        {LETTERS.map((ch, i) => <span key={ch} style={{
          width: 28, height: 28, display: 'grid', placeItems: 'center', borderRadius: 14,
          border: '1px solid var(--border)',
          background: i === step.pointer ? 'var(--primary)' : i === step.target ? 'color-mix(in srgb, var(--primary) 30%, var(--surface2))' : 'var(--surface2)',
          color: i === step.pointer ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>{ch}</span>)}
      </div>
      <p>Pointer on <strong>{LETTERS[step.pointer]}</strong>{step.letter ? <> , next letter <strong>{step.letter}</strong> ({step.moves} move{step.moves === 1 ? '' : 's'})</> : ''}.</p>
      <output aria-label="Seconds so far">Seconds: {step.seconds}</output>
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
