import authoredExamples0 from '../../config/examples/collection--1871.js';
import { useTutorialScene } from '../../components/shared/TutorialScene';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { jumpWindowTutorial } from './tutorial';
import { teachingDefinition } from './teaching';
import { FocusedJumpWindow, FullJumpWindow } from './JumpWindowView.jsx';
import storyguide from './storyGuide.json';
import LearningScenes, { getLearningSteps } from './LearningScenes';
import './JumpWindow.css';

const definition = { ...teachingDefinition, examples: authoredExamples0 };

// Roles describe the operation in the reachable row; blocked cells belong only to the input row.
function reachableRole(k, w) {
  if (k === w.destination) return 'destination';
  if (k === w.entering) return 'entering';
  if (k === w.leaving) return 'leaving';
  if (w.contributors.includes(k)) return 'contributor';
  if (w.earliest !== null && k >= w.earliest && k <= w.latest) return 'window';
  if (w.reachable[k]) return 'reachable';
  return '';
}

function inputRole(k, w, s) {
  if (k === w.destination) return 'destination';
  if (s[k] === '1') return 'blocked';
  return '';
}

function JumpWindowView({ step }) {
  // Tutorial scenes receive only the structures named by their focus; full mode keeps the complete state.
  const scene = useTutorialScene();
  return scene ? <FocusedJumpWindow step={step} focus={scene.focus || []} /> : <FullJumpWindow step={step} />;
}

function Visualizer() {
  return <GuidedProblemWorkspace definition={definition} tutorial={jumpWindowTutorial}
    storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => <JumpWindowView step={step} />}
    renderReasoning={() => <>
      <p>Position i can be reached from any earlier position j with minJump &lt;= i - j &lt;= maxJump. The legal window for i is therefore [i-maxJump, i-minJump].</p>
      <p>The window slides right by one each step. The position entering on the right may add a reachable contributor; the position leaving on the left may remove one.</p>
      <p>A destination becomes reachable only when it is '0' and the window still contains a reachable position. A blocked '1' stays unreachable regardless of the count.</p>
    </>} />;
}
export default Visualizer;
