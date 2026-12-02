'use strict';
const vscode = require('vscode');
const fs = require('node:fs');
const path = require('node:path');
const {validate, editorSnapshot, makePrompt, extractDraft} = require('./protocol.cjs');
const {runPython,localModels,localChat}=require('./local.cjs');
const {DesktopAccess}=require('./access.cjs');
const {html} = require('./html.cjs');
function activate(context) {
  let panel, ready = false, pending = [], lastEditor = vscode.window.activeTextEditor, aiRun, pythonRun, lastPythonFrames=0;
  const drafts = new Map();
  const post = message => {if (ready && panel) panel.webview.postMessage(message); else pending.push(message);};
  const access=new DesktopAccess({secrets:context.secrets,openExternal:url=>vscode.env.openExternal(vscode.Uri.parse(url)),notify:message=>{
    if(message.type==='access'&&!message.access.signedIn){aiRun?.cancel();pythonRun?.abort();drafts.clear();pending=pending.filter(m=>!['run','pythonResult','problemAuthorized'].includes(m.type));}
    else if(message.type==='access'&&!message.access.playground)pythonRun?.abort();
    post(message);
  }});
  const trusted = () => {if (!vscode.workspace.isTrusted) throw new Error('Trust this workspace before running editor code or requesting AI.');};
  const notifyError = error => {post({type:'error',message:error.message || String(error)});};
  context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(editor=>{if(editor) lastEditor=editor;}));
  function open() {
    if(panel){panel.reveal(vscode.ViewColumn.Beside,true);return;}
    const dist=vscode.Uri.joinPath(context.extensionUri,'dist');
    const manifestPath=path.join(context.extensionPath,'dist','.vite','manifest.json');
    if(!fs.existsSync(manifestPath)) throw new Error('Build this extension first: npm run build in visualizer-vscode.');
    const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
    const entry=Object.values(manifest).find(value=>value.isEntry);
    panel=vscode.window.createWebviewPanel('visualizer','Visualizer', {viewColumn:vscode.ViewColumn.Beside,preserveFocus:true}, {enableScripts:true,localResourceRoots:[dist],retainContextWhenHidden:true});
    const uri=file=>panel.webview.asWebviewUri(vscode.Uri.joinPath(dist,file)).toString();
    panel.webview.html=html({source:panel.webview.cspSource,script:uri(entry.file),styles:(entry.css||[]).map(uri),base:uri('')+'/'});
    panel.webview.onDidReceiveMessage(async raw=>{
      try {
        const message=validate(raw);
        if(message.type==='ready'){ready=true;const queue=pending;pending=[];queue.forEach(post);post({type:'trust',trusted:vscode.workspace.isTrusted});await access.refresh();}
        if(message.type==='signIn')await access.signIn();
        if(message.type==='signOut')await access.signOut();
        if(message.type==='refreshAccess')await access.refresh();
        if(message.type==='plans')await vscode.env.openExternal(vscode.Uri.parse('https://visualizer.pro/'));
        if(message.type==='openProblem'){const account=await access.require('problem',message.number);post({type:'problemAuthorized',number:message.number,validUntil:account.validUntil});}
        if(message.type==='newExample') await newExample(message.language);
        if(message.type==='runEditor') await runEditor(message);
        if(message.type==='cancelRun') pythonRun?.abort();
        if(message.type==='ask') await ask(message);
        if(message.type==='cancelAI') aiRun?.cancel();
        if(message.type==='openDraft') {
          await access.require('signedIn');
          const draft=drafts.get(message.id);if(!draft) throw new Error('This proposal has expired. Ask again.');
          const document=await vscode.workspace.openTextDocument(draft);
          await vscode.window.showTextDocument(document,vscode.ViewColumn.One);
        }
      }catch(error){notifyError(error);}
    },undefined,context.subscriptions);
    panel.onDidDispose(()=>{panel=undefined;ready=false;pending=[];aiRun?.cancel();pythonRun?.abort();drafts.clear();},undefined,context.subscriptions);
  }
  async function newExample(language='javascript'){
    await access.require('playground');
    const content=fs.readFileSync(path.join(context.extensionPath,'dist',language==='python'?'python-example.py':'playground-example.js'),'utf8');
    const document=await vscode.workspace.openTextDocument({language,content});
    lastEditor=await vscode.window.showTextDocument(document,vscode.ViewColumn.One);
  }
  async function runEditor(options={}){
    trusted();await access.require('playground');const snapshot=editorSnapshot(vscode.window.activeTextEditor||lastEditor);open();const previousPython=pythonRun;pythonRun=undefined;previousPython?.abort();
    if(snapshot.language!=='python'){post({type:'run',...snapshot});return;}
    const input=JSON.parse(options.input||'null');
    const controller=new AbortController();pythonRun=controller;lastPythonFrames=0;post({type:'pythonStart',name:snapshot.name});
    try{
      const trace=await runPython({executable:vscode.workspace.getConfiguration('visualizer').get('pythonPath','python3'),runner:path.join(context.extensionPath,'dist/python-runner.py'),source:snapshot.source,input,entry:options.entry||null,signal:controller.signal});
      if(!controller.signal.aborted){lastPythonFrames=trace.traceFrames.length;post({type:'pythonResult',trace,name:snapshot.name});}
    }catch(error){if(pythonRun===controller){if(!controller.signal.aborted)post({type:'error',message:error.message});else post({type:'pythonCancelled'});}}
    finally{if(pythonRun===controller)pythonRun=undefined;}
  }
  async function ask(message){
    trusted();await access.require(message.includeEditor?'playground':message.problemId?'problem':'signedIn',message.problemId);if(aiRun) throw new Error('Wait for the current response or cancel it.');
    const tokenSource=new vscode.CancellationTokenSource();aiRun=tokenSource;
    let source='';
    try {
      if(message.includeEditor){const editor=vscode.window.activeTextEditor||lastEditor;if(!editor)throw new Error('No active editor to include.');source=editor.selection.isEmpty?editor.document.getText():editor.document.getText(editor.selection);}
      const example=fs.readFileSync(path.join(context.extensionPath,'dist','playground-example.js'),'utf8');
      const prompt=makePrompt({...message,source})+'\n\nSupported playground API example (reference, not user code):\n'+example;
      if(message.provider!=='vscode'){
        const abort=new AbortController();const cancel=tokenSource.token.onCancellationRequested(()=>abort.abort());
        const timer=setTimeout(()=>abort.abort(),120000);
        try{
          const base=vscode.workspace.getConfiguration('visualizer').get('ollamaUrl','http://127.0.0.1:11434');
          const models=await localModels(base,abort.signal);
          if(!models.length)throw new Error('No local Ollama models are installed. Download a local model with ollama pull, then retry.');
          const model=await vscode.window.showQuickPick(models,{placeHolder:'Choose an installed local Ollama model'});
          if(!model||abort.signal.aborted){post({type:'aiDone',cancelled:true});return;}
          post({type:'aiStart',model:'Local Ollama: '+model});
          const text=await localChat({base,model,prompt,signal:abort.signal});
          const draft=extractDraft(text),id=String(Date.now());if(draft){drafts.clear();drafts.set(id,draft);}
          post({type:'aiChunk',text});post({type:'aiDone',draftId:draft?id:null});return;
        }catch(error){if(abort.signal.aborted){post({type:'aiDone',cancelled:true});return;}throw new Error('Local Ollama: '+error.message);}
        finally{clearTimeout(timer);cancel.dispose();}
      }
      const models=await vscode.lm.selectChatModels();
      if(!models.length)throw new Error('No VS Code language models are available. Add a model provider in VS Code, then retry.');
      const chosen=await vscode.window.showQuickPick(models.map(model=>({label:model.name,description:model.vendor,model})),{placeHolder:'Choose the model for this request'});
      if(!chosen||tokenSource.token.isCancellationRequested){post({type:'aiDone',cancelled:true});return;}
      const messages=[vscode.LanguageModelChatMessage.User(prompt)];
      const tokens=await chosen.model.countTokens(messages[0],tokenSource.token);
      if(tokens>chosen.model.maxInputTokens-1024)throw new Error('Context exceeds this model’s input budget. Select less code.');
      post({type:'aiStart',model:chosen.label});
      const response=await chosen.model.sendRequest(messages,{},tokenSource.token);
      let text='';
      for await(const fragment of response.text){
        if(tokenSource.token.isCancellationRequested)break;
        text+=fragment;if(text.length>64000){tokenSource.cancel();throw new Error('Response exceeds the 64,000-character limit. Ask a narrower question.');}
        post({type:'aiChunk',text:fragment});
      }
      if(tokenSource.token.isCancellationRequested){post({type:'aiDone',cancelled:true});return;}
      const draft=extractDraft(text);const id=String(Date.now());
      if(draft){drafts.clear();drafts.set(id,draft);}
      post({type:'aiDone',draftId:draft?id:null});
    } finally {tokenSource.dispose();if(aiRun===tokenSource)aiRun=undefined;}
  }
  const command=(name,fn)=>context.subscriptions.push(vscode.commands.registerCommand(name,async(...args)=>{try{return await fn(...args);}catch(error){vscode.window.showErrorMessage(error.message);if(panel)notifyError(error);}}));
  command('visualizer.open',open);
  command('visualizer.signIn',async()=>{open();await access.signIn();});
  command('visualizer.signOut',()=>access.signOut());
  command('visualizer.runEditor',options=>runEditor(validate({...options,type:'runEditor'})));
  command('visualizer.newExample',async()=>{open();await newExample();});
  command('visualizer.ask',async()=>{const prompt=await vscode.window.showInputBox({prompt:'Ask about the active code (selection, or full document up to 32,000 characters)'});if(prompt){open();await ask(validate({type:'ask',prompt,includeEditor:true}));}});
  context.subscriptions.push(vscode.workspace.onDidGrantWorkspaceTrust(()=>post({type:'trust',trusted:true})),{dispose:()=>{aiRun?.cancel();pythonRun?.abort();}});
  const accessTimer=setInterval(()=>{if(panel&&!access.signingIn)access.refresh().catch(notifyError);},60000);
  accessTimer.unref?.();context.subscriptions.push({dispose:()=>clearInterval(accessTimer)});
  return Object.freeze({getStatus:()=>({ready,pendingMessages:pending.length,lastPythonFrames})});
}
module.exports={activate};
