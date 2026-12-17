import fs from 'node:fs';
const [input, comparisonFile, specsFile] = process.argv.slice(2);
if (!input) throw Error('Usage: node tools/build-visual-explainers.mjs mapping.json [model-comparison.html] [model-specs.json]');
const index = fs.readFileSync('index.html','utf8');
const start = index.indexOf('`{"events":[');
if (start < 0) throw Error('Timeline data not found');
const end = index.indexOf('`)', start+1);
const raw=index.slice(start+1,end).replace(/\\\\/g,'\\').replace(/\\`/g,'`').replace(/\\\$/g,'$');
const events = new Set(JSON.parse(raw).events.map(e=>e.id));
const mapping = JSON.parse(fs.readFileSync(input,'utf8'));
if (!mapping || Array.isArray(mapping) || typeof mapping !== 'object') throw Error('Expected an object keyed by event ID');
const result = Object.create(null);
for (const [event,e] of Object.entries(mapping)) {
  if (!events.has(event)) throw Error('Unknown event '+event);
  if (!e || !/^[\w-]{11}$/.test(e.videoId) || !Number.isInteger(e.durationSeconds) ||
      e.durationSeconds<1 || e.durationSeconds>1800 || typeof e.title!=='string' || !e.title.trim()) {
    throw Error('Invalid video metadata for '+event);
  }
  result[event]={videoId:e.videoId,durationSeconds:e.durationSeconds,title:e.title.trim()};
}
const html = comparisonFile ? fs.readFileSync(comparisonFile,'utf8') : '';
const specs = specsFile ? JSON.parse(fs.readFileSync(specsFile,'utf8')) : {};
const modelSpecs = Object.create(null);
for (const [id,spec] of Object.entries(specs)) {
  if (!events.has(id)) throw Error('Unknown specification event '+id);
  const fields = ['variant','architecture','parameters','layers','input','trainingData','sourceUrl'];
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) throw Error('Invalid spec for '+id);
  modelSpecs[id] = Object.fromEntries(fields.filter(k=>spec[k]!=null).map(k=>{
    if (!['number','string'].includes(typeof spec[k])) throw Error('Invalid spec field '+id+' '+k);
    const value=String(spec[k]).trim();
    if (k==='sourceUrl' && new URL(value).protocol!=='https:') throw Error('Invalid source URL');
    return [k,value];
  }));
}
fs.writeFileSync('assets/visual-explainers/data.js',
  'window.AtlasVisualExplainers = '+JSON.stringify(result,null,2)+';\n'+
  'window.AtlasModelComparisonHTML = '+JSON.stringify(html)+';\n'+
  'window.AtlasModelSpecs = '+JSON.stringify(modelSpecs,null,2)+';\n');
console.log('Generated',Object.keys(result).length,'of',events.size,'cards.');
