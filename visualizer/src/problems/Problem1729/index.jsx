import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, sql, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1729',
  parse: parseInput,
  build: buildTrace,
  code,
  sql,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'JSON array of Followers rows: user_id (the user followed) and follower_id',
  url: 'https://leetcode.com/problems/find-followers-count/',
  question: "For each user, count how many followers they have.",
  approaches: [
    { name: "Group and count", intuition: "Group the follow rows by user and count the followers.", time: "O(n)", space: "O(users)" },
  ],
}

export default function Problem1729Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>Each follow row is one follower for one user, so counting rows per user gives the followers count.</p>
      <p>GROUP BY collects the rows of one user; ORDER BY sorts the output by user_id.</p>
    </>}
  />
}
