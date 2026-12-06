// Guided beats for Lonely Pixel II. Every beat is one real trace frame from buildTrace, so the picture, counts and
// highlighted cell always match the run. The scene reuses the normal-view grid from LonelyPixelIIScene.
import LonelyPixelIIScene from './LonelyPixelIIScene';
import { phases } from './algorithm';

const labelFor = id => phases.find(phase => phase.id === id)?.label ?? id;

// One short sentence per trace phase, written from the frame's own fields.
function narrate(frame) {
  const { phase, N, rowCount, colCount, r, c, matchRows, identical, lonely } = frame;
  switch (phase) {
    case 'init':
      return `The target is N = ${N}. Nothing is counted yet, so every total starts at zero.`;
    case 'count':
      return `Each black cell adds one to its row and one to its column. Row totals are ${rowCount.join(', ')}; column totals are ${colCount.join(', ')}.`;
    case 'keys':
      return 'Each row is written as one string, so two rows are the same only when every cell matches.';
    case 'scan':
      return `Next black cell in scan order: [${r}, ${c}]. White cells are skipped.`;
    case 'check':
      return `Row ${r} has ${rowCount[r]} black cells and column ${c} has ${colCount[c]}. Both must equal N = ${N}.`;
    case 'identical':
      return `Black rows in column ${c} are ${matchRows.join(', ')}. Each must have the same text as row ${r}: ${identical ? 'they do.' : 'at least one does not.'}`;
    case 'lonely':
      return `[${r}, ${c}] passed both tests, so the lonely count rises to ${lonely}.`;
    case 'done':
      return `The scan is complete. ${lonely} lonely pixel${lonely === 1 ? '' : 's'} found for N = ${N}.`;
    default:
      return frame.message ?? '';
  }
}

function titleFor(frame) {
  const base = labelFor(frame.phase);
  return frame.r === null || frame.r === undefined ? base : `${base}: [${frame.r}, ${frame.c}]`;
}

// Beats in run order. A run without frames has nothing to teach, so it returns an empty list.
export function getLearningSteps({ scene, run } = {}) {
  void scene;
  const frames = Array.isArray(run?.frames) ? run.frames : [];
  return frames.map(frame => ({ title: titleFor(frame), narration: narrate(frame), frame }));
}

// Scene for one beat: pass the beat's frame as step (or as frame).
export default function LonelyPixelIILearningScene({ step, frame }) {
  const current = step ?? frame;
  if (!current || !current.picture) return null;
  return <LonelyPixelIIScene step={current} />;
}
