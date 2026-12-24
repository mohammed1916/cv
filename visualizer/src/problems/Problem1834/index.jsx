import OverviewVisual from './OverviewVisual'
import authoredExamples from '../../config/examples/collection--1834.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import SingleCpuScheduleView from '../../components/shared/SingleCpuScheduleView';
import { teachingDefinition } from './teaching.js';
import edgeCaseData from './edgeCaseData.json';

const definition = { ...teachingDefinition, examples: authoredExamples, question: 'Return the order in which a single CPU processes arriving tasks.',
  intuition: 'Keep arrived tasks in a ready set. When the CPU is free, run the shortest ready task to completion; if none is ready, jump the clock to the next arrival.' };

const renderVisual = ({ step }) => {
  const s = step.scheduling;
  const done = step.phase === 'done';
  return <SingleCpuScheduleView {...s}
    eventLabel={done ? 'All tasks processed' : undefined}
    selected={done ? null : s.selected}
    event={done ? 'Done' : s.event} />;
}

// Edge cases whose example input parses with this folder's definition; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
});
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
};

export default function Problem1834Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <><p>One CPU never preempts. When it is free, every task that has arrived joins the ready set; the shortest duration runs next, and equal durations go to the smaller original index.</p><p>If nothing is ready, the clock jumps to the next arrival. The final answer is the processing order, and the last bar ends when the last task finishes.</p></>} />;
}
