import OverviewVisual from './OverviewVisual'
import authoredExamples0 from '../../config/examples/collection--1871.js';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { teachingDefinition } from './teaching';
import { FullJumpWindow } from './JumpWindowView.jsx';
import edgeCaseData from './edgeCaseData.json';
import './JumpWindow.css';

const definition = { ...teachingDefinition, examples: authoredExamples0 };

const renderVisual = ({ step }) => <FullJumpWindow step={step} />;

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

export default function Problem1871Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Position i can be reached from any earlier position j with minJump &lt;= i - j &lt;= maxJump. The legal window for i is therefore [i-maxJump, i-minJump].</p>
      <p>The window slides right by one each step. The position entering on the right may add a reachable contributor; the position leaving on the left may remove one.</p>
      <p>A destination becomes reachable only when it is '0' and the window still contains a reachable position. A blocked '1' stays unreachable regardless of the count.</p>
    </>} />;
}
