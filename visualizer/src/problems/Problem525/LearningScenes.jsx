// Guided-story scenes for Problem 525. Every beat is built from a real frame of buildTrace(); nothing is invented.
import ContiguousArrayScene from './ContiguousArrayScene';

const beatTitle = {
  init: 'Seed the first-seen map',
  scan: 'Read the next value',
  update: 'Move the balance',
  hit: 'A balance repeats',
  store: 'Remember a new balance',
  done: 'Report the best window',
};

// Narration is written for this page. It describes what the frame shows, using only the frame's own fields.
function narrate(frame) {
  switch (frame.phase) {
    case 'init':
      return 'Balance 0 is placed at index -1 so that a window starting at index 0 can be measured against it.';
    case 'scan':
      return `Element ${frame.i} is ${frame.value}. Nothing has changed yet; the balance is still ${frame.count}.`;
    case 'update':
      return `A ${frame.value} moves the running balance to ${frame.count}. Matching balances mark a window with equal 0s and 1s.`;
    case 'hit': {
      const [from, to] = frame.window ?? [];
      const verdict = frame.compare?.verdict ?? '';
      return `Balance ${frame.count} was already stored, so nums[${from}..${to}] is balanced. ${verdict}`.trim();
    }
    case 'store':
      return `Balance ${frame.count} is new, so index ${frame.i} is stored. The earliest index gives the longest possible window for a later repeat.`;
    case 'done':
      return `All values are read. The longest balanced window is ${frame.best}.`;
    default:
      return frame.message ?? '';
  }
}

// One beat per frame of the real trace, in order. The frame is passed through unchanged so the scene and code stay in step.
export function getLearningSteps({ run } = {}) {
  const frames = run?.frames ?? [];
  return frames.map(frame => ({
    title: beatTitle[frame.phase] ?? frame.message,
    narration: narrate(frame),
    frame,
  }));
}

export default function LearningScene({ run, step }) {
  return <ContiguousArrayScene run={run} step={step} />;
}
