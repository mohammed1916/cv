import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1967',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with patterns and word (e.g. {"patterns":["ab","cd","a"],"word":"xaby"})',
  url: 'https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/',
  complexity: 'O(p * m * n) with a naive substring test, where p patterns of length up to m are searched in a word of length n. The visualization caps sizes at 8 patterns and 30 characters.',
  question: "Count the patterns that appear as contiguous substrings of a word.",
  approaches: [
    { name: "Substring check per pattern", intuition: "Check each pattern against the word with a substring search.", time: "O(p * n * m)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two found', input: '{"patterns":["ab","cd","a"],"word":"xaby"}' },
    { label: 'None found', input: '{"patterns":["z"],"word":"abc"}' },
    { label: 'Single letter match', input: '{"patterns":["a"],"word":"a"}' },
    { label: 'Duplicate patterns', input: '{"patterns":["ab","ab"],"word":"abab"}' },
    { label: 'Long run: eight patterns', input: '{"patterns":["ab","cd","ef","gh","xy","q","zz","abc"],"word":"qbyhebgdabyzqxgzqxyhafydaxyhaf"}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <p style={{ fontFamily: 'monospace' }}>word: {run.input.word}</p>
      <ul aria-label="Patterns checked" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 6 }}>
        {run.input.patterns.map((p, i) => {
          const check = step.checks[i]
          return <li key={i} style={{ display: 'flex', gap: 10, padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: check ? (check.hit ? 'color-mix(in srgb, var(--success, #16a34a) 18%, var(--surface2))' : 'var(--surface2)') : 'var(--surface2)', opacity: check ? 1 : 0.5 }}>
            <code>{p}</code><span>{check ? (check.hit ? 'found' : 'not found') : 'not checked yet'}</span>
          </li>
        })}
      </ul>
      <output aria-label="Found count">Found: {step.found}</output>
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

export default function Problem1967Visualizer() {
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
