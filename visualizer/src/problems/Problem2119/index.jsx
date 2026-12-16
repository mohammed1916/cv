import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2119',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Whole number from 0 to 1000000',
  url: 'https://leetcode.com/problems/a-number-after-a-double-reversal/',
  complexity: 'O(d) time for d digits; O(1) extra space.',
  question: "Decide whether reversing a number twice gives back the original number.",
  approaches: [
    { name: "Trailing zero check", intuition: "Reversing drops the trailing zeros of a number, so a double reversal changes it only when the number ends in zero.", time: "O(digits)", space: "O(1)" },
  ],
  examples: [
    { label: 'No trailing zero', input: '1234' },
    { label: 'Trailing zero lost', input: '4090' },
    { label: 'Internal zeros', input: '9009' }, { label: "Smallest number", input: "0" }, { label: "Largest allowed", input: "1000000" }, { label: "Trailing zeros", input: "700700" }, { label: "Long run: six digits", input: "987600" },
  ],
}

export default function Problem2119Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ step }) => (
        <>
          <RecordStateTable label="Reversal stages" columns={['stage', 'input', 'output', 'digits read']} rows={[{ stage: 'original', input: step.stage === 'first' || step.stage === 'second' || step.stage === 'compare' || step.stage === 'done' ? step.input : '', output: '', 'digits read': '' }, { stage: 'reversed once', input: step.stage === 'second' || step.stage === 'compare' || step.stage === 'done' ? step.input : step.stage === 'first' ? step.input : '', output: step.stage === 'second' || step.stage === 'compare' || step.stage === 'done' ? step.input : step.output, 'digits read': step.steps.map(s => s.digit).join(' ') }]} />
          <p>Compare: {step.output} with the original {step.input}</p>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
