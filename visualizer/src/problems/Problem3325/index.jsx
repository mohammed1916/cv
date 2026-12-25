import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the total at zero.' },
    { id: 'extend', label: 'Extend', description: 'Add the next letter and update its count from this start.' },
    { id: 'count', label: 'Count', description: 'Once a letter reaches k, all later ends from this start count.' },
    { id: 'done', label: 'Complete', description: 'Report the number of qualifying substrings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s and k',
  url: 'https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/',
  complexity: 'O(n^2) time in the worst case and O(1) extra space for 26 letters. The visualization caps input at 12 letters.',
  question: "Count substrings that contain some letter at least k times, for a short string.",
  approaches: [
    { name: "Check every substring", intuition: "For each start, extend the end and count substrings in which some letter reaches k occurrences.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Repeated block, k two', input: '{"s":"abcabc","k":2}' },
    { label: 'Four letters, k five', input: '{"s":"zyxw","k":5}' },
    { label: 'Single letter', input: '{"s":"a","k":1}' },
    { label: 'All letters distinct', input: '{"s":"abcdefghijkl","k":2}' },
    { label: 'Longest allowed string, one repeated letter', input: '{"s":"aaaaaaaaaaaa","k":5}' },
    { label: 'Long run: 12 letters', input: '{"s":"cbbcbacaacbb","k":3}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.end}
      roleAt={i => (i >= step.start && i <= step.end ? 'window' : '')} />
    <output aria-label="Count">{`Substring ${step.start} to ${step.end}: ${step.letter || 'none'} seen ${step.count} of ${run.input.k} times. Total ${step.total}`}</output>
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

export default function KFrequencySubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Once a substring reaches the frequency, extending it to the right keeps the property, so the rest of the ends are counted in one step.</p>
  </>} />
}
