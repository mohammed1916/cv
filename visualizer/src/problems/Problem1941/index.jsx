import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1941',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Lowercase string (e.g. xxyyzz)',
  url: 'https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/',
  complexity: 'O(n) time and O(1) extra space, since there are at most 26 letters.',
  question: "Decide whether every letter that appears in a string occurs the same number of times.",
  approaches: [
    { name: "Count and compare", intuition: "Count letters and check that all nonzero counts are equal.", time: "O(n)", space: "O(26)" },
  ],
  examples: [
    { label: 'Equal counts', input: 'xxyyzz' },
    { label: 'Unequal counts', input: 'xxxyz' },
    { label: 'Single letter', input: 'a' },
    { label: 'Equal counts, four letters', input: 'aabbccdd' },
    { label: 'Long run: 40 letters', input: 'edyxwbabatydmjkvyhqfibylgfwdgxorcnklinqt' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
      const entries = Object.entries(step.count).sort(([a], [b]) => a.localeCompare(b))
      return <>
        <div aria-label="Letter counts" style={{ display: 'grid', gap: 6 }}>
          {entries.length === 0 && <em>No letters counted yet.</em>}
          {entries.map(([letter, n]) => <div key={letter} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <strong style={{ width: 22 }}>{letter}</strong>
            <div style={{ height: 16, width: n * 22, borderRadius: 4, background: letter === step.letter ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
            <span>{n}</span>
          </div>)}
        </div>
        {step.distinct && <p>Distinct frequencies: <strong>{step.distinct.join(', ')}</strong></p>}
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

export default function Problem1941Visualizer() {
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
