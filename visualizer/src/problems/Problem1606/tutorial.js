import {code,alternativeCode} from './algorithm.js';
const reasons = {
  start: ['Keep track of availability', 'To assign each request without checking every running job, separate free servers from busy servers.'],
  arrival: ['Read the next request', 'The arrival time decides which jobs have finished; the duration decides when a newly assigned server becomes free.'],
  'busy-pop': ['Recover a completed server', 'We need every eligible server back before selecting one. The smallest finish time is at the busy-heap root, so release it first.'],
  'key-calc': ['Represent circular priority', 'A min-heap needs a numeric order. Encode the next turn at or after this request index so the minimum key represents the first eligible server in circular order.'],
  'free-insert': ['Make this server selectable again', 'Later requests must be able to find this released server. Return it to the ordered free structure while preserving its selection order.'],
  preferred: ['Choose where the circular search starts', 'Request i starts its search at i modulo k. Search from there rather than always favoring server zero.'],
  'bisect-compare': ['Narrow the candidate interval', 'The free IDs are sorted. Comparing the midpoint with the target lets us discard half the search interval without skipping the first eligible ID.'],
  'bisect-result': ['Select or wrap around', 'We need the first free ID at least as large as the preferred ID. If none exists, the circular rule continues at the smallest free ID.'],
  'key-select': ['Read the next circular turn', 'The virtual keys encode circular order, so the minimum key identifies the next free server without scanning every ID.'],
  'free-pop': ['Reserve the selected server', 'A server cannot accept two requests at once. Remove its key from the free heap before adding it to the busy heap.'],
  'timeline-create': ['Record when the server is occupied', 'Future requests need to know when this assignment finishes. Its occupied interval starts now and ends at arrival plus duration.'],
  assign: ['Remember the work this server handled', 'The final answer compares handled counts, so record this successful assignment in the selected server’s counter.'],
  'busy-push': ['Remember when to release this server', 'We will need the earliest completion for the next request. Store (finish time, server ID) in the busy heap so that completion is available at the root.'],
  drop: ['Drop this request', 'There is no queue in this problem. When no server is available at arrival, the request must be dropped rather than delayed.'],
  frequency: ['Find the largest count', 'Busiest means the most accepted requests, not the longest running time. Compare the per-server handled counts.'],
  multimode: ['Keep every tied winner', 'Several servers can share the maximum count. Include every matching server, not just the first one.'],
  'sift-compare': ['Compare one heap pair', 'Each comparison decides whether an item belongs above its parent. Only this pair is highlighted; a swap changes exactly these two cells.'],
  done: ['Return the busiest servers', 'The answer includes all servers whose handled count equals the maximum.'],
};
// Spoken narration for the audio. Each entry opens with where we are in the big picture, then says why this step is needed.
const spokenReasons = {
  start: 'Here is the big picture. Requests arrive in time order. Each one goes to a free server if one exists, and is dropped otherwise. At the end we count how many requests each server handled and report the busiest ones. So the first thing to set up is which servers are free and which are busy.',
  'loop-check': 'Now the loop condition. We keep going only while there is something left to decide, so this check tells us whether another request or another search step remains.',
  arrival: 'Now the next request. Its arrival time tells us which running jobs have already finished, and its duration tells us how long the server it gets will stay busy.',
  'busy-pop': 'Before we assign anything, we need to know which servers are free right now. Busy servers sit in a heap ordered by finish time, so the one that finishes first is at the top. If it finished no later than this arrival, we take it out and return it to the free pool.',
  'key-calc': 'Requests wrap around the servers, so the order we pick servers in is circular. A heap can only compare numbers, so we turn each server into a single number that encodes its place in that circular order.',
  'free-insert': 'The server we just released has to be selectable again, otherwise later requests would never see it. We put it back in the free structure, keeping the order intact.',
  preferred: 'Every request starts its search at its own index modulo k. This spreads the work instead of always favouring server zero, so we begin the search at that preferred server.',
  'bisect-compare': 'The free server IDs are kept sorted, so we can search them quickly. Comparing the middle value with our target lets us throw away half of the remaining range each time.',
  'bisect-result': 'We need the first free server whose ID is at least the preferred one. If none exists, the circular rule means we wrap around to the smallest free ID.',
  'key-select': 'The keys already encode circular order, so the smallest key is the next free server in that order. We do not have to scan every server.',
  'free-pop': 'A server cannot take two requests at once. So we take the chosen server out of the free structure before we give it this request.',
  'timeline-create': 'We record when this server is busy. The request occupies it from now until arrival plus duration. Future requests will check this interval.',
  assign: 'The answer compares how many requests each server handled, so this successful assignment goes into that server\'s count.',
  'busy-push': 'This server now has a finish time, and we will need the earliest finish time for the next request. Putting it in the busy heap makes that earliest time available at the top.',
  drop: 'Here, no server is free at this arrival. There is no queue in this problem, so the request is dropped instead of waiting.',
  frequency: 'The busiest servers are the ones with the most accepted requests, not the longest running time. So we now compare the handled counts.',
  multimode: 'Several servers can share the highest count. Every one of them is part of the answer, so we keep all of the tied winners.',
  'sift-compare': 'This is one step of restoring heap order. The two items being compared decide whether the moved item rises above its parent.',
  done: 'That is the full answer. It is every server whose handled count equals the maximum.',
};

// Spoken effect: the same facts as the on-screen action, said in words with real indices and IDs.
// Screen text keeps compact notation such as free[1]; the voice says "index 1 of the free list".
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const listOf = items => items.length <= 1 ? String(items[0] ?? 'none') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
const spokenLoopReasons = {
  requests: 'The outer loop visits each request once, in arrival order. When none are left, we move on to counting.',
  release: 'Before choosing a server, every job that has already finished must hand its server back. We keep releasing while the earliest finish time is no later than now.',
  bisect: 'The binary search keeps a range of indices that could still hold the answer. While that range is not empty, we keep halving it.',
};
function spokenImpact({ run, step, previousStep }) {
  const k = run.input.k, n = run.input.arrival.length, i = step.request, t = step.clock;
  const virtual = step.approach === 'virtual', s = step.search, top = step.busy[0];
  switch (step.phase) {
    case 'start': return `${k === 1 ? 'The only server starts' : k === 2 ? 'Both servers start' : `All ${k} servers start`} out free, so the free ${virtual ? 'heap' : 'list'} holds servers ${listOf(step.free)}.`;
    case 'loop-check': {
      const id = step.loop?.id ?? '';
      if (id === 'requests') return step.loop.condition
        ? `Request ${i} is up next. That is request ${i + 1} of ${n}.`
        : 'Every request has been handled, so the loop ends.';
      if (id === 'release') return step.loop.condition
        ? `The top of the busy heap finishes at time ${top.end}, which is no later than time ${t}. So that server is done and can be released.`
        : top ? `The earliest finish is time ${top.end}, which is after time ${t}. So every busy server is still working.`
          : 'No server is busy, so there is nothing to release.';
      if (id.startsWith('bisect') && s) {
        const what = s.purpose === 'insert' ? `the place to put server ${s.target} back` : `a free server from ${s.target} onward`;
        return step.loop.condition
          ? `Looking for ${what}, the range still runs from index ${s.left} up to index ${s.right}, so we keep halving it.`
          : `Left and right have met at index ${s.left}, so the search for ${what} is over.`;
      }
      return null;
    }
    case 'arrival': return `Request ${i} arrives at time ${t} and needs ${plural(run.input.load[i], 'time unit')}.${virtual ? '' : ` Its preferred server is server ${step.target}.`}`;
    case 'busy-pop': {
      const popped = previousStep?.busy?.[0];
      return `Server ${step.released} comes off the top of the busy heap${popped ? `, because its job ended at time ${popped.end}, no later than time ${t}` : ''}.`;
    }
    case 'key-calc': return `Server ${step.released} gets key ${step.key}. That number places it at its next turn, at or after request ${i}.`;
    case 'free-insert': return virtual
      ? `Key ${step.key} goes into the free heap, so server ${step.released} can be chosen again.`
      : `Server ${step.released} goes back into the free list at index ${s?.position ?? 0}, keeping the list in order.`;
    case 'preferred': return virtual
      ? (step.free.length ? `${plural(step.free.length, 'free key')} ${step.free.length === 1 ? 'remains' : 'remain'}, so this request can be served.` : 'No free keys remain, so this request cannot be served.')
      : step.free.length ? `${i} modulo ${k} is ${step.target}, so the search starts at server ${step.target}.`
        : `${i} modulo ${k} is ${step.target}, but no server is free right now.`;
    case 'bisect-compare': {
      if (!s) return null;
      const below = s.value < s.target;
      return `Index ${s.mid} of the free list holds server ${s.value}. ${below
        ? `That is below server ${s.target}, so the left edge moves up to index ${s.nextLeft}.`
        : `That is not below server ${s.target}, so the right edge moves down to index ${s.nextRight}.`}`;
    }
    case 'bisect-result': return s?.wrapped
      ? `No free server is numbered ${s.target} or higher. So we wrap around to the start of the list and take server ${step.server}.`
      : `Index ${s?.position} holds server ${step.server}, the first free server from ${s?.target} onward, so it is chosen.`;
    case 'key-select': return `The smallest free key is ${step.key}, and ${step.key} modulo ${k} is ${step.key % k}. So server ${step.key % k} is chosen.`;
    case 'free-pop': return virtual
      ? `Key ${step.key} comes off the free heap, so server ${step.server} is reserved.`
      : `Server ${step.server} leaves the free list at index ${s?.position ?? 0}, so no other request can take it.`;
    case 'timeline-create': return `Request ${i} runs on server ${step.server} from time ${t} until time ${t + run.input.load[i]}.`;
    case 'assign': return `That brings server ${step.server} to ${plural(step.handled[step.server], 'handled request')}.`;
    case 'busy-push': return `Server ${step.server} joins the busy heap with finish time ${t + run.input.load[i]}.`;
    case 'drop': return `All ${plural(k, 'server')} are busy at time ${t}, so request ${i} is dropped.`;
    case 'sift-compare': {
      const f = step.sift;
      if (!f) return null;
      if (f.kind === 'child') return `Of the two children, at index ${f.index} and index ${f.other}, the smaller one is at index ${f.chosen}.`;
      return f.swapped
        ? `The entries at index ${f.index} and index ${f.other} are out of order, so the two swap places.`
        : `The entries at index ${f.index} and index ${f.other} are already in order, so the sift stops here.`;
    }
    case 'frequency': return `Here are the handled counts: ${listOf(step.handled.map((c, id) => `server ${id} has ${c}`))}. The largest is ${step.best}.`;
    case 'multimode': {
      const c = step.handled[step.server], hit = c === step.best;
      return `Server ${step.server} handled ${c}, which ${hit ? `matches the maximum of ${step.best}, so it is one of the busiest` : `is not the maximum of ${step.best}`}.`;
    }
    case 'done': {
      const r = step.result ?? [];
      return r.length === 1 ? `So the busiest server is server ${r[0]}.` : `So the busiest servers are servers ${listOf(r)}.`;
    }
    default: return null;
  }
}
export function serverTutorial({run,step,previousStep}) {
  let entry = reasons[step.phase];
  if (step.phase === 'sift-compare') entry = step.sift?.kind === 'child'
    ? ['Choose the child that can rise', 'A sift-down swaps with the better child, so compare the two children before comparing the moving item.']
    : step.sift?.heap === 'free'
      ? ['Compare virtual keys on the sift path', 'Keys are ordered circularly. This comparison decides whether the moved key rises above its parent.']
      : ['Compare finish times on the sift path', 'The earliest finish belongs nearest the root. This comparison decides whether the moved entry rises above its parent.'];
  if (step.phase === 'loop-check') entry = step.loop?.id === 'release'
    ? ['Check the earliest completion', 'Only finished jobs may rejoin the free pool. If even the minimum finish time is later than arrival, every remaining job is still busy.']
    : step.loop?.id?.startsWith('bisect')
      ? ['Check the remaining search interval', 'Continue while an undecided interval remains; its boundary becomes the insertion or selection position.']
      : ['Check whether another request remains', 'Process each request once in arrival order, then compare the final handled counts.'];
  // Author the camera for the operation, rather than inherit every dashboard panel.
  const focusByPhase = {
    start:['free'], arrival:['request'], 'busy-pop':['busy'],
    'key-calc':['free'], 'free-insert':['busy','free'], preferred:['request','free'],
    'bisect-compare':['free'], 'bisect-result':['free','servers'],
    'key-select':['free'], 'free-pop':['free','servers'],
    'timeline-create':['timeline'], assign:['servers'], 'busy-push':['timeline','busy'],
    drop:['request'], frequency:['result'], multimode:['result'], done:['result'],
  };
  const focus = step.phase === 'sift-compare'
    ? [step.sift?.heap === 'free' ? 'free' : 'busy']
    : step.phase === 'loop-check'
    ? [step.loop?.id === 'release' ? 'busy' : step.loop?.id?.startsWith('bisect') ? 'free' : step.loop?.condition === false ? 'result' : 'request']
    : focusByPhase[step.phase] || ['request'];
  if (step.phase === 'free-pop' && step.approach !== 'virtual') entry = ['Reserve the selected server', 'Remove the selected ID from the sorted free list so this server cannot accept a second request while busy.'];
  if (step.phase === 'preferred' && step.approach === 'virtual') entry = ['Check available capacity', 'If the free-key heap is empty, every server is occupied and this request must be dropped. Otherwise its minimum key will determine the server.'];
  const variables = {};
  if (step.request >= 0 && !['start','frequency','multimode','done'].includes(step.phase)) {
    variables.request = `R${step.request}`;
    variables.time = step.clock;
  }
  if ((focus.includes('request') || focus.includes('timeline')) && step.request >= 0 && step.request < run.input.load.length) variables.duration = run.input.load[step.request];
  if (step.search) { variables.target=step.search.target; variables.bounds=`[${step.search.left}, ${step.search.right})`; }
  if (['key-calc','key-select','free-pop'].includes(step.phase) && step.key !== null) variables.key=step.key;
  if (['assign','timeline-create','busy-push'].includes(step.phase) && step.server !== null) variables.server=`S${step.server}`;
  if (step.phase==='busy-pop' && step.released!==null) variables.released=`S${step.released}`;
  if (step.phase==='sift-compare' && step.sift) variables.indices=`${step.sift.index} and ${step.sift.other}`;
  if (step.phase==='preferred' && step.approach !== 'virtual') variables.preferred=`S${step.target}`;
  if (['frequency','multimode','done'].includes(step.phase) && step.best !== null) variables.maximum=step.best;
  const instruction = (step.approach === 'virtual' ? alternativeCode : code).find(line => line.line === step.activeLine)?.text;
  const loopKey = step.loop?.id?.startsWith('bisect') ? 'bisect' : step.loop?.id;
  const siftReason = step.sift?.kind === 'child'
    ? 'Sifting down, the moved entry swaps with its smaller child. So we first compare the two children to see which one could rise.'
    : step.sift?.heap === 'free'
      ? 'The free heap orders servers by their circular turn. Restoring that order means comparing the moved key with its neighbour on the sift path, one pair at a time.'
      : 'The busy heap keeps the earliest finish time at the top. Restoring that order means comparing the moved entry with its neighbour on the sift path, one pair at a time.';
  const reasonText = step.phase === 'loop-check' ? spokenLoopReasons[loopKey]
    : step.phase === 'sift-compare' ? siftReason
    : step.phase === 'preferred' && step.approach === 'virtual'
      ? 'Before choosing, we check capacity. If the free heap is empty, every server is busy and this request must be dropped.'
    : spokenReasons[step.phase];
  const impact = spokenImpact({ run, step, previousStep });
  const spoken = { imperative: true, ...(reasonText ? { reason: reasonText } : {}), ...(impact ? { impact } : {}) };
  return {code:instruction,title:entry?.[0] || step.phase,reason:entry?.[1] || step.message,action:step.message,focus,variables,spoken};
}
