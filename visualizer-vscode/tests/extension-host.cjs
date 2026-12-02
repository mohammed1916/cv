const vscode=require('vscode');const assert=require('node:assert/strict');
exports.run=async()=>{
 const extension=vscode.extensions.getExtension('visualizer-local.visualizer-vscode');assert.ok(extension);await extension.activate();
 const commands=await vscode.commands.getCommands(true);for(const id of ['visualizer.open','visualizer.signIn','visualizer.signOut','visualizer.runEditor'])assert.ok(commands.includes(id));
 await vscode.commands.executeCommand('visualizer.open');const deadline=Date.now()+20000;while(!extension.exports.getStatus().ready&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,100));
 assert.equal(extension.exports.getStatus().ready,true);await vscode.commands.executeCommand('visualizer.signOut');
 console.log('PASS actual extension activation, auth command registration and signed-out webview handshake. Live account flow requires backend deployment.');
};
