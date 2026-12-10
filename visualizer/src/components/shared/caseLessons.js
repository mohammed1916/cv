// Case lessons: teach an algorithm one case at a time ("if the state is this, the code produces that").
// Pure JS (no JSX) so node tests can import it.
import { mentionedFocus } from './narrationFocus.js';
//
// A problem supplies:
//   definition.build(input)  a trace whose frames carry flowPath (flow-state ids passed since the previous frame)
//                            and node (the state the frame stops at), using the ids of its flow graph
//   cases: [{ id, title, input, target, rule, inputLabel?, signature? }]
//          input: the smallest input (as definition.build takes it) that reaches the case
//          target: the flow state the case ends at; the frame just before it is the "before" state
//          rule: what the code does in this case, in plain words
//          signature: optional edge "from>to" that proves a run uses this case (default: the last edge of its route)

// The before/after frames of a case, from its own trace.
export function caseFrames(definition, item) {
  const run = definition.build(item.input);
  const k = run.frames.findIndex(frame => frame.node === item.target);
  if (k < 1) throw new Error(`Case ${item.id} never reaches ${item.target} after a first frame`);
  return { run, before: run.frames[k - 1], after: run.frames[k] };
}

export function caseRoute(definition, item) {
  const { before, after } = caseFrames(definition, item);
  return [before.node, ...after.flowPath];
}

const edgesOf = route => route.slice(1).map((id, i) => `${route[i]}>${id}`);

// Which case shows each state or transition: the case that ends at a state first, then the first case whose route
// passes it. Used for the "go to the lesson for this case" link in the flow graph.
export function caseForFlowItems(definition, cases) {
  const map = {};
  for (const item of cases) map[item.target] ??= item.id;
  for (const item of cases) {
    const route = caseRoute(definition, item);
    for (const id of route) map[id] ??= item.id;
    for (const edge of edgesOf(route)) map[edge] ??= item.id;
  }
  return map;
}

// Cases a whole run goes through, judged by each case's signature edge.
export function casesUsedBy(definition, cases, run) {
  const edges = new Set();
  run.frames.forEach((frame, i) => {
    const route = i ? [run.frames[i - 1].node, ...frame.flowPath] : frame.flowPath;
    edgesOf(route).forEach(edge => edges.add(edge));
  });
  return cases.filter(item => edges.has(item.signature ?? edgesOf(caseRoute(definition, item)).at(-1)));
}

// Learning beats for case scenes. describeState(step) names the state ("house = 0, buckets = 0");
// describeAfter(before, after) may override how the new state is described.
// terms (optional) maps focus keys to the words that name them in the narration; each beat gets `terms` and the
// `focus` keys its narration mentions, so the caption and the visual highlight the same things.
export function caseLearningSteps(definition, cases, { describeState, describeAfter, formatInput = JSON.stringify, terms } = {}) {
  const byId = Object.fromEntries(cases.map(item => [item.id, item]));
  return scene => {
    const item = byId[scene.id];
    if (!item) return null;
    const { before, after } = caseFrames(definition, item);
    const label = item.inputLabel ?? formatInput(item.input);
    const result = after.result !== undefined ? `, and the code returns ${JSON.stringify(after.result)}` : '';
    const narration = `If the state is ${describeState(before)} on ${label}: ${item.rule} The new state is ${describeAfter ? describeAfter(before, after) : describeState(after)}${result}.`;
    return [{
      title: item.title,
      narration,
      step: after,
      before,
      caseId: item.id,
      terms,
      focus: mentionedFocus(narration, terms),
    }];
  };
}
