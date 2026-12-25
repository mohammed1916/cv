import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'List the occurrences of both patterns.' },
    { id: 'advance', label: 'Advance', description: 'Move the b pointer past starts that are too far left.' },
    { id: 'match', label: 'Match', description: 'The next b start is within k of this a start.' },
    { id: 'miss', label: 'Miss', description: 'No b start is close enough.' },
    { id: 'done', label: 'Complete', description: 'Report the beautiful indices.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s, a, b and k (JSON)',
  url: 'https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/',
  complexity: 'O(n + m) time after finding occurrences, and O(n) space. The visualization caps s at 40 letters.',
  question: "Find the indices in a string where pattern a occurs with a nearby occurrence of pattern b, for a large string.",
  approaches: [
    { name: "Occurrences then two pointers", intuition: "Find occurrences of each pattern and sweep both lists with two pointers.", time: "O(n + m)", space: "O(n)" },
    { name: "Nested check", intuition: "Check every pair of occurrences directly against the distance limit.", time: "O(n\u00b7m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two windows, one edit', input: '{"s":"bbbaab","a":"ba","b":"bb","k":1}' },
    { label: 'Repeated z, budget three', input: '{"s":"zzzz","a":"z","b":"zz","k":3}' },
    { label: "Single letter", input: '{"s":"a","a":"a","b":"b","k":0}' },
    { label: "Equal patterns", input: '{"s":"aaaa","a":"a","b":"a","k":2}' },
    { label: "No occurrence", input: '{"s":"abcd","a":"x","b":"yz","k":3}' },
    { label: "Long run: 40 letters", input: '{"s":"babaccabacabcaacaccbabcacaaaacaccacccaba","a":"ab","b":"abc","k":20}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Characters of s" length={run.input.s.length} valueAt={i => run.input.s[i]} roleAt={i => (step.found.includes(i) ? 'beautiful' : '')} active={step.index} />
    <output aria-label="Pointer">{`Pointer into b starts: ${step.p}. Beautiful so far: [${step.found.join(', ')}]`}</output>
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

export default function BeautifulIndicesII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Both occurrence lists are sorted, so as the starts of a move right the nearest candidate start of b only moves right too.</p>
    <p>One pointer sweep therefore finds each answer in amortized constant time after the occurrences are listed.</p>
  </>} />
}
