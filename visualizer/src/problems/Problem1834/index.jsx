import authoredExamples from '../../config/examples/collection--1834.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import SingleCpuScheduleView from '../../components/shared/SingleCpuScheduleView';
import { teachingDefinition } from './teaching.js';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const definition = { ...teachingDefinition, examples: authoredExamples, question: 'Return the order in which a single CPU processes arriving tasks.',
  intuition: 'Keep arrived tasks in a ready set. When the CPU is free, run the shortest ready task to completion; if none is ready, jump the clock to the next arrival.' };
function Visualizer() {
  return <GuidedProblemWorkspace definition={definition}
    storyguide={storyGuide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({step}) => {
      const s = step.scheduling;
      const done = step.phase === 'done';
      return <SingleCpuScheduleView {...s}
        eventLabel={done ? 'All tasks processed' : undefined}
        selected={done ? null : s.selected}
        event={done ? 'Done' : s.event} />;
    }}
    renderReasoning={() => <><p>One CPU never preempts. When it is free, every task that has arrived joins the ready set; the shortest duration runs next, and equal durations go to the smaller original index.</p><p>If nothing is ready, the clock jumps to the next arrival. The final answer is the processing order, and the last bar ends when the last task finishes.</p></>} />;
}
export default withProblemStory(Visualizer, storyGuide);
