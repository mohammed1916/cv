import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON string of the letters c, r, o, a and k (e.g. "ccrrooaakk")',
  url: 'https://leetcode.com/problems/minimum-number-of-frogs-croaking/',
  complexity: 'O(n) time and O(1) space: the state is five counters, one per stage of the croak.',
  question: 'Given a string of sound letters, find the fewest frogs that could have produced it, or -1 if no set of frogs can.',
  approaches: [
    { name: 'Brute force over splits', intuition: 'Try every way to split the letters into croaks.', time: 'exponential', space: 'O(n)' },
    { name: 'Frog pool', intuition: 'Keep one record per frog and scan the pool for each letter.', time: 'O(n × frogs)', space: 'O(frogs)' },
    { name: 'Stage counters', intuition: 'Keep one counter per waiting stage and track how many frogs are mid-sound.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: [
    { label: 'One complete croak', input: JSON.stringify('croak') },
    { label: 'Overlapping croaks', input: JSON.stringify('ccrrooaakk') },
    { label: 'One frog reused', input: JSON.stringify('croakcroak') },
    { label: 'Out of order', input: JSON.stringify('corak') },
    { label: 'Unfinished croak', input: JSON.stringify('croakc') },
    { label: 'Boundary: 500 letters', input: JSON.stringify('croak'.repeat(100)) },
  ],
}

const STAGES = ['c', 'r', 'o', 'a']

function FrogScene({ run, step }) {
  const snap = step.snapshot
  return <>
    <IndexedSequence label="Sound stream" length={run.input.length} valueAt={i => run.input[i]} active={snap.current} />
    <div className="algorithm-sequence">
      <h3>Frogs waiting for the next letter</h3>
      <ul>
        {STAGES.map((letter, i) => <li key={letter}>After {letter}, waiting for {STAGES[i + 1] ?? 'k'}: {snap.waiting[i]}</li>)}
      </ul>
      <p>Frogs mid-croak now: {snap.frogs} · largest so far: {snap.best}</p>
    </div>
  </>
}

export default function FrogCroak() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <FrogScene run={run} step={step} />}
      renderReasoning={({ step }) => <p>{phases.find(p => p.id === step.phase)?.description}</p>}
    />
  )
}
