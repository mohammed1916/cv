import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1954',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Needed apples (1 to 1000000000)',
  url: 'https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/',
  complexity: 'O(log K) probes for a search over half-sides up to K = 100000, each probe a constant-time formula.',
  question: "Find the smallest garden perimeter that holds at least a required number of apples on a square plot.",
  intuition: 'The apple count for half-side k grows with k, so the smallest sufficient half-side can be found by binary search.',
  approaches: [
    { name: "Binary search on the side", intuition: "A square with half-side k holds 2k(k+1)(2k+1) apples, so binary search the smallest k that is enough.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Small target: 4', input: '4' },
    { label: 'Exact first ring: 12', input: '12' },
    { label: 'Just above the first ring: 15', input: '15' },
    { label: 'Exact second ring: 60', input: '60' },
    { label: 'Large target: 999999999', input: '999999999' },
  ],
}

export default function Problem1954Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => <>
      <AnswerRangeBar title="Half-side search (k)" min={1} max={100000} low={step.lo} high={step.hi}
        probe={step.mid} verdict={step.verdict} />
      <p>Apples inside the plot with half-side k: <strong>{step.total ?? '-'}</strong>. The plot's perimeter is 8k.</p>
      {step.result !== undefined && <output aria-label="Perimeter">Perimeter: {step.result}</output>}
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
