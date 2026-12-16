import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, sql, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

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

export default function Problem1693Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>GROUP BY splits the rows into one bucket per (date, product). Each bucket is then reduced on its own.</p>
      <p>COUNT(DISTINCT x) is the size of the set of x values in the bucket, so repeats within a bucket do not add.</p>
    </>}
  />
}
