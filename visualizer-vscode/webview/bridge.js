const api=typeof acquireVsCodeApi==='function'?acquireVsCodeApi():null;
export const bridge={post:message=>api?.postMessage(message),getState:()=>api?.getState()||{},setState:state=>api?.setState(state)};
