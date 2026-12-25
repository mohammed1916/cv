import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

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

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => <>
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
    </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1974Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
