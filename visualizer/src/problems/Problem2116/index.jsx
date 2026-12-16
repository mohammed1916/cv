import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2116',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with s and locked (0 = free, 1 = fixed)',
  url: 'https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/',
  complexity: 'O(n) time and O(1) extra space: only the lowest and highest balance are kept.',
  question: "Decide whether a bracket string can be made valid by choosing a bracket for each unlocked position.",
  approaches: [
    { name: "Track the balance range", intuition: "Keep the lowest and highest open-bracket balance reachable so far, and fail when the highest drops below zero.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Free start fixes it', input: '{"s":"))()","locked":"0100"}' },
    { label: 'Fixed close too early', input: '{"s":"())(","locked":"1111"}' },
    { label: 'Odd length', input: '{"s":"((","locked":"00"}' }, { label: "Single fixed pair", input: "{\"s\":\"(\",\"locked\":\"1\"}" }, { label: "Already balanced", input: "{\"s\":\"()\",\"locked\":\"00\"}" }, { label: "Largest nested", input: "{\"s\":\"(((((((((())))))))))\",\"locked\":\"11111111111111111111\"}" }, { label: "Long run: 20 brackets", input: "{\"s\":\"()))()))((((()(()())\",\"locked\":\"10100001101000011000\"}" },
  ],
}

export default function Problem2116Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => (
        <>
          <IndexedSequence
            label="Characters of s, with the current index"
            length={run.input.s.length}
            active={step.i ?? -1}
            valueAt={i => run.input.s[i]}
            roleAt={i => (run.input.locked[i] === '1' ? 'fixed' : 'free')}
          />
          <RecordStateTable label="Balance range after each character" columns={['index', 'char', 'locked', 'lo', 'hi', 'note']} rows={step.rows} activeRow={step.rows.length - 1} />
          <p>Current range: {step.lo} to {step.hi}</p>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
