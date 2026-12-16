import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON string of lowercase letters and digits (e.g. "a1b2c3")',
  url: 'https://leetcode.com/problems/reformat-the-string/',
  complexity: 'O(n) time and O(n) space, where n is the string length.',
  question: 'Rearrange a string so letters and digits alternate, if possible.',
  approaches: [
    { name: 'Split and interleave', intuition: 'Separate letters and digits, then merge them one by one.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mixed run', input: '"k4m9t2"' },
    { label: 'Digits lead', input: '"31x"' },
    { label: 'Impossible', input: '"qwe5"' },
    { label: 'Single letter', input: '"m"' },
    { label: 'Two letters, one digit', input: '"zz9"' },
    { label: 'Long run: 40 characters', input: '"p0q1r2s3t4u5v6w7x8y9p0q1r2s3t4u5v6w7x8y9"' },
  ],
}

function ReformatScene({ run, step }) {
  const { input } = run
  const snap = step.snapshot
  return <>
    <IndexedSequence label="Input characters" length={input.length} valueAt={i => input[i]} active={snap.current}
      roleAt={i => (/\d/.test(input[i]) ? 'digit' : 'letter')} />
    <IndexedSequence label="Output so far" length={snap.output.length} valueAt={i => snap.output[i]} active={snap.output.length - 1} />
    <p>Letter group: {snap.letters.length} · digit group: {snap.digits.length}</p>
  </>
}

export default function Reformat() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <ReformatScene run={run} step={step} />}
      renderReasoning={({ step }) => <p>{phases.find(p => p.id === step.phase)?.description}</p>}
    />
  )
}
