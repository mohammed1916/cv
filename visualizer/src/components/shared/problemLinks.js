// Our own problem pages, keyed by problem number, from the generated problem-links.json
// (npm run gen:problem-data). Small on purpose: linking to a problem needs only its title, slug and a code flag.
import PROBLEM_LINKS from '../../generated/problem-links.json';

// { title, slug } when the visualizer has this problem, otherwise null.
export function problemLink(number) {
  const link = PROBLEM_LINKS[String(number)];
  return link?.slug ? { title: link.title, slug: link.slug } : null;
}

export function problemPath(slug) {
  // The app routes problems by hash (App.jsx matches `#${slug}`), so links must use the hash too.
  return `#${slug}`;
}

// True when the problem has a solution in the app (a static flag, so cards can check it without loading code).
export function hasSolutionCode(number) {
  return PROBLEM_LINKS[String(number)]?.hasCode === true;
}
