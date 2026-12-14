// Guided-learning stages shared by every problem that has alternatives and a template.
// Pure JS (no JSX) so learning-step code can import it. Each template section is its own stage;
// the stage ids are template-similar, template-code, template-changes and template-patterns.

export const TEMPLATE_SECTIONS = [
  { section: 'similar', stageId: 'template-similar', label: 'Similar', title: 'Similar problems',
    summary: 'Problems that use the same idea, with the pattern each one shares with this template. Compare one to see its solution against the template.' },
  { section: 'code', stageId: 'template-code', label: 'Template', title: 'Compare with a similar problem',
    summary: 'This problem beside a similar one, grouped into boxes by step. Select a problem on the right to compare; the steps that are the same and the steps that change show side by side.' },
  { section: 'patterns', stageId: 'template-patterns', label: 'Patterns', title: 'What changes in meaning',
    summary: 'The shared pattern, and what the update steps change in meaning between this problem and the one you compared.' },
];

// The template's section names for each trace phase, so the trace reads with the same tags as the Template stage.
export const PHASE_SECTION = {
  start: 'Setup & bounds', init: 'Setup & bounds', setup: 'Setup & bounds',
  try: 'Forward pass', scan: 'Forward pass', check: 'Forward pass', prefix: 'Forward pass', suffix: 'Forward pass',
  found: 'Candidate update', add: 'Candidate update', update: 'Candidate update',
  done: 'Return',
};

const PHASE_LABEL = { start: 'Start', prefix: 'Prefix', suffix: 'Suffix', check: 'Check', try: 'Try', done: 'Done' };

// The stages of a problem's guided pipeline: problem, alternatives, the template stages, implementation, patterns.
// Patterns follow the implementation (transfer after construction). Edge cases sit after the alternatives.
export function buildGuidedStages({ definition, alternatives = [], edgeCases, stateFlow }) {
  const approaches = definition.approaches ?? [];
  return [
    { id: 'problem', label: 'Problem', title: 'Understand the problem', group: 'global',
      scenes: [{ id: 'overview', title: 'The question' }] },
    { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', group: 'branch',
      scenes: [
        { id: 'alt-main', title: approaches[0]?.name ?? 'Main approach' },
        ...alternatives.map(alt => ({ id: `alt-${alt.id}`, title: alt.name })),
      ] },
    // Edge cases sit between the approaches and the template, when the problem supplies them.
    ...(edgeCases ? [{ id: 'edge-cases', label: 'Edge cases', title: 'Check the edge cases', group: 'branch',
      scenes: [{ id: 'edge-cases', title: 'Check the edge cases' }] }] : []),
    ...TEMPLATE_SECTIONS.filter(item => item.section !== 'patterns').map(item => ({ id: item.stageId, label: item.label, title: item.title, group: 'branch',
      scenes: [{ id: item.section, title: item.title }] })),
    // The state flow sits after the changes and before the patterns, when the problem supplies a flow.
    ...(stateFlow ? [{ id: 'template-state-flow', label: 'State flow', title: 'Follow the state flow', group: 'branch',
      scenes: [{ id: 'state-flow', title: 'Follow the state flow' }] }] : []),

    // timeline: the trace stage shows the run's timeline beside the learning input, as in the interactive view.
    { id: 'implementation', label: 'Implement', title: 'Trace the algorithm', group: 'branch', timeline: true,
      scenes: [{ id: 'trace', title: 'Step through the trace' }] },
    // Patterns come last: the solution is built and traced first, then the shared pattern names what it transfers to.
    ...TEMPLATE_SECTIONS.filter(item => item.section === 'patterns').map(item => ({ id: item.stageId, label: item.label, title: item.title, group: 'branch',
      scenes: [{ id: item.section, title: item.title }] })),
  ];
}

// The approach list drives the shutter picker, the approach menu and the stage tags. Each approach id is the
// id of its alternative scene (alt-main for the main approach), so picking one lands on its stage.
export function buildApproaches({ definition, alternatives = [] }) {
  const approaches = definition.approaches ?? [];
  const main = approaches[0];
  return [
    { id: 'alt-main', label: main?.name ?? 'Main approach', complexity: main?.time },
    ...alternatives.map(alt => ({ id: `alt-${alt.id}`, label: alt.name, complexity: alt.time })),
  ];
}

export function buildGuidedTutorial(args) {
  return {
    layout: 'split',
    navigation: { type: 'connected-chain', allowStageJump: true, rememberProgress: true },
    // The learning input appears on the problem and trace stages; the template stages do not depend on it.
    inputStages: ['problem', 'implementation'],
    approaches: buildApproaches(args),
    stages: buildGuidedStages(args),
  };
}

// Continuity: the line that closes each scene and says why the next stage answers what is still open. One line per
// scene id, so every stage uses the same bridge wording and no scene repeats its neighbour's text.
export const BRIDGES = {
  overview: 'The question is clear. Next, see the approaches that could answer it.',
  'alt-main': 'This approach is correct but may be slow. Next, see whether another idea does less work.',
  'edge-cases': 'The solution handles the edge cases. Next, see how it compares with a similar problem.',
  'state-flow': 'The flow shows the steps. Next, trace the chosen approach on a concrete input.',
  similar: 'These problems share the idea. Next, compare the steps with one of them.',
  code: 'The steps that match and differ are clear. Next, see what the differences change in meaning.',
  patterns: 'This is the last stage: the same pattern applies to any problem with this shape.',
};
// Alternatives other than the main approach share one bridge: they are compared, not each explained again.
const ALTERNATIVE_BRIDGE = 'This alternative trades one cost for another. Next, compare it with the approaches so far.';
export function bridgeFor(sceneId) {
  if (BRIDGES[sceneId]) return BRIDGES[sceneId];
  if (sceneId?.startsWith('alt-')) return ALTERNATIVE_BRIDGE;
  return null;
}
// Appends a scene's bridge to its last caption, so the bridge is the final thing the learner reads on that scene.
function withBridge(sceneId, beats) {
  const bridge = bridgeFor(sceneId);
  if (!bridge || beats.length === 0) return beats;
  const last = beats[beats.length - 1];
  return [...beats.slice(0, -1), { ...last, narration: last.narration ? `${last.narration} ${bridge}` : bridge }];
}

// The narration beats for one scene. Trace beats come from the run: one beat per recorded frame.
export function guideBeats(scene, options) {
  return withBridge(scene.id, sceneBeats(scene, options));
}

function sceneBeats(scene, { definition, alternatives = [], approach = null, run, traceNarration }) {
  const approaches = definition.approaches ?? [];
  if (scene.id === 'overview') return [{ title: 'The question', narration: definition.question ?? '' }];
  if (scene.id === 'alt-main') return [{ title: approaches[0]?.name, narration: approaches[0]?.intuition ?? '' }];
  if (scene.id.startsWith('alt-')) {
    const alt = alternatives.find(item => `alt-${item.id}` === scene.id);
    return alt ? [{ title: alt.name, narration: alt.intuition }] : [];
  }
  if (scene.id === 'state-flow') {
    // The chosen alternative names the caption; its diagram is still the main approach's state flow.
    const chosen = approach && alternatives.find(item => `alt-${item.id}` === approach.id);
    if (chosen) return [{ title: chosen.name, narration: chosen.intuition }];
    return [{ title: 'Follow the state flow', narration: definition.stateFlow?.summary ?? 'Hover or click a state or an arrow to see what the solver does there.' }];
  }
  if (scene.id === 'edge-cases') return [{ title: 'Check the edge cases', narration: 'Each case below comes from a requirement or from the chosen strategy. Pick one to see its input, its expected answer and what the solver does with it.' }];
  const section = TEMPLATE_SECTIONS.find(item => item.section === scene.id);
  // Template sections carry static information, shown behind the stage's ℹ button rather than as a caption.
  if (section) return [{ title: section.title, narration: section.summary, info: true }];
  if (scene.id === 'trace') {
    if (!run?.frames) return [];
    return run.frames.map((step, i) => ({ title: PHASE_LABEL[step.phase] ?? step.phase ?? '', narration: traceNarration?.[i] ?? (step.message || step.phase || ''), step }));
  }
  return [{ title: scene.title, narration: scene.title }];
}
