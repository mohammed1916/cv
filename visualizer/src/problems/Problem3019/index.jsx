import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'init', label: 'Setup', description: "Start with zero changes." },
    { id: 'scan', label: 'Compare', description: "Compare adjacent letters ignoring case." },
    { id: 'count', label: 'Count', description: "Count a key change." },
    { id: 'done', label: 'Result', description: "Return the count." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON object: {\"s\": \"...\"} (1 to 100 English letters)",
  url: "https://leetcode.com/problems/number-of-changing-keys/",
  complexity: "O(n) time and O(1) extra space.",
  question: "Count how many times the typed key changes when letter case is ignored.",
  approaches: [
    { name: "Compare neighbours ignoring case", intuition: "Scan the string and count each position where the lower-case letter differs from the previous one.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Case flips only", input: "{\"s\": \"xXyYzz\"}" },
    { label: "Alternating case", input: "{\"s\": \"MmMnNn\"}" },
    { label: "Single letter", input: '{"s":"a"}' },
    { label: "Edge letters in both cases", input: '{"s":"Az"}' },
    { label: "Maximum length, mixed case", input: '{"s":"aAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaA"}' },
    { label: "Long run: 100 letters", input: '{"s":"zVLTrJKsveGYnnNHRhWtjReEveZhZlPKhfYEksbvlNvnXbrCKulHEAxBiWPzsMTiuMMdBNSEDchnUjilZqwgHtPjhfPuHTTWZZUU"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
      <IndexedSequence label={"Characters of s"} length={step.seq.length} valueAt={i => step.seq[i]} active={step.index} />
      <dl className="algorithm-workspace__stats">
        {Object.entries(step.stats || {}).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{typeof value === 'object' ? JSON.stringify(value) : String(value)}</dd></div>)}
      </dl>
      <p role="status">{step.message}</p>
      <p>Result: <output>{JSON.stringify(run.result)}</output></p>
    </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function Problem3019() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{"A key change is a switch to a different key. Case does not matter, so each adjacent pair is compared after lowercasing."}</p>
      <p>{step.message}</p>
    </>}
  />
}
