import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import ServerQueueVisual from './ServerQueueVisual';
import edgeCaseData from './edgeCaseData.json';
import { definition } from './definition';

const renderVisual = ({ run, step }) => <ServerQueueVisual run={run} step={step} />;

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

export default function Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <><p>Two orders matter: tasks wait by arrival index; idle servers compete by weight, then server index.</p><p>When every server is busy, jump to the earliest finish and release all servers finishing by that time before choosing. Several queued tasks can start at the same clock time.</p></>} />;
}
