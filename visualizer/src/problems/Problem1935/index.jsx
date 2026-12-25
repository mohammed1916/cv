import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1935',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with text (words separated by single spaces) and broken (distinct letters)',
  url: 'https://leetcode.com/problems/maximum-number-of-words-you-can-type/',
  complexity: 'O(total length) time using a set of broken letters.',
  question: "Count the words in a sentence that can be typed when some letters are broken.",
  approaches: [
    { name: "Set lookup per word", intuition: "Store broken letters in a set and count words with no broken letter.", time: "O(total length)", space: "O(26)" },
  ],
  examples: [
    { label: 'Mixed words', input: '{"text":"tree sun gold","broken":"xq"}' },
    { label: 'All broken', input: '{"text":"red blue","broken":"e"}' },
    { label: 'No broken keys', input: '{"text":"tree","broken":""}' },
    { label: 'Repeated word', input: '{"text":"tree tree","broken":"x"}' },
    { label: 'Long run: ten words', input: '{"text":"notgh zwn rwn xkz zul tu ebszgf fm ihw elqxkh","broken":"zq"}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <p>Broken letters: <strong>{run.input.broken || 'none'}</strong></p>
      <ul aria-label="Words checked" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 6 }}>
        {step.verdicts.map((v, i) => <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: v.ok ? 'color-mix(in srgb, var(--success, #16a34a) 18%, var(--surface2))' : 'var(--surface2)' }}>
          <strong style={{ fontFamily: 'monospace' }}>{v.word}</strong>
          <span>{v.ok ? 'typable' : `blocked by ${v.bad}`}</span>
        </li>)}
      </ul>
      <output aria-label="Typable count">Typable so far: {step.typable}</output>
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

export default function Problem1935Visualizer() {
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
