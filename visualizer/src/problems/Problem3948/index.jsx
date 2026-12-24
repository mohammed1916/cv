import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MexCutView from './MexCutView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3948,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the first index with an empty answer.' },
    { id: 'suffix', label: 'Target', description: 'Find the largest mex the remaining values can give.' },
    { id: 'extend', label: 'Extend', description: 'Grow the segment until it holds every smaller value.' },
    { id: 'cut', label: 'Cut', description: 'Record the mex and continue after the cut.' },
    { id: 'done', label: 'Result', description: 'The lexicographically greatest answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of small nonnegative integers (e.g. [1,0,2,0])',
  url: 'https://leetcode.com/problems/lexicographically-maximum-mex-array/',
  complexity: 'This trace rescans the suffix for each cut, so it is O(n^2) on the small visual inputs. The official limit is 100000 values.',
  question: "Cut an array into consecutive segments, record each segment's mex, and make the resulting sequence lexicographically maximum.",
  approaches: [
    { name: "Greedy cut with suffix reach", intuition: "From each cut, take the largest mex the remaining suffix can reach, using the shortest segment that achieves it.", time: "O(n^2) on small visual inputs", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed', input: '[1,0,2,0]' },
    { label: 'Repeated zeros', input: '[0,1,0,0]' },
    { label: 'Single cut', input: '[2,3,0]' },
    { label: 'Single value', input: '[1]' },
    { label: 'Equal values', input: '[2,2,2,2]' },
    { label: 'Full run to eleven', input: '[0,1,2,3,4,5,6,7,8,9,10,11]' },
    { label: 'Long run: 12 items', input: '[8,6,5,14,10,13,18,0,4,1,20,19]' },
  ],
}

const renderTrace = ({ run, step }) => <MexCutView run={run} step={step} />

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function LexicographicallyMaximumMexArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ run }) => (
    <p>
      The first segment should have the largest mex the whole remaining suffix can reach, and the shortest such segment leaves the most values for later cuts. {run ? `The answer has ${run.result.length} value${run.result.length === 1 ? '' : 's'}.` : ''}
    </p>
  )} />
}
