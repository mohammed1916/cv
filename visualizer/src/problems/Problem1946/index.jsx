import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1946',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with num (digits) and change (ten digits 0 to 9)',
  url: 'https://leetcode.com/problems/largest-number-after-mutating-substring/',
  complexity: 'O(n) time: one scan to find the start and one pass over the block.',
  question: "Change at most one contiguous block of digits using a digit map so that the resulting number is as large as possible.",
  approaches: [
    { name: "Greedy from first increase", intuition: "Start the block at the first digit the map raises and keep going while the map does not lower it.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Stop before a decrease', input: '{"num":"3427","change":[0,1,2,3,9,5,6,1,8,9]}' },
    { label: 'No raise possible', input: '{"num":"9081","change":[0,1,2,3,4,5,6,7,8,9]}' },
    { label: 'Mutation begins with a zero', input: '{"num":"0470","change":[6,1,2,3,8,5,6,7,8,9]}' },
    { label: 'Single digit', input: '{"num":"0","change":[5,1,2,3,4,5,6,7,8,9]}' },
    { label: 'Equal mapping keeps the block', input: '{"num":"1313","change":[0,2,2,3,4,5,6,7,8,9]}' },
    { label: 'Longest allowed input: twelve digits', input: '{"num":"208190420713","change":[4,9,1,6,0,3,8,2,5,7]}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <div aria-label="Digits" style={{ display: 'flex', gap: 6 }}>
        {step.digits.map((d, i) => {
          const inBlock = step.start >= 0 && i >= step.start && step.mutated.includes(i)
          const current = i === step.i
          return <div key={i} style={{ width: 44, textAlign: 'center', borderRadius: 6, padding: '6px 0', border: current ? '2px solid var(--primary)' : '1px solid var(--border)', background: inBlock ? 'color-mix(in srgb, var(--success, #16a34a) 22%, var(--surface2))' : 'var(--surface2)' }}>
            <div style={{ fontSize: '.7rem', color: 'var(--text-muted)' }}>{run.input.num[i]} → {run.input.change[Number(run.input.num[i])]}</div>
            <strong style={{ fontSize: '1.2rem' }}>{d}</strong>
          </div>
        })}
      </div>
      <p>Mapping row shows each digit and its image. Green digits were mutated.</p>
      {step.result !== null && <output aria-label="Result">Result: {step.result}</output>}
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

export default function Problem1946Visualizer() {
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
