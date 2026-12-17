// Regenerates docs/guided-migration/tracker.csv from each folder's index.jsx.
// new  = the index renders the 8-stage pipeline (GuidedProblemWorkspace, directly or via SequenceGuidedWorkspace)
// old  = the index uses the older walkthrough (withProblemStory, StepModeWorkspace, AlgorithmWorkspace, or the story page)
// none = neither
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const trackerPath = path.join(root, 'docs/guided-migration/tracker.csv');
const folders = fs.readFileSync(trackerPath, 'utf8').trim().split('\n').slice(1).map(line => line.split(',')[0]);

function statusOf(folder) {
  const file = path.join(root, 'src/problems', folder, 'index.jsx');
  if (!fs.existsSync(file)) return 'none';
  const src = fs.readFileSync(file, 'utf8');
  if (/<(GuidedProblemWorkspace|SequenceGuidedWorkspace)\b/.test(src)) return 'new';
  if (/withProblemStory|StepModeWorkspace|AlgorithmWorkspace|SequenceStory/.test(src)) return 'old';
  return 'none';
}

const rows = folders.map(folder => `${folder},${statusOf(folder)}`);
fs.writeFileSync(trackerPath, ['folder,guided_status', ...rows].join('\n') + '\n');
const counts = rows.reduce((acc, row) => { const s = row.split(',')[1]; acc[s] = (acc[s] ?? 0) + 1; return acc; }, {});
console.log(JSON.stringify(counts));
