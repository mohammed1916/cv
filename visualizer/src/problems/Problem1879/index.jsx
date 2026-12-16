import authoredExamples0 from '../../config/examples/collection--1879.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { teachingDefinition } from './teaching';
import { AssignmentView } from './AssignmentView.jsx';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';
import LearningScenes, { getLearningSteps } from './LearningScenes';
import './Assignment.css';

const definition = { ...teachingDefinition, examples: authoredExamples0 };

function Visualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => <AssignmentView step={step} />}
    renderReasoning={() => <>
      <p>A mask lists the second-array positions already paired. Its bit count is how many first-array values are assigned, so the next first-array value is fixed by the mask.</p>
      <p>Each unused second-array position is one candidate pair. The candidate cost is the old cost for the mask plus that pair's XOR. The enlarged mask keeps the cheapest candidate it has received.</p>
      <p>The answer is the stored cost for the full mask, after every position of the second array has been used.</p>
    </>} />;
}
export default withProblemStory(Visualizer, storyGuide);
