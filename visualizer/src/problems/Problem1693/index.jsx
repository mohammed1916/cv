import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, sql, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1693',
  parse: parseInput,
  build: buildTrace,
  code,
  sql,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of DailySales rows: date_id, make_name, lead_id, partner_id',
  url: 'https://leetcode.com/problems/daily-leads-and-partners/',
  question: 'For each date and make, count the distinct leads and the distinct partners in a sales log.',
  intuition: 'Put each sale into the bucket for its date and make. Keep one set of leads and one set of partners per bucket, so repeats never add to a count.',
  approaches: [
    { name: 'Group by date', intuition: 'Group the rows by date and count distinct lead and partner ids.', time: 'O(n)', space: 'O(groups)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <View run={run} step={step} />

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

export default function Problem1693Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>GROUP BY splits the rows into one bucket per (date, product). Each bucket is then reduced on its own.</p>
      <p>COUNT(DISTINCT x) is the size of the set of x values in the bucket, so repeats within a bucket do not add.</p>
    </>}
  />
}
