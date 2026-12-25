import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Interleave', description: 'Start with the factorial of the healthy count.' },
    { id: 'gap', label: 'Gap', description: 'Correct for each run of healthy children.' },
    { id: 'done', label: 'Complete', description: 'Report the number of infection orders.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and a strictly increasing sick array (JSON)',
  url: 'https://leetcode.com/problems/count-the-number-of-infection-sequences/',
  complexity: 'O(n log MOD) time for the modular inverses. The visualization caps n at 10.',
  question: "Count the infection sequences for a line of healthy people between sick ones.",
  approaches: [
    { name: "Multinomial over gaps", intuition: "Count the orderings of the healthy people inside each gap with factorial ratios, then combine with the end-gap rules.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six positions, sick at ends', input: '{"n":6,"sick":[0,4]}' },
    { label: 'Two ends', input: '{"n":5,"sick":[0,4]}' },
    { label: 'Two children, one sick', input: '{"n":2,"sick":[0]}' },
    { label: 'Sick at alternating spots', input: '{"n":4,"sick":[0,2]}' },
    { label: 'Ten children, spread out', input: '{"n":10,"sick":[0,9]}' },
    { label: 'Long run: 10 children', input: '{"n":10,"sick":[2,5,7]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Healthy runs (left end, between sick children, right end)" length={run.gaps.length}
      valueAt={i => run.gaps[i].length} active={Math.max(0, step.gap)}
      roleAt={i => (run.gaps[i].between ? 'between sick' : 'at an end')} />
    <output aria-label="Running count">{`Running count: ${step.total}`}</output>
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

export default function InfectionSequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Infection spreads outward from each sick child, so the healthy children form runs. The orders interleave the runs, which gives a multinomial.</p>
    <p>A run between two sick children can be filled from either end, so each such run adds a factor of two except for its first child.</p>
  </>} />
}
