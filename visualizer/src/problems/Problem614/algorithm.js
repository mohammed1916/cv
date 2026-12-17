// Custom trace for problem 614. Parsing, code listing and Python reference come from the shared definition.
import { definitions } from '../families/collectionStories/definitionGroups/relationalTransformsBatch.js';

const base = definitions[614];
export const phases = base.phases;
export const code = base.code;
export const python = base.python;
export const parseInput = text => base.parse(text);

const STAGES = { roles: 3 };

function recorder(init) {
  const frames = [];
  const emit = (message, state = {}, phase = 'inspect') => {
    const { activeLine, ...rest } = state;
    frames.push(structuredClone({
      sequence: [], index: -1, metrics: {}, ...init, ...rest, message, phase,
      activeLine: activeLine ?? STAGES[rest.codeStage] ?? { start: 1, inspect: 3, update: 4 }[phase],
    }));
  };
  return { frames, emit };
}

function finish(frames, result, extra = {}) {
  frames.push(structuredClone({
    ...frames.at(-1), ...extra, phase: 'done', codeStage: 'return', activeLine: 5,
    message: `Return ${JSON.stringify(result)}. ${base.goal}`, result,
  }));
}

export function buildTrace(input) {
  const { follow } = input;
  const src = (activeRow) => ({ label: 'Follow', columns: ['followee', 'follower'], rows: follow, ...(activeRow === undefined ? {} : { activeRow }) });
  const followers = [...new Set(follow.map(r => r.follower))].sort();
  const { frames, emit } = recorder({ sourceRecords: src() });
  emit(base.goal, { output: followers, outputIndex: -1 }, 'start');
  const counts = new Map();
  for (const row of follow) counts.set(row.followee, (counts.get(row.followee) || 0) + 1);
  const followerSet = new Set(followers);
  const answer = [];
  for (const person of [...counts.keys()].sort()) {
    const keep = followerSet.has(person);
    if (keep) answer.push({ follower: person, num: counts.get(person) });
    emit(keep
      ? `${person} has ${counts.get(person)} follower(s) and also appears in the follower column, so both roles hold and the row is kept.`
      : `${person} is followed by ${counts.get(person)} user(s) but never follows anyone, so they are dropped.`, {
      sourceRecords: src(follow.findIndex(r => r.followee === person)),
      output: followers, outputIndex: followers.indexOf(person),
      table: [...counts].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([u, c]) => [u, c, followerSet.has(u) ? 'yes' : 'no', u === person ? (keep ? 'keep' : 'drop') : '']),
      tableHeaders: ['Followee', 'Their followers', 'Also follows someone', 'Decision'],
      tableCaption: 'Role 1 (followed by N) joined with role 2 (appears as a follower)',
      resultRecords: { label: 'Result', columns: ['follower', 'num'], rows: [...answer] },
      codeStage: 'roles', metrics: { person, followers: counts.get(person), alsoFollows: keep },
    }, 'update');
  }
  finish(frames, answer, { resultRecords: { label: 'Result', columns: ['follower', 'num'], rows: answer } });
  return { input, result: answer, frames };
}
