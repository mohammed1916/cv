// Pure helpers for guided lesson progress. Local shape: { stage, [stageId]: stepIndex }.
// Remote shape (users/{uid}/progress/guided): { problems: { [number]: { stage, steps: { [stageId]: stepIndex }, done, updatedAt } } }.

const validIndex = value => {
  const number = Number(value);
  return Number.isInteger(number) && number >= 0 ? number : null;
};

// The later stage (by position in stageIds) wins, so progress never moves backwards.
function laterStage(a, b, stageIds) {
  if (!b) return a;
  if (!a) return b;
  return stageIds.indexOf(b) > stageIds.indexOf(a) ? b : a;
}

// Keeps the furthest step per stage and the later stage. Either side may be missing or partial.
export function mergeProgress(local = {}, remote = {}, stageIds = []) {
  const merged = {};
  const stage = laterStage(local.stage, remote.stage, stageIds);
  if (stage) merged.stage = stage;
  const keys = new Set([...Object.keys(local), ...Object.keys(remote)]);
  keys.delete('stage');
  for (const key of keys) {
    const a = validIndex(local[key]);
    const b = validIndex(remote[key]);
    if (a === null && b === null) continue;
    merged[key] = Math.max(a ?? 0, b ?? 0);
  }
  return merged;
}

// Converts a stored document into the local shape. Unknown or malformed fields are dropped.
export function fromRemoteDoc(data) {
  const local = {};
  if (typeof data?.stage === 'string' && data.stage) local.stage = data.stage;
  for (const [stageId, value] of Object.entries(data?.steps && typeof data.steps === 'object' ? data.steps : {})) {
    const index = validIndex(value);
    if (stageId !== 'stage' && index !== null) local[stageId] = index;
  }
  return local;
}

// Converts the local shape into one problem's stored entry (updatedAt is added by the writer).
// done is true once the final step of the final stage has been reached; it never reverts.
export function toRemoteDoc(progress = {}, done = false) {
  const steps = {};
  for (const [key, value] of Object.entries(progress)) {
    const index = validIndex(value);
    if (key !== 'stage' && index !== null) steps[key] = index;
  }
  const doc = { steps, done: Boolean(done) };
  if (typeof progress.stage === 'string' && progress.stage) doc.stage = progress.stage;
  return doc;
}

// The whole progress document is users/{uid}/progress/guided: { problems: { [number]: entry } }.
// One read loads every lesson, and one write touches a single problem's entry.
export function entryFor(doc, number) {
  const entry = doc?.problems?.[String(number)];
  return entry && typeof entry === 'object' ? entry : null;
}

// Share of the whole lesson finished, from 0 to 100. Completed stages count fully; the current stage counts by its step.
export function lessonPercent({ stageIndex = 0, stepIndex = 0, stepCount = 1, stageCount = 1 } = {}) {
  if (!stageCount || stageCount < 1) return 0;
  const within = stepCount > 0 ? Math.min(stepCount, Math.max(0, stepIndex) + 1) / stepCount : 0;
  const fraction = (Math.max(0, stageIndex) + within) / stageCount;
  return Math.max(0, Math.min(100, Math.round(fraction * 100)));
}

// Builds the rows for the progress page. entries: { [number]: { stage, steps, done, updatedAtMs } }.
// problems: [{ number, title, slug }]. Lessons without a matching problem are skipped; newest first.
export function summarizeLessons(entries = {}, problems = []) {
  const byNumber = new Map(problems.map(problem => [String(problem.number), problem]));
  const rows = [];
  for (const [number, entry = {}] of Object.entries(entries)) {
    const problem = byNumber.get(String(number));
    if (!problem) continue;
    rows.push({
      number: String(number),
      title: problem.title,
      slug: problem.slug,
      stage: typeof entry.stage === 'string' ? entry.stage : '',
      complete: entry.done === true,
      updatedAtMs: Number(entry.updatedAtMs) || 0,
    });
  }
  return rows.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
}
