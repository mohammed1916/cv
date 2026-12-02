const test=require('node:test');const assert=require('node:assert/strict');
const {validate,editorSnapshot,makePrompt,extractDraft}=require('../src/protocol.cjs');
const {html}=require('../src/html.cjs');
test('host rejects arbitrary commands, paths, oversized prompts and context',()=>{
 for(const message of [null,[],{type:'exec',command:'anything'},{type:'ask',prompt:'x'.repeat(4001)},{type:'ask',prompt:'ok',context:{}},{type:'ask',prompt:'ok',context:'x'.repeat(16001)},{type:'ask',prompt:'ok',includeEditor:'yes'}])assert.throws(()=>validate(message));
 assert.equal(validate({type:'ask',prompt:'Explain this',includeEditor:false}).type,'ask');
});
test('editor snapshots preserve unsaved content, version and source limit',()=>{
 const editor={document:{languageId:'javascript',getText:()=> 'viz.step("new")',version:7,fileName:'/private/project/solution.js'}};
 assert.deepEqual(editorSnapshot(editor),{source:'viz.step("new")',language:'javascript',version:7,name:'solution.js'});
 assert.throws(()=>editorSnapshot({document:{...editor.document,languageId:'ruby'}}),/Python/);
 assert.throws(()=>editorSnapshot({document:{...editor.document,getText:()=> 'a'.repeat(100001)}}),/limit/);
});
test('AI context fails closed rather than silently truncating code; drafts only extract supported languages',()=>{
 assert.throws(()=>makePrompt({prompt:'Explain',source:'x'.repeat(32001)}),/32,000/);
 assert.match(makePrompt({prompt:'Explain',source:'const a=1'}),/const a=1/);
 assert.deepEqual(extractDraft('```js\nconst x=1\n```'),{content:'const x=1\n',language:'javascript'});
 assert.deepEqual(extractDraft('```python\ndef main(): return 1\n```'),{content:'def main(): return 1\n',language:'python'});
 assert.equal(extractDraft('```sh\nrm -rf test\n```'),null);
});
test('webview CSP denies external networking and escapes resource attributes',()=>{
 const result=html({source:'vscode-resource:',script:'https://safe/entry.js?x="bad',styles:['https://safe/style.css'],base:'https://safe/'});
 assert.match(result,/default-src &#39;none&#39;/);assert.match(result,/worker-src blob:/);assert.match(result,/connect-src vscode-resource:/);
 assert.match(result,/x=&quot;bad/);assert.doesNotMatch(result,/script-src[^;]*unsafe-inline/);
 const nonce=/nonce="([^"]+)"/.exec(result)[1];assert.ok(nonce.length>20);
});
