import fs from 'node:fs';
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});
const files=Object.fromEntries(fs.readdirSync('public').map(n=>['/'+n,fs.readFileSync('public/'+n,n.endsWith('.pdf')?'base64':'utf8')]))
fs.writeFileSync('dist/server/index.js','const files='+JSON.stringify(files)+';\n'+fs.readFileSync('worker.mjs','utf8'))
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
