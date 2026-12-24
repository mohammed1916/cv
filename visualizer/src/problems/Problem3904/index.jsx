import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'
import { createDefinition } from '../families/stableIndex/definition'
import { valueAtStep, parseInput, buildTrace } from '../families/stableIndex/algorithm'
import OverviewVisual from './OverviewVisual'

const base = createDefinition({ maxLength: 100000, slug: 'smallest-stable-index-ii' })
const definition = {
  ...base,
  number: '3904',
  question: 'Find the first index whose instability score, the prefix maximum minus the suffix minimum, is at most the threshold k.',
  approaches: [
    { name: 'Linear suffix and prefix extrema scan', intuition: 'Precompute the inclusive suffix minimum for every index, then scan left to right while keeping the running prefix maximum. The first index that passes the threshold is the answer.', time: 'O(n)', space: 'O(n)' },
  ],
}

// The shared family renderer draws the same picture: the input, both extrema tables and the threshold decisions.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Input and extremum witnesses" length={run.input.length} active={step.index} valueAt={i => run.input[i]}
      roleAt={i => i === step.minIndex && i === step.maxIndex ? 'min + max' : i === step.minIndex ? 'suffix min' : i === step.maxIndex ? 'prefix max' : ''} />
    <IndexedSequence label="Inclusive suffix minima ←" length={run.input.length} active={step.phase === 'suffix' ? step.index : -1}
      valueAt={i => valueAtStep(run, step, i, 'suffix')} />
    <IndexedSequence label="Inclusive prefix maxima →" length={run.input.length} active={step.phase === 'check' ? step.index : -1}
      valueAt={i => valueAtStep(run, step, i, 'prefix')} />
    <IndexedSequence label="Instability scores and threshold decisions" length={run.input.length} active={step.phase === 'check' ? step.index : -1}
      valueAt={i => valueAtStep(run, step, i, 'scores')}
      roleAt={i => i > step.checked ? 'not tested' : run.scores[i] <= run.k ? 'stable' : 'fails'} />
    {step.phase === 'done' && <output aria-label="Smallest stable index">Smallest stable index: {run.result}</output>}
  </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample, 100000); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text, 100000)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SmallestStableIndexII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ run, step }) => <>
    <p>Threshold k = {run.k}. A position is stable when its prefix maximum minus its suffix minimum is at most k, and equality passes.</p>
    {step.phase === 'check' && <table><caption>Inclusive ranges at index {step.index}</caption><tbody>
      <tr><th>Prefix [0..{step.index}]</th><td>Maximum {run.prefix[step.index]} at [{step.maxIndex}]</td></tr>
      <tr><th>Suffix [{step.index}..{run.input.length - 1}]</th><td>Minimum {run.suffix[step.index]} at [{step.minIndex}]</td></tr>
      <tr><th>Score</th><td>{run.prefix[step.index]} − {run.suffix[step.index]} = {step.score}</td></tr>
      <tr><th>Decision</th><td>{step.score <= run.k ? 'Stable: stop here' : 'Unstable: try next index'}</td></tr>
    </tbody></table>}
    <p>The current element belongs to both ranges. Scanning candidates in increasing index order means the first passing index is the smallest one.</p>
    <p>The scores need not be monotone, because the prefix maximum and suffix minimum can change at different positions, so the scan checks every candidate in order.</p>
  </>} />
}
