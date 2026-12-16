import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import HamsterRowVisual from './HamsterRowVisual';
import LearningScenes from './LearningScenes';
import { getLearningSteps } from './learningSteps';
import storyguide from './storyGuide.json';
import { definition } from './definition';

export default function Visualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => <HamsterRowVisual step={step} />}
    renderReasoning={() => <><p>Scan left to right. Place a bucket on the right whenever that cell is empty, since it can also feed the next hamster.</p><p>Use the left cell only when the right one is blocked, and return -1 when neither neighbour is empty.</p></>} />;
}
