import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1936',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with rungs (strictly increasing) and dist (e.g. {"rungs":[2,5,9],"dist":3})',
  url: 'https://leetcode.com/problems/add-minimum-number-of-rungs/',
  complexity: 'O(n) time: one pass over the rungs with a constant-time division for each gap.',
  question: "Find the fewest rungs to add to a ladder so that the climb between any two consecutive rungs does not exceed a given distance.",
  approaches: [
    { name: "Greedy gap fill", intuition: "For each gap larger than the maximum climb, add ceiling(gap / climb) minus one rungs.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Single rung within reach', input: '{"rungs":[1],"dist":1}' },
    { label: 'First rung far above the ground', input: '{"rungs":[10],"dist":3}' },
    { label: 'Exact multiples', input: '{"rungs":[4,8],"dist":2}' },
    { label: 'Gap that is not a multiple', input: '{"rungs":[5],"dist":2}' },
    { label: 'Gap equal to and one over the limit', input: '{"rungs":[3,7],"dist":3}' },
    { label: 'Wide limit, consecutive rungs', input: '{"rungs":[1,2,3,10],"dist":10}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const top = Math.max(...run.input.rungs, 1)
      return <>
        <div aria-label="Ladder" style={{ position: 'relative', height: 220, width: 120, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)' }}>
          {run.input.rungs.map(r => <div key={r} style={{ position: 'absolute', left: 10, right: 10, bottom: `${(r / (top + 1)) * 200}px`, borderTop: '3px solid var(--text)' }}>
            <small style={{ position: 'absolute', right: 0, top: -16 }}>{r}</small>
          </div>)}
          {step.from >= 0 && <div aria-label="Current climb" style={{ position: 'absolute', left: 50, width: 4, bottom: `${(step.from / (top + 1)) * 200}px`, height: `${((step.to - step.from) / (top + 1)) * 200}px`, background: step.need ? 'var(--danger, #dc2626)' : 'var(--primary)' }} />}
        </div>
        <p>Dist per climb: <strong>{run.input.dist}</strong>. Climb from {step.from < 0 ? '-' : step.from} to {step.to < 0 ? '-' : step.to}, gap {step.gap}.</p>
        <output aria-label="Rungs added">Added so far: {step.added}</output>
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

export default function Problem1936Visualizer() {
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
