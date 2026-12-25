import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the search for both patterns.' },
    { id: 'match', label: 'Match', description: 'A start of a has a start of b close enough.' },
    { id: 'miss', label: 'Miss', description: 'No start of b is close enough to this start of a.' },
    { id: 'done', label: 'Complete', description: 'Report the beautiful indices.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s, a, b and k (JSON)',
  url: 'https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/',
  complexity: 'O(n * m) time in this direct scan, and O(n) space. The visualization caps s at 40 letters.',
  question: "Find the indices in a string where pattern a occurs with a nearby occurrence of pattern b.",
  approaches: [
    { name: "Find occurrences then nested check", intuition: "Find every occurrence of both patterns and check each pair against the distance limit.", time: "O(n\u00b7m)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two words in a short string', input: '{"s":"dogdogcat","a":"dog","b":"cat","k":2}' },
    { label: 'All a letters, zero edits', input: '{"s":"aaaaaa","a":"aa","b":"a","k":0}' },
    { label: "Single letter", input: '{"s":"a","a":"a","b":"b","k":0}' },
    { label: "Equal patterns", input: '{"s":"aaaa","a":"a","b":"a","k":2}' },
    { label: "No occurrence", input: '{"s":"abcd","a":"x","b":"yz","k":3}' },
    { label: "Long run: 40 letters", input: '{"s":"bcbcaacbcabcaccbbbcabcacabcacaaaccbacccb","a":"ab","b":"abc","k":20}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Characters of s" length={run.input.s.length} valueAt={i => run.input.s[i]} roleAt={i => (step.found.includes(i) ? 'beautiful' : '')} active={step.index} />
    <output aria-label="Beautiful so far">{`Beautiful so far: [${step.found.join(', ')}]`}</output>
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

export default function BeautifulIndicesI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>An index is beautiful when a starts there and some start of b is within k of it.</p>
    <p>The direct scan compares each start of a with each start of b, which is simple and easy to verify.</p>
  </>} />
}
