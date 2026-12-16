import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, complexity } from './algorithm.js'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1626',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples: edgeExamples.map(({ label, input }) => ({ label, input })),
  complexity,
  inputLabel: 'Object with scores and ages, equal-length arrays (1 to 12 players in this visual)',
  url: 'https://leetcode.com/problems/best-team-with-no-conflicts/',
  question: "Choose a team of players with the largest total score such that no younger player on the team has a higher score than an older one.",
  approaches: [
    { name: "Sort and extend", intuition: "Sort by age then score, and extend the best team ending at a compatible earlier player.", time: "O(n^2)", space: "O(n)" },
  ],
}

export default function Problem1626Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <View run={run} step={step} />}
    renderReasoning={() => <>
      <p>After sorting by age, a team is conflict-free when its scores never drop as the players get older.</p>
      <p>The best team ending at a player is that player's score plus the best team ending at any earlier player with a score no higher.</p>
    </>}
  />
}
