import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'init', label: 'Setup', description: "Create the top lists." },
    { id: 'scan', label: 'Run', description: "Find the next run of one letter." },
    { id: 'run', label: 'Run length', description: "Measure the run." },
    { id: 'candidate', label: 'Candidate', description: "Insert a candidate length." },
    { id: 'answer', label: 'Letter', description: "Check a letter with three candidates." },
    { id: 'done', label: 'Result', description: "Return the answer." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON object: {\"s\": \"...\"} (3 to 60 lowercase letters for this view)",
  url: "https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-i/",
  complexity: "O(n) time and O(1) extra space for the 26-letter lists. The visualization caps s at 60 characters; LeetCode allows 3 to 50.",
  question: "Find the longest substring made only of one repeated letter that occurs at least three times.",
  approaches: [
    { name: "Run lengths per letter", intuition: "Collect the run lengths of each letter, and take the largest length that appears in at least three runs (or three overlapping copies).", time: "O(n)", space: "O(n)" },
    { name: "Brute force substrings", intuition: "Check every substring for being special and count occurrences.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: "Long run", input: "{\"s\": \"bbbbbb\"}" },
    { label: "Two runs", input: "{\"s\": \"xyzzyzz\"}" },
    { label: "Three letters", input: '{"s":"abc"}' },
    { label: "Longest allowed run", input: '{"s":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}' },
    { label: "Equal run lengths", input: '{"s":"aabbcc"}' },
    { label: "Long run: 60 letters", input: '{"s":"ydnasttucqrttzslyoerwjopwzstkavzgygtnfttrpamttbxgeoziddhvaim"}' },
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

export default function Problem2981() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{"A run of length r contributes lengths r, r-1 and r-2 as candidates. The third largest candidate per letter is the longest length that occurs three times."}</p>
      <p>{step.message}</p>
    </>}
  />
}
