import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/group-anagrams.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_MAX_WORDS } from './algorithm';
import GroupAnagramsScene from './GroupAnagramsScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const definition = {
  phases,
  code,
  python,
  pythonLineMap,
  number: '49',
  parse: parseInput,
  build: buildTrace,
  inputLabel: `Words (JSON array of lowercase strings, at most ${VISUAL_MAX_WORDS})`,
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.strs) })),
  complexity: 'Time is O(n × k log k) for n words of length k, from sorting each word. Space is O(n × k) for the map and its word lists.',
  question: 'Group words so that each group holds words that are anagrams of one another.',
  intuition: 'Two words are anagrams when their sorted letters match. Sorted letters make a shared key, so one map lookup finds the group.',
  approaches: [
    { name: 'Sorted-letter key', intuition: 'Sort the letters of each word. Words with the same sorted letters are anagrams, so they share a key and a group.', time: 'O(n × k log k)', space: 'O(n × k)' },
  ],
};

function GroupAnagramsVisualizer() {
  return <GuidedProblemWorkspace storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <GroupAnagramsScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    {step.why && <p>{step.why}</p>}
  </>} />;
}

export default withProblemStory(GroupAnagramsVisualizer, storyGuide);
