// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the stack of right-movers: robots are processed in position order, and a left-mover fights the right-movers on the stack.

const SIMILAR = [
  { number: 735, title: 'Asteroid Collision', relation: 'variation_of', pattern: 'stack of moving items where the opposite direction fights the top' },
  { number: 853, title: 'Car Fleet', relation: 'similar_to', pattern: 'sort by position, then resolve each item against a stack' },
];

const CODE = `def robot_survivors(positions, healths, directions):
    n = len(positions)
    h = list(healths)
    order = sorted(range(n), key=lambda i: positions[i])
    stack = []                          # right-movers still waiting to meet a left-mover
    for i in order:
        if directions[i] == "R":
            stack.append(i)
            continue
        while stack and h[i] > 0:
            top = stack[-1]
            if h[top] > h[i]:
                h[top] -= 1
                h[i] = 0
            elif h[top] < h[i]:
                h[i] -= 1
                h[top] = 0
                stack.pop()
            else:
                h[top] = 0
                h[i] = 0
                stack.pop()
    return [h[i] for i in range(n) if h[i] > 0]
`;

export const template = {
  category: 'Stack',
  pattern: 'Stack of same-direction items',
  templateName: 'stack-meeting-collisions',
  title: 'Robots left after head-on collisions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Collision rule', text: 'Change the health comparison to match the rule; the stack stays the same.' },
    { name: 'Output order', text: 'Return the survivors in their original order, as above, or by position.' },
    { name: 'Single direction', text: 'With only one direction, nothing collides and the answer is the input.' },
  ],
  patterns: [
    { name: 'Sort by position', text: 'Robots meet in position order, so the scan follows the line.' },
    { name: 'Stack of pending', text: 'Right-movers wait on the stack until a left-mover reaches them.' },
    { name: 'Health decides', text: 'The stronger side survives with one less health.' },
  ],
};
