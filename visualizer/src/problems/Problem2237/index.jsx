import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2237',
  phases: [
    { id: 'setup', label: 'Start', description: 'Start the difference array.' },
    { id: 'mark', label: 'Mark', description: 'Mark where each lamp starts and stops adding light.' },
    { id: 'sweep', label: 'Sweep', description: 'Add the marks left to right to get each position’s brightness.' },
    { id: 'done', label: 'Result', description: 'Count the positions that meet their requirement.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n":4,"lights":[[1,1],[3,0]],"requirement":[0,1,1,2]}',
  url: 'https://leetcode.com/problems/count-positions-on-street-with-required-brightness/',
  complexity: 'O(n + L) time and O(n) space for n positions and L lamps. Each lamp costs two updates to the difference array.',
  question: "Count the street positions that are lit to at least their required brightness by lights with given ranges.",
  approaches: [
    { name: "Difference array of coverage", intuition: "Add a +1 at each light's start and -1 after its end, then prefix-sum the array and compare each position with its requirement.", time: "O(n + L)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed needs', input: '{"n":5,"lights":[[1,1],[4,0]],"requirement":[1,1,2,0,1]}' },
    { label: 'Wide lamp at the edge', input: '{"n":4,"lights":[[3,5]],"requirement":[2,1,1,1]}' },
    { label: 'Single house', input: '{"n":1,"lights":[[0,0]],"requirement":[1]}' },
    { label: 'Stacked lamps', input: '{"n":3,"lights":[[1,0],[1,0],[2,1]],"requirement":[0,2,2]}' },
    { label: 'Unmet requirement', input: '{"n":3,"lights":[[0,0],[2,0]],"requirement":[1,2,1]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const n = run.input.n
    return <>
      <IndexedSequence label="brightness by position" length={n} valueAt={i => (step.brightness[i] ?? '?')} active={step.at}
        roleAt={i => (i >= step.brightness.length ? '' : step.passes[i] ? 'meets' : 'short')} />
      <IndexedSequence label="requirement" length={n} valueAt={i => run.input.requirement[i]} active={step.at} roleAt={() => ''} />
      <output aria-label="Positions that meet the requirement">{`${step.count} meet the requirement`}</output>
      <p role="status">{step.message}</p>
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

export default function StreetBrightness() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
      renderOverview={() => <OverviewVisual />}
    <p>Each lamp adds light to one continuous stretch. Instead of adding to every position, mark the start of the stretch with +1 and the cell after its end with -1.</p>
    <p>A running sum over the marks gives each position's brightness in one pass, and that brightness is compared with its requirement.</p>
  </>} />
}
