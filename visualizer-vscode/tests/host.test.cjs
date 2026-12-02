const test=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');const path=require('node:path');
function host({trusted=true,models=true,signedIn=true,pro=true}={}){
 const commands={},sent=[],documents=[],errors=[];let receive,disposed;const state={prompts:[]};
 const doc={languageId:'javascript',version:4,fileName:'/example.js',getText:()=> 'const x=42'};
 const editor={document:doc,selection:{isEmpty:true}};
 const api={Uri:{joinPath:(root,...parts)=>path.join(root,...parts)},ViewColumn:{One:1,Beside:2},workspace:{isTrusted:trusted,onDidGrantWorkspaceTrust:()=>({dispose(){}}),openTextDocument:async options=>{documents.push(options);return {...doc,...options,getText:()=>options.content};}},window:{activeTextEditor:editor,onDidChangeActiveTextEditor:()=>({dispose(){}}),showTextDocument:async document=>({document}),showErrorMessage:message=>errors.push(message),showQuickPick:async items=>items[0],showInputBox:async()=> 'Explain this',createWebviewPanel:()=>({reveal(){},webview:{cspSource:'test:',asWebviewUri:value=>({toString:()=>value}),postMessage:message=>sent.push(message),onDidReceiveMessage:fn=>{receive=fn;}},onDidDispose:fn=>{disposed=fn;}})},commands:{registerCommand:(id,fn)=>{commands[id]=fn;return {dispose(){}};}},CancellationTokenSource:class {token={isCancellationRequested:false};cancel(){this.token.isCancellationRequested=true;}dispose(){}},LanguageModelChatMessage:{User:content=>({content})},lm:{selectChatModels:async()=>models?[{name:'Test model',vendor:'fixture',maxInputTokens:8000,countTokens:async()=>100,sendRequest:async messages=>{state.prompts=messages;return {text:(async function*(){yield 'An explanation.\n```javascript\nviz.step("reviewed")\n```';})()};}}]:[]}};
 const module={exports:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/extension.cjs'),'utf8'),{module,setInterval,clearInterval,require:id=>id==='vscode'?api:id==='./access.cjs'?{DesktopAccess:class{async require(kind,number){if(!signedIn)throw new Error('Sign in to Visualizer');if((kind==='playground'&&!pro)||(kind==='problem'&&number!=='1'&&!pro))throw new Error('Requires Pro');return {signedIn,playground:pro,allowedProblems:pro?['1','84']:['1'],validUntil:Date.now()+300000};}async refresh(){return {signedIn};}}}:id.startsWith('.')?require(path.join(__dirname,'../src',id)):require(id)});
 module.exports.activate({extensionPath:path.join(__dirname,'..'),extensionUri:path.join(__dirname,'..'),subscriptions:[]});
 return {commands,sent,documents,errors,state,receive:async msg=>receive(msg),dispose:()=>disposed()};
}
test('run queues exact unsaved editor snapshot until ready; no execution in host',async()=>{
 const h=host();await h.commands['visualizer.runEditor']();assert.equal(h.sent.length,0);await h.receive({type:'ready'});
 assert.equal(h.sent[0].source,'const x=42');assert.equal(h.sent[0].version,4);assert.equal(h.documents.length,0);
});
test('untrusted workspaces reject run and AI',async()=>{
 const h=host({trusted:false});await h.commands['visualizer.open']();await h.receive({type:'ready'});await h.receive({type:'runEditor'});await h.receive({type:'ask',provider:'vscode',prompt:'Explain'});
 assert.equal(h.sent.filter(m=>m.type==='error').length,2);assert.equal(h.state.prompts.length,0);
});
test('AI excludes editor by default; proposal opens only by explicit ID and never writes file',async()=>{
 const h=host();await h.commands['visualizer.open']();await h.receive({type:'ready'});await h.receive({type:'ask',provider:'vscode',prompt:'Explain the graph',context:'frame 2'});
 assert.ok(!h.state.prompts[0].content.includes('const x=42'));assert.ok(h.state.prompts[0].content.includes('frame 2'));assert.equal(h.documents.length,0);
 const done=h.sent.find(m=>m.type==='aiDone');assert.ok(done.draftId);await h.receive({type:'openDraft',id:done.draftId});assert.equal(h.documents[0].language,'javascript');assert.match(h.documents[0].content,/viz.step/);
 await h.receive({type:'openDraft',id:'/etc/passwd'});assert.equal(h.sent.at(-1).type,'error');
});
test('missing models produces actionable error without applying code',async()=>{
 const h=host({models:false});await h.commands['visualizer.open']();await h.receive({type:'ready'});await h.receive({type:'ask',provider:'vscode',prompt:'Explain',includeEditor:true});assert.match(h.sent.at(-1).message,/No VS Code language models/);assert.equal(h.documents.length,0);
});

test('signed-out and free accounts cannot bypass native run gates through commands or messages',async()=>{
 const signedOut=host({signedIn:false});await signedOut.commands['visualizer.runEditor']();assert.match(signedOut.errors[0],/Sign in/);
 const free=host({pro:false});await free.commands['visualizer.open']();await free.receive({type:'ready'});await free.receive({type:'runEditor'});assert.match(free.sent.at(-1).message,/Pro/);
 await free.receive({type:'openProblem',number:'84'});assert.match(free.sent.at(-1).message,/Pro/);
 await free.receive({type:'openProblem',number:'1'});assert.equal(free.sent.at(-1).type,'problemAuthorized');
});
