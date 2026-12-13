/* Five-step SVG lab: whole network → two layers → one channel → two matching branches. */
(() => {
  'use strict';
  const NS='http://www.w3.org/2000/svg', capText=[
    'Full network · locate the highlighted connection',
    'Zoom 1 · two adjacent layers',
    'Zoom 2 · one activation channel across the batch',
    'Compare · what Layer 2 receives',
    'Compare · what Layer 2 outputs'
  ];
  const fmt=x=>String(Number(x.toFixed(4))), vec=xs=>'['+xs.map(fmt).join(', ')+']';
  const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
  const svg=(tag,attrs={},value)=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(value!==undefined)n.textContent=value;return n};
  const edge=(x1,y1,x2,y2,cls)=>svg('line',{x1,y1,x2,y2,class:cls});
  const node=(cx,cy,r,cls)=>svg('circle',{cx,cy,r,class:cls});
  const rect=(x,y,width,height,cls)=>svg('rect',{x,y,width,height,rx:7,class:cls});
  const txt=(x,y,text,cls='bz-svg-label')=>svg('text',{x,y,class:cls,'text-anchor':'middle'},text);
  function redraw(pic,m){
    const p=m.phase;
    pic.setAttribute('viewBox',p===0?'0 0 440 176':p===1?'0 0 420 153':p===2?'0 0 410 122':'0 0 395 118');
    const g=svg('g'); pic.replaceChildren(g);
    if(p===0){
      const ls=[[38,[42,74,106,138]],[119,[27,59,91,123,155]],[203,[27,59,91,123,155]],[287,[38,70,102,134]],[371,[55,92,129]]];
      for(let i=1;i<ls.length;i++)for(const y of ls[i-1][1])for(const q of ls[i][1])g.append(edge(ls[i-1][0],y,ls[i][0],q,'bz-faint'));
      for(const [x,ys] of ls)for(const y of ys)g.append(node(x,y,7,'bz-node'));
      g.append(rect(182,43,126,72,'bz-box'),edge(203,59,287,70,'bz-link'),node(203,59,8,'bz-focus'),node(287,70,8,'bz-focus'),txt(245,35,'Focus here'));
    }else if(p===1){
      g.append(txt(91,22,'Layer 1'),txt(327,22,'Layer 2'));
      for(const y of [49,79,109])for(const q of [49,79,109])g.append(edge(96,y,324,q,'bz-faint'));
      for(const y of [49,79,109])g.append(node(96,y,9,'bz-node'),node(324,y,9,'bz-node'));
      g.append(rect(80,62,260,34,'bz-box'),edge(96,79,324,79,'bz-link'),node(96,79,11,'bz-focus'),node(324,79,11,'bz-focus'),txt(210,135,'Follow one output feature'));
    }else if(p===2){
      g.append(rect(18,12,374,99,'bz-box'),txt(205,36,'One feature · same mini-batch'));
      for(let i=0;i<m.a.raw.length;i++){const x=(i+1)*410/(m.a.raw.length+1);g.append(node(x,72,20,'bz-focus'),txt(x,77,fmt(m.a.raw[i])));}
      g.append(txt(205,103,'Earlier training snapshot'));
    }else{
      g.append(rect(12,35,91,43,'bz-panel'),txt(57,53,'Layer 1'),txt(57,68,'same inputs'),edge(103,56,139,34,'bz-link'),edge(103,56,139,87,'bz-link'),rect(139,15,119,38,'bz-panel'),rect(139,69,119,38,'bz-panel'),txt(198,38,'No BatchNorm'),txt(198,92,'BatchNorm'),edge(258,34,288,55,'bz-link'),edge(258,87,288,55,'bz-link'),rect(288,35,95,43,'bz-panel'),txt(335,53,'Layer 2'),txt(335,68,'same weights'));
    }
  }
  function build(){
    const fig=make('figure','bz-figure'),caption=make('figcaption','bz-caption'),pic=svg('svg',{'aria-hidden':'true'});
    const table=make('table','bz-table'),tc=make('caption','bz-table-caption'),head=make('thead'),row=make('tr'),body=make('tbody');
    for(const h of ['Snapshot','Without BatchNorm','With BatchNorm']){const th=make('th','',h);th.scope='col';row.append(th);}
    head.append(row);
    const cells=['Earlier','Later'].map(name=>{
      const tr=make('tr'),th=make('th','',name),off=make('td','bz-off'),on=make('td','bz-on');th.scope='row';tr.append(th,off,on);body.append(tr);return [off,on];
    });
    table.append(tc,head,body);
    const batch=make('p','bz-inputs');fig.append(caption,pic,batch,table);
    function render(m){
      if(!m){fig.hidden=true;return}
      fig.hidden=false;fig.dataset.phase=String(m.phase);
      caption.textContent=capText[m.phase];redraw(pic,m);
      batch.textContent='Mini-batch: '+m.batch.join(' · ');batch.hidden=m.phase===0;
      table.hidden=m.phase<3;
      tc.textContent=m.phase===3?'Layer 2 input values':'Layer 2 output values (same toy weights)';
      for(const [i,data] of [m.a,m.b].entries()){
        cells[i][0].textContent=vec(m.phase===4?data.rawOutput:data.raw);
        cells[i][1].textContent=vec(m.phase===4?data.bnOutput:data.bn);
      }
    }
    return {fig,render};
  }
  const examples=window.AtlasBatchZoom?.examples;
  if(examples?.length===5 && window.AtlasWorkedExamples){
    window.AtlasWorkedExamples=Object.freeze({...window.AtlasWorkedExamples,'batch-normalization-2015':examples});
  }
  window.AtlasBatchZoom={...window.AtlasBatchZoom,build};
})();
