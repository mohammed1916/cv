// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prototype-chain check: walk the object's prototype links until the class prototype is found.

const CODE = `def is_instance_of(obj, cls):
    if obj is None or cls is None:
        return False
    proto = type(obj)
    while proto is not None:
        if proto is cls:
            return True
        proto = proto.__mro__[1] if len(proto.__mro__) > 1 else None
    return False
`;

const SIMILAR = [
  { number: 2619, title: 'Array Prototype Last', relation: 'general_pattern', pattern: 'extend or inspect prototypes' },
  { number: 2620, title: 'Counter', relation: 'general_pattern', pattern: 'JavaScript closures and function objects' },
];

export const template = {
  category: 'Objects',
  pattern: 'Walk the class chain',
  templateName: 'class-chain-walk',
  title: 'Check if object instance of class',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Primitive values', text: 'Handle primitives separately when they have no prototype chain.' },
    { name: 'Chain source', text: 'Use the language prototype link instead of the class list when the runtime differs.' },
  ],
  patterns: [
    { name: 'Follow the links', text: 'Each step moves to the next link in the chain until it ends.' },
    { name: 'Guard the ends', text: 'Return false for missing values before the walk starts.' },
  ],
};
