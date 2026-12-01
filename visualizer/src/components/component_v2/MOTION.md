# Motion contracts

Animation explains a state change. It never owns playback, delays algorithm state, or changes an answer. The latest supplied frame wins, including backward seeks and rapid input changes.

## Shared behavior

- `useVisualMotion()` provides one spring policy and a short opacity transition. Both the user animation preference and a live OS reduced-motion setting are honored.
- `EntityFlow` uses Framer Motion `LayoutGroup`, `layoutId`, `AnimatePresence` and layout springs. An entity keeps the same ID when moving between containers. IDs must be unique across the entire flow, independent of displayed values.
- IDs are scoped to a component instance and a run. The workspace increments a run version on successful input execution and remounts supporting visuals. A new run never borrows an old run's origin positions.
- Stack entrance/exit moves through its top. Queue entrance/exit indicates its back/front. Entries also reflow when neighboring items leave.
- Missing entities fade out; new entities enter; existing entities move to their new positions. No event handler waits for an animation to complete before accepting a seek.
- Keep labels and direction cues available when motion is disabled. A color or animation alone must not carry a decision.

## Implemented movement

| View | Motion |
| --- | --- |
| Stack / queue | Stable cards enter, transfer, pop/dequeue and reflow. |
| Heap / graph / linked list | Stable nodes interpolate positions; edges change with their endpoints, and additions/removals fade. |
| Array | Current cell lifts; pointer labels slide on dedicated lanes. |
| Segments / windows | Start position and width interpolate independently of cell identity. |
| Histogram | Heights and threshold dividers interpolate. |
| Intervals | Bounds move on the supplied common domain. |
| Coordinates | Points and labels use the same projection and transition policy. |
| Comparisons / metrics | Updated numbers enter with a short positional/opacity change; operands remain explicit. |
| 1606 requests | Upcoming → current request → assigned server or dropped; a scheduled request is not labeled completed. |
| 1606 servers | Free → reserved → executing → free, using semantic occupancy rather than transient heap order. |
| 84 | Current bar → unfinished-rectangle stack → rectangle to evaluate. |
| 103 | Tree nodes move through unseen → FIFO queue → current → visited; queue identity is independent of zigzag output. |

## Example

```jsx
<EntityFlow
  runKey={runVersion}
  label="Push into stack"
  containers={[
    { id: 'input', label: 'Incoming', items: incoming },
    { id: 'stack', label: 'Stack', kind: 'stack', items: stack },
    { id: 'output', label: 'Popped', items: removed },
  ]}
/>
```

Moving `{ id: 'node-7', label: '4' }` from `incoming` to `stack` animates the same object. A second node with value 4 needs its own ID. For heap movement, reorder items while retaining their IDs.

## Verification and limits

The browser motion test checks an actual intermediate Framer transform before it settles, then verifies stack/queue destinations, heap movement, interrupted seeking, a new run, disabled motion and an OS preference change. It also checks list boundary-link disclosure and interval pagination. No screenshots are used.

EntityFlow has a 64-item display budget and a bounded scroll region. It does not claim to animate an unlimited catalogue or infer object identity from arbitrary user code. Legacy custom scenes retain their own animations until adapted. Generic browser-to-editor or iframe-to-parent transfers are not implemented; those need an explicit host anchor protocol.
