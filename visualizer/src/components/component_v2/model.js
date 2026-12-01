export const DEFAULT_SETTINGS = Object.freeze({ indices: 'below', labels: true, overlays: true, degrees: true, weights: true, motion: true, explanation: true });
export function normalizeSettings(value = {}) {
  value = value && typeof value === 'object' ? value : {};
  return Object.fromEntries(Object.entries(DEFAULT_SETTINGS).map(([key, fallback]) => [key,
    key === 'indices' ? (['below', 'inside', 'hidden'].includes(value[key]) ? value[key] : fallback)
      : typeof value[key] === 'boolean' ? value[key] : fallback]));
}
export function pageWindow(length, active = 0, selected = null, size = 32) {
  const count = Math.max(0, Math.floor(Number.isFinite(length) ? length : 0));
  const limit = Math.max(1, Math.min(64, Math.floor(size) || 32));
  const last = Math.max(0, Math.ceil(count / limit) - 1);
  const page = Math.max(0, Math.min(last, Math.floor((selected ?? Math.floor(active / limit)) || 0)));
  return { page, last, start: page * limit, end: Math.min(count, (page + 1) * limit), count };
}
export function positionPercent(value, min, max) {
  return Number.isFinite(value) && max > min ? Math.max(0, Math.min(100, (value - min) / (max - min) * 100)) : 0;
}
// Transport-safe context for playground/host integrations. No DOM or speech dependency.
export function visualContext({ problem, goal, entities = [], comparisons = [], transitions = [], prerequisites = [] }) {
  return { version: 2, problem: String(problem), goal: typeof goal === 'string' ? goal : goal?.summary ?? '',
    entities: entities.slice(0, 64), comparisons: comparisons.slice(0, 16), transitions: transitions.slice(0, 16), prerequisites,
    omittedEntities: Math.max(0, entities.length - 64) };
}
