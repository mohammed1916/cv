import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import ServerQueueVisual from './ServerQueueVisual';
import LearningScenes, { getLearningSteps } from './LearningScenes';
import storyguide from './storyGuide.json';
import { definition } from './definition';

export default function Visualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <ServerQueueVisual run={run} step={step} />}
    renderReasoning={() => <><p>Two orders matter: tasks wait by arrival index; idle servers compete by weight, then server index.</p><p>When every server is busy, jump to the earliest finish and release all servers finishing by that time before choosing. Several queued tasks can start at the same clock time.</p></>} />;
}
