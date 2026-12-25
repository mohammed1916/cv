import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--86.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PartitionListScene from './PartitionListScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const definition = {
  phases,
  code,
  python,
  pythonLineMap,
  number: '86',
  parse: parseInput,
  build: buildTrace,
  inputLabel: 'JSON object with list (node values) and x, e.g. {"list":[1,4,3,2,5,2],"x":3}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ list: example.list, x: example.x }) })),
  complexity: 'Time is O(n) for n nodes: each node is visited once and relinked in place. Space is O(1) extra, because only two dummy heads and a few pointers are added.',
  question: 'Given a singly linked list and a pivot x, reorder the nodes so every node below x comes first, and nodes at least x follow. Each side keeps its original relative order.',
  approaches: [
    { name: 'Two dummy-headed chains', intuition: 'Walk the list once, appending each node to the less or greater-or-equal chain. Joining the two chains at the end gives the answer.', time: 'O(n)', space: 'O(1)' },
  ],
};

function PartitionListVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <PartitionListScene run={run} step={step} />} />;
}

export default withProblemStory(PartitionListVisualizer, storyGuide);
