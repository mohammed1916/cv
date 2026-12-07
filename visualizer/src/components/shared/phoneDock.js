// Phone bottom bar actions. The bar only forwards clicks to the controls that already own these features
// (prerequisite map, Ask AI, feedback), so their logic and state stay where they are.
// `.click()` works on elements that CSS hides, which is how those controls are hidden on phones.
export const openPrerequisiteMap = () => document.querySelector('.prerequisite-edge')?.click();
export const openAskAI = () => document.querySelector('.chat-launcher')?.click();
export const openFeedback = () => document.querySelector('.feedback-fab')?.click();
export const PHONE_QUERY = '(max-width: 768px)';
