import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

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
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <div aria-label="Brackets" style={{ display: 'flex', gap: 4 }}>
        {[...run.input.s].map((ch, i) => {
          const st = step.status[i]
          return <span key={i} style={{ width: 34, height: 40, display: 'grid', placeItems: 'center', fontFamily: 'monospace', fontSize: '1.2rem', borderRadius: 6, border: i === step.i ? '2px solid var(--primary)' : '1px solid var(--border)', background: st === 'unmatched' ? 'color-mix(in srgb, var(--danger, #dc2626) 18%, var(--surface2))' : st === 'matched' ? 'color-mix(in srgb, var(--success, #16a34a) 18%, var(--surface2))' : st === 'open' ? 'color-mix(in srgb, var(--primary) 12%, var(--surface2))' : 'var(--surface2)' }}>{ch}</span>
        })}
      </div>
      <p>Green: a ] matched an earlier [. Red: a ] with nothing open before it. Blue: a [ still waiting.</p>
      <output aria-label="Open and unmatched">Open: {step.open} · unmatched ]: {step.unmatched}</output>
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

export default function Problem1963Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
