import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Count how often each value appears.' },
    { id: 'ones', label: 'Ones', description: 'Ones can be used in any odd number.' },
    { id: 'base', label: 'Base', description: 'Start a chain from this value.' },
    { id: 'climb', label: 'Climb', description: 'Square to the next level, which needs two copies below.' },
    { id: 'top', label: 'Top', description: 'The top value appears once, so the chain closes.' },
    { id: 'best', label: 'Best', description: 'Keep the longest chain.' },
    { id: 'done', label: 'Result', description: 'The largest subset size.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of 1 to 12 integers from 1 to 1000',
  url: 'https://leetcode.com/problems/find-the-maximum-number-of-elements-in-subset/',
  complexity: 'O(n) expected time with a hash map. Each chain climbs only while values keep appearing twice.',
  question: "Find the largest subset that can be arranged in a power-chain pattern like x, x^2, x^4, and so on.",
  approaches: [
    { name: "Frequency chains", intuition: "For each base value, walk its square chain while counts exist, and use odd counts for the peak.", time: "O(n log log n)", space: "O(n)" },
    { name: "Brute force bases", intuition: "Try every base value and walk its chain directly.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '[4,4,16,2]' },
    { label: 'Example 2', input: '[6,1,1,1,2]' },
    { label: "Single element", input: '[7]' },
    { label: "Equal values", input: '[7,7,7]' },
    { label: "Largest values", input: '[1000,1,1000,1]' },
    { label: "Long run: 12 values", input: '[906,560,934,62,717,445,512,256,186,488,689,974]' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={-1}
      roleAt={i => (step.cur !== null && run.input[i] === step.base ? 'base' : step.cur !== null && run.input[i] === step.cur ? 'top' : '')} />
    <ol className="algorithm-chain" aria-label="Chain climbing from the base">
      {step.climb.length === 0 ? <li>No chain yet</li> : step.climb.map((value, i) => <li key={i} data-role={i === step.climb.length - 1 ? 'top' : 'below'}>{value}</li>)}
    </ol>
    <output aria-label="Chain state">{`base = ${step.base ?? 'none'}, current = ${step.cur ?? 'none'}, length = ${step.length ?? 'none'}, best = ${step.best}`}</output>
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

export default function MaximumElementsInSubset() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A valid subset arranges as x, x squared, x to the fourth, up to a top value, then back down. Every value below the top must appear at least twice.</p>
    <p>Ones are special because 1 squared is still 1, so any odd count of ones forms a valid subset.</p>
  </>} />
}
