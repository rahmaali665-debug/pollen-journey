// node gen_voice.mjs <voice_script.json> <engine.js>  : writes the code->caption table into engine.js
import fs from 'fs';
const [,, jsonPath, enginePath] = process.argv;
const lines = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const seen = new Set();
const body = lines.map(l => { if (seen.has(l.code)) throw new Error('dup ' + l.code); seen.add(l.code);
  return '    ' + JSON.stringify(l.code) + ': ' + JSON.stringify(l.caption); }).join(',\n');
let src = fs.readFileSync(enginePath, 'utf8');
const re = /(\/\* VOICE-BEGIN \*\/\n)[\s\S]*?(\s*\/\* VOICE-END \*\/)/;
if (!re.test(src)) throw new Error('markers missing');
src = src.replace(re, (m, a, b) => a + '  var VOICE = {\n' + body + '\n  };' + b);
fs.writeFileSync(enginePath, src);
console.log('voice lines:', lines.length);
