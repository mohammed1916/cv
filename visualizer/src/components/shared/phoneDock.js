// Phone bottom bar actions. The bar only forwards clicks to the controls that already own these features
// (prerequisite map, Ask AI, feedback), so their logic and state stay where they are.
// `.click()` works on elements that CSS hides, which is how those controls are hidden on phones.
export const openPrerequisiteMap = () => document.querySelector('.try-problem-bar')?.click();
export const openAskAI = () => document.querySelector('.chat-launcher')?.click();
export const openFeedback = () => document.querySelector('.feedback-fab')?.click();
// Problem pages: the Lab's Guided action presses the workspace's own Guided | Lab switch.
export const openGuided = () => document.querySelector('.algorithm-workspace__phone-modes [data-mode="steps"]')?.click();
export const PHONE_QUERY = '(max-width: 768px)';
