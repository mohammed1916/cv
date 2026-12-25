import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1950',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of integers (e.g. [3,1,2])',
  url: 'https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/',
  complexity: 'O(n) time with two monotonic stacks and one spread pass. The visualization caps n at 12.',
  question: "For every subarray length, find the largest value among the minimums of all subarrays of that length.",
  approaches: [
    { name: "Monotonic stack per element", intuition: "For each element, find the widest range where it is the minimum, then record the best value for each length.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Small mix', input: '[3,1,2]' },
    { label: 'Equal values', input: '[2,2,2]' },
    { label: 'Single value', input: '[5]' },
    { label: 'Extreme values', input: '[-100000,100000]' },
    { label: 'Long run: 12 values', input: '[24419,-75557,92336,-1423,83048,1702,20896,-53926,-81550,6331,16433,-51824]' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const n = run.input.nums.length
      return <>
        <IndexedSequence label="Values" length={n} valueAt={i => run.input.nums[i]} active={step.i}
          roleAt={i => {
            if (!step.span) return ''
            const [from, to] = step.span
            if (i === from - 1) return 'l'
            if (i === to + 1) return 'r'
            if (i >= from && i <= to) return 'window'
            return ''
          }} />
        <table aria-label="Best minimum per window size" style={{ borderCollapse: 'collapse' }}>
          <thead><tr><th>Window size</th>{Array.from({ length: n }, (_, k) => <th key={k}>{k + 1}</th>)}</tr></thead>
          <tbody><tr><th>Best</th>{Array.from({ length: n }, (_, k) => <td key={k} style={{ border: '1px solid var(--border)', padding: '2px 6px', textAlign: 'center', background: step.best && step.best[k + 1] ? 'var(--surface2)' : 'transparent' }}>{step.best && step.best[k + 1] ? step.best[k + 1] : '·'}</td>)}</tr></tbody>
        </table>
        <p>Shaded window: the span where the current value is the smallest. The outlines l and r mark the nearest smaller values on either side.</p>
      </>
    }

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

export default function Problem1950Visualizer() {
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
