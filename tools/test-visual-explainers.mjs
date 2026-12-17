import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
class Element {
  constructor(tag) {this.tag=tag;this.childNodes=[];this.dataset={};}
  append(...children){this.childNodes.push(...children);}
}
let Widget;
const window = {AtlasVisualExplainers:{'bert-2018':{videoId:'abcdefghijk',title:'Fixture',durationSeconds:1800}},
  AtlasModelComparisonHTML:'<section class="test-chart">model comparison</section>',
  AtlasModelSpecs:{'alexnet-2012':{architecture:'CNN',trainingData:'ImageNet'}}};
const context={window,HTMLElement:Element,document:{createElement:tag=>new Element(tag)},customElements:{define:(name,model)=>{
  assert.equal(name,'atlas-visual-explainer');Widget=model;
}}};
vm.runInNewContext(fs.readFileSync('assets/visual-explainers/widget.js','utf8'),context);
function render(id){
  const e=new Widget();e.dataset.event=id;e.connectedCallback();e.connectedCallback();return e.childNodes;
}
const [paragraph,chart]=render('bert-2018');
const [link,platform]=paragraph.childNodes;
assert.equal(link.href,'https://www.youtube.com/watch?v=abcdefghijk');
assert.equal(link.target,'_blank');
assert.equal(link.rel,'noopener noreferrer');
assert.equal(link.textContent,'Visual explainer: Fixture (30:00)');
assert.match(platform.textContent,/opens in a new tab/);
assert.equal(chart.tag,'details');
assert.match(chart.childNodes[1].innerHTML,/test-chart/);
for(const id of ['gpt-2018','gpt2-2019','gpt3-2020','llama-2023']) assert.equal(render(id)[0].tag,'details');
assert.equal(render('alexnet-2012')[0].childNodes[1].childNodes.at(-1).textContent,'ImageNet');
assert.equal(render('other').length,0);
const index=fs.readFileSync('index.html','utf8');
assert.match(index,/t&&\(0,q\.jsx\)\(`atlas-visual-explainer`,\{"data-event":e\.id\}/);
assert.match(index,/t&&window\.AtlasNarratedLessons\?/);
console.log('Widget DOM unit checks passed: link, runtime, comparison, optional specifications, scope and existing narrated lessons.');
