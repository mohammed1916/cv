import OverviewVisual from './OverviewVisual'
import authoredExamples0 from '../../config/examples/collection--1879.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { teachingDefinition } from './teaching';
import { AssignmentView } from './AssignmentView.jsx';
import edgeCaseData from './edgeCaseData.json';
import './Assignment.css';

const definition = { ...teachingDefinition, examples: authoredExamples0 };

const renderVisual = ({ step }) => <AssignmentView step={step} />;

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

export default function Problem1879Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>A mask lists the second-array positions already paired. Its bit count is how many first-array values are assigned, so the next first-array value is fixed by the mask.</p>
      <p>Each unused second-array position is one candidate pair. The candidate cost is the old cost for the mask plus that pair's XOR. The enlarged mask keeps the cheapest candidate it has received.</p>
      <p>The answer is the stored cost for the full mask, after every position of the second array has been used.</p>
    </>} />;
}
