const fs=require('node:fs'), path=require('node:path'), {execFileSync}=require('node:child_process');
const read=p=>fs.readFileSync(p,'utf8');
const out=path.resolve(process.argv[2]||'dist'); fs.mkdirSync(out,{recursive:true});
const write=(p,v)=>fs.writeFileSync(path.join(out,p),v);
(async()=>{
const es=require('esbuild');const inputs=[];
await es.build({entryPoints:['main.tsx'],outfile:path.join(out,'preview.js'),bundle:true,minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},nodePaths:[path.resolve('vendor')],plugins:[{name:'sample',setup(b){
b.onResolve({filter:/\/(WorktreeActions|I18nContext|AgentMessageBubble|ProcessingTranscriptView|WorkerThreadRefCard)$/},()=>({path:path.resolve('isolated.ts')}));
b.onLoad({filter:/\.tsx?$/},({path:p})=>{let contents=read(p);inputs.push(contents);if(p.endsWith('AgentInsightsPreview.tsx')) contents=contents.replace('Agentic task insights — preview','Explore the timeline').replace('Dev-only harness (#/dev/agent-insights). Sample data — not a live run.','Expand a step to inspect its inputs. Open the settled process to compare results.').replace('Running — names pulse while in progress, solid when done, coral on error','In progress · Pulsing names are active, red indicates an error').replace('Settled — all done (solid names)','Settled · All steps finished, including one error').replace('View full agent process Source →','Inspect settled process →');return {contents,loader:'tsx'}});
}}]});
const compiler=await require('./vendor/tailwindcss/dist/lib.js').compile(read('vendor/tailwindcss/index.css')+'\n'+read('style.css'));
const css=compiler.build(inputs.join(' ').split(/[\s"'`{}]+/));write('site.css',es.transformSync(css,{loader:'css',minify:true}).code);
write('index.html',read('index.html'));write('LICENSE.txt',read('LICENSE'));
write('NOTICES.txt',['react','react-dom','scheduler','tailwindcss'].map(p=>p+' '+JSON.parse(read(`vendor/${p}/package.json`)).version+'\n'+read(`vendor/${p}/LICENSE`)).join('\n\n'));
const zip=path.join(out,'source.zip');fs.rmSync(zip,{force:true});execFileSync('zip',['-qr',zip,'app','vendor','LICENSE','README.md','package.json','build.cjs','index.html','style.css','isolated.ts','main.tsx']);
})();
