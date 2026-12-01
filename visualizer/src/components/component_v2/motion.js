// One policy for every v2 movement. Renderers never change algorithm state on animation completion.
export function motionPolicy(enabled = true, reduced = false) {
  return enabled && !reduced
    ? { enabled: true, transition: { type: 'spring', stiffness: 330, damping: 30, mass: .8 }, fade: { duration: .22 }, duration: .42 }
    : { enabled: false, transition: { duration: 0 }, fade: { duration: 0 }, duration: 0 };
}
export function validateFlow(containers) {
  const ids = new Set();
  const containerIds = new Set();
  let count = 0;
  for (const container of containers) {
    if (containerIds.has(container.id)) return 'Container IDs must be unique.';
    containerIds.add(container.id);
    for (const item of container.items) {
      if (item.id == null || ids.has(item.id)) return 'Every moving entity needs one unique ID across all containers.';
      ids.add(item.id); count++;
    }
  }
  return count > 64 ? 'Select a group of at most 64 moving entities to keep transfers readable.' : null;
}
