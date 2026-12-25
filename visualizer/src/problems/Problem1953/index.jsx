import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1953',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of milestone counts (e.g. [4,1,1])',
  url: 'https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/',
  complexity: 'O(n) time and O(1) extra space for the sum and maximum.',
  intuition: 'The largest project caps the weeks. Every other milestone can separate two of its weeks, so a dominant project gets at most rest plus one more week than the rest combined.',
  question: "Find the maximum number of weeks you can work on projects with a given number of milestones each, without working on two milestones of a row in one week.",
  approaches: [
    { name: "Greedy formula", intuition: "The largest project caps the weeks; if it outnumbers the rest by more than one, add rest plus one, otherwise add everything.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Capped by the largest', input: '[4,1,1]' },
    { label: 'Balanced', input: '[2,3,2]' },
    { label: 'Single project at the limit', input: '[30]' },
    { label: 'Equal projects', input: '[5,5,5]' },
    { label: 'Long run: eight projects', input: '[17,2,7,28,1,26,19,24]' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const max = Math.max(...run.input.milestones)
      return <>
        <div aria-label="Milestones per project" style={{ display: 'grid', gap: 6 }}>
          {run.input.milestones.map((m, i) => <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ width: 80 }}>Project {i}</span>
            <div style={{ height: 16, width: m * 18, borderRadius: 4, background: m === max && step.largest !== null ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
            <span>{m}</span>
          </div>)}
        </div>
        {step.rest !== null && <p>Largest: <strong>{step.largest}</strong>; rest: <strong>{step.rest}</strong></p>}
        {step.result !== null && <output aria-label="Weeks">Weeks: {step.result}</output>}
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

export default function Problem1953Visualizer() {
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
