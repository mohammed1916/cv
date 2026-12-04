import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { definitions } from '../families/collectionStories/definitionGroups/broad.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial;
const scenes = guide.stages.flatMap(stage => stage.scenes ?? []);
const solve = (nums1, nums2) => definitions[1879].build({ nums1, nums2 });

function brute(a, b) {
  let best = Infinity;
  const used = Array(b.length).fill(false);
  const go = (i, sum) => {
    if (sum >= best) return;
    if (i === a.length) { best = sum; return; }
    for (let j = 0; j < b.length; j++) if (!used[j]) { used[j] = true; go(i + 1, sum + (a[i] ^ b[j])); used[j] = false; }
  };
  go(0, 0);
  return best;
}

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length;

test('every requirement scene, including each edge case, yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes;
  const edgeScenes = requirements.filter(scene => scene.id.startsWith('edge-'));
  assert.ok(edgeScenes.length >= 8, 'one scene per edge case');
  const run = solve(edgeExamples.pairingChoice.nums1, edgeExamples.pairingChoice.nums2);
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run });
    assert.ok(beats.length >= 1, scene.id);
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id);
  }
});

test('every narrated beat is 2 to 4 sentences', () => {
  const run = solve(edgeExamples.pairingChoice.nums1, edgeExamples.pairingChoice.nums2);
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue;
    for (const beat of getLearningSteps({ scene, run })) {
      const count = sentences(beat.narration);
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`);
    }
  }
});

test('implementation scenes take one beat per matching trace frame', () => {
  const run = solve([3, 5], [6, 1]);
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes;
  for (const scene of implementation) {
    const expected = run.frames.filter(frame => frame.phase === scene.id);
    const beats = getLearningSteps({ scene, run });
    assert.equal(beats.length, expected.length, scene.id);
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k], `${scene.id} beat ${k}`));
  }
  const inspect = getLearningSteps({ scene: { id: 'inspect', title: 'Price' }, run });
  assert.ok(inspect.some(beat => beat.step.assignment?.pairXor === 5), 'the first candidate pair XOR is 5');
});

test('authored examples are at most six and match the solver and brute force', () => {
  const examples = Object.values(edgeExamples);
  assert.ok(examples.length <= 6);
  for (const { nums1, nums2, answer } of examples) {
    assert.equal(solve(nums1, nums2).result, answer, JSON.stringify({ nums1, nums2 }));
    assert.equal(brute(nums1, nums2), answer, JSON.stringify({ nums1, nums2 }));
  }
});

test('edge-case scene narration states the answer its example produces', () => {
  const answers = {
    'edge-single-pair': edgeExamples.singlePair.answer,
    'edge-identical-pair': edgeExamples.identicalValues.answer,
    'edge-duplicate-values': edgeExamples.duplicateValues.answer,
    'edge-tied-pairings': edgeExamples.tiedPairings.answer,
    'edge-pairing-choice': edgeExamples.pairingChoice.answer,
    'edge-large-values': edgeExamples.largeValues.answer,
  };
  for (const [id, answer] of Object.entries(answers)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null });
    assert.ok(beat.narration.includes(String(answer)), `${id} mentions ${answer}`);
  }
});
