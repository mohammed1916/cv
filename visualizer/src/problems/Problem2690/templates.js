// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a catch-all attribute hook: any unknown name returns a value built from the name.

const SIMILAR = [
  { number: 2619, title: 'Array Prototype Last', relation: 'similar_to', pattern: 'extend object behaviour through a generic hook' },
  { number: 2695, title: 'Array Wrapper', relation: 'similar_to', pattern: 'wrap a container and route attribute access' },
];

const CODE = `class InfiniteMethods:
    def __getattribute__(self, name):
        # every name the caller asks for returns a function
        def method(*args):
            return f"{name}:{len(args)}"
        return method
`;

export const template = {
  category: 'Objects',
  pattern: 'Attribute hook',
  templateName: 'generic-attribute-hook',
  title: 'Infinite method object',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Known names', text: 'Check known names first and only handle unknown names in the hook.' },
    { name: 'Return value', text: 'Change what each generated method returns.' },
  ],
  patterns: [
    { name: 'Route by name', text: 'The name decides what the returned function does.' },
    { name: 'Wrap on access', text: 'Build the callable only when the attribute is read.' },
  ],
};
