/* An offline affine-neuron training trace. The wider architecture is a schematic locator only. */
(() => {
  'use strict';
  const original=window.AtlasWorkedExamples;
  if(!original) return;
  const fmt=(n,d=4)=>String(Number(n.toFixed(d)));
  const vec=xs=>'['+xs.map(x=>fmt(x)).join(', ')+']';
  const dot=(w,x)=>w[0]*x[0]+w[1]*x[1];
  const learning=(w,row)=>{
    const yhat=dot(w,row.x), error=yhat-row.y;
    return {yhat,loss:error*error/2,g:row.x.map(x=>error*x)};
  };
  const coeff={beta1:.9,beta2:.999,eps:1e-8};
  function update(p,g,rate,t){
    const m=g.map((v,i)=>coeff.beta1*p.m[i]+(1-coeff.beta1)*v);
    const v=g.map((v,i)=>coeff.beta2*p.v[i]+(1-coeff.beta2)*v*v);
    const mh=m.map(x=>x/(1-coeff.beta1**t)), vh=v.map(x=>x/(1-coeff.beta2**t));
    return {m,v,mh,vh,w:p.w.map((w,i)=>w-rate*mh[i]/(Math.sqrt(vh[i])+coeff.eps))};
  }
  const sgd=(w,g,rate)=>w.map((x,i)=>x-rate*g[i]);
  const datum=(x,y,input)=>({x,y,input});
  const dna=sequence=>({
    input:sequence, x:[[...sequence].filter(c=>c==='G'||c==='C').length/sequence.length,1],
    y:sequence.length===4?.4:.6
  });
  const protein=sequence=>({
    input:sequence,x:[[...sequence].filter(c=>c==='S'||c==='T').length/sequence.length,1],
    y:sequence.length===5?.7:.3
  });
  const definitions=[
    {title:'Two weights, different gradient scales',kind:'Numeric',labels:['Feature A','Feature B'],w:[1,1],rate:.01, rows:[datum([4,1],4,'Numeric pair: [4, 1]'),datum([1,2],2,'Numeric pair: [1, 2]')], feature:'Two numeric inputs stay visible while the selected links change.'},
    {title:'Learn a toy score for a conversational reply',kind:'Everyday text',labels:['Thanks cue','Question cue'],w:[.30,.20],rate:.05, rows:[datum([1,0],.70,'“Thanks, that helps.”'),datum([1,1],.40,'“Thanks! Can I ask one more?”')], feature:'The two features are hand-set binary cues, not hidden embeddings.'},
    {title:'DNA sequence → GC feature → weight update',kind:'Biology',labels:['GC fraction','Constant bias input'],w:[.4,.1],rate:.1, rows:[dna('ACGT'),dna('AAGGTT')], feature:'Count G or C and divide by sequence length to build x₁. The targets are fictional classroom labels, not biological measurements.',mark:'GC'},
    {title:'Protein letters → S/T fraction → weight update',kind:'Biology',labels:['S/T fraction','Constant bias input'],w:[.1,.2],rate:.08, rows:[protein('AGSTK'),protein('TAGSTK')], feature:'Count the letters S and T, then divide by length. These invented fragments and labels are for computing features, not predicting protein function.',mark:'ST'},
    {title:'A new mini-batch reverses the gradient',kind:'Numeric',labels:['Feature A','Feature B'],w:[.30,.20],rate:.1, rows:[datum([1,1],.10,'First pair: [1, 1]'),datum([1,1],1.00,'Second pair: [1, 1], different target')], feature:'The same input arrives with a different toy target. Compare the response to the reversed gradient.'}
  ];
  function example(c){
    const [r1,r2]=c.rows, start=c.w, p0={w:start,m:[0,0],v:[0,0]};
    const f1=learning(start,r1), s1=sgd(start,f1.g,c.rate), a1=update(p0,f1.g,c.rate,1);
    const fs2=learning(s1,r2), fa2=learning(a1.w,r2);
    const s2=sgd(s1,fs2.g,c.rate), a2=update(a1,fa2.g,c.rate,2);
    const frame=(phase,row,sBefore,sAfter,aBefore,aAfter,gS,gA)=>({phase,row,labels:c.labels,mark:c.mark,sBefore,sAfter,aBefore,aAfter,gS,gA});
    const take=(label,state,note,visual)=>({label,state,note,visual});
    return {title:c.title,kind:c.kind,steps:[
      take('Find the two weights in the network','Input: '+r1.input+'\nFeatures x = '+vec(r1.x)+'; target y = '+fmt(r1.y)+'; both start at '+vec(start)+'.',c.feature+' The wide network shows where the enlarged unit sits; only this affine unit is calculated.',frame('overview',r1,start,start,start,start,null,null)),
      take('Zoom in: forward pass and gradient','ŷ = w₁x₁ + w₂x₂ = '+fmt(f1.yhat)+'; loss = ½(ŷ − y)² = '+fmt(f1.loss)+'\n∂loss/∂w = (ŷ − y)x = '+vec(f1.g)+'.','Both routes still have the same weights and see the same mini-batch. The two highlighted links carry the two coefficients.',frame('gradient',r1,start,start,start,start,f1.g,f1.g)),
      take('Apply the first update','Learning rate = '+fmt(c.rate)+'\nSGD: w − ηg → '+vec(s1)+'\nAdam: corrected m̂ = '+vec(a1.mh)+', √v̂ = '+vec(a1.vh.map(Math.sqrt))+'; w − ηm̂/(√v̂ + ε) → '+vec(a1.w)+'.','Read each column as before → after. The colors identify two training runs, not a winner.',frame('update',r1,start,s1,start,a1.w,f1.g,f1.g)),
      take('Feed a second mini-batch','Input: '+r2.input+'\nFeatures = '+vec(r2.x)+'; target = '+fmt(r2.y)+'.\nSGD prediction '+fmt(fs2.yhat)+', gradient '+vec(fs2.g)+'.\nAdam prediction '+fmt(fa2.yhat)+', gradient '+vec(fa2.g)+'.','Both see the new inputs, but their current weights differ, so their predictions and gradients can differ too.',frame('gradient',r2,s1,s1,a1.w,a1.w,fs2.g,fa2.g)),
      take('Apply the second update','SGD: '+vec(s1)+' → '+vec(s2)+'\nAdam: '+vec(a1.w)+' → '+vec(a2.w)+'\nAdam corrected m̂ = '+vec(a2.mh)+'; √v̂ = '+vec(a2.vh.map(Math.sqrt))+'.','Adam retains an exponentially weighted history (β₁ = .9, β₂ = .999; ε = 10⁻⁸). The visual compares weights, not generalization after two steps.',frame('update',r2,s1,s2,a1.w,a2.w,fs2.g,fa2.g))
    ]};
  }
  const items=definitions.map(example);
  window.AtlasWorkedExamples=Object.freeze({...original,'adam-optimizer-2014':items,'gradient-descent':items,optimizer:items});
  const svgNS='http://www.w3.org/2000/svg';
  const make=(tag,cls,text)=>{
    const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;
  };
  function svg(tag, attrs={}, text){
    const e=document.createElementNS(svgNS,tag);
    Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));
    if(text!==undefined)e.textContent=text;return e;
  }
  const line=(x1,y1,x2,y2,cls)=>svg('line',{x1,y1,x2,y2,class:cls});
  const circ=(x,y,r,cls)=>svg('circle',{cx:x,cy:y,r,class:cls});
  const txt=(x,y,text,cls)=>svg('text',{x,y,class:cls},text);
  function overview(){
    const pic=svg('svg',{viewBox:'0 0 295 158','aria-hidden':'true'});
    const layers=[[24,[38,68,98,128]],[94,[26,55,84,113,142]],[168,[37,67,97,127]],[242,[53,97,129]]];
    for(let i=0;i<layers.length-1;i++){
      const [x,ys]=layers[i],[x2,ys2]=layers[i+1];
      for(const y of ys)for(const y2 of ys2)pic.append(line(x,y,x2,y2,'az-context-edge'));
    }
    pic.append(svg('rect',{x:78,y:42,width:110,height:57,rx:10,class:'az-lens'}),line(94,55,168,67,'az-backbone-edge'),line(94,84,168,67,'az-backbone-edge'));
    for(const [x,ys] of layers)for(const y of ys)pic.append(circ(x,y,6,((x===94&&(y===55||y===84))||(x===168&&y===67))?'az-focus-node':'az-context-node'));
    pic.append(txt(185,37,'Zoom','az-focus-text'));
    return pic;
  }
  function closeup(){
    const pic=svg('svg',{viewBox:'0 0 310 146','aria-hidden':'true'});
    pic.append(line(46,42,233,72,'az-weight-edge'),line(46,104,233,72,'az-weight-edge'),circ(43,42,16,'az-focus-node'),circ(43,104,16,'az-focus-node'),circ(238,72,24,'az-focus-node'),txt(35,47,'x₁','az-focus-text'),txt(35,109,'x₂','az-focus-text'),txt(230,77,'ŷ','az-focus-text'),txt(99,39,'w₁','az-focus-text'),txt(99,116,'w₂','az-focus-text'));
    pic.append(svg('text',{x:119,y:21,class:'az-value','data-weight':'0'}),svg('text',{x:119,y:136,class:'az-value','data-weight':'1'}));
    return pic;
  }
  function build(){
    const fig=make('figure','az-figure');
    fig.append(make('figcaption','az-caption','Network overview → two incoming weights on one neuron'));
    const top=make('div','az-views'), wide=make('div','az-panel'), small=make('div','az-panel az-close');
    wide.append(make('p','az-label','01 / Wider network'),overview());
    const detail=closeup();
    small.append(make('p','az-label','02 / Adam weights on the enlarged links'),detail);
    top.append(wide,small);fig.append(top);
    const tokens=make('p','az-input');
    const table=make('table','az-table'), caption=make('caption','az-table-caption','Weight changes on the two highlighted links'),thead=make('thead'),head=make('tr');
    for(const h of ['Weight','Plain SGD','Adam']){
      const th=make('th','',h);th.scope='col';head.append(th);
    }
    thead.append(head);const body=make('tbody'), cells=[];
    for(let i=0;i<2;i++){
      const r=make('tr'), label=make('th');label.scope='row';
      const plain=make('td','az-sgd'), adam=make('td','az-adam');r.append(label,plain,adam);body.append(r);cells.push({label,plain,adam});
    }
    table.append(caption,thead,body);fig.append(tokens,table);
    function render(v){
      if(!v){fig.hidden=true;return;}
      fig.hidden=false;fig.dataset.phase=v.phase;
      tokens.replaceChildren(make('strong','','Input: '));
      if(v.mark){
        const seq=make('code','az-sequence');
        seq.setAttribute('aria-label',v.row.input.split('').join(' '));
        for(const char of v.row.input)seq.append(make('span',v.mark.includes(char)?'az-token az-mark':'az-token',char));
        tokens.append(seq);
      } else tokens.append(document.createTextNode(v.row.input));
      tokens.append(make('span','az-features','Features '+vec(v.row.x)+' · target '+fmt(v.row.y)));
      for(const [i,c] of cells.entries()){
        c.label.textContent='w'+(i+1)+' · '+v.labels[i];
        detail.querySelector('[data-weight="'+i+'"]').textContent=fmt(v.aBefore[i])+(v.phase==='update'?' → '+fmt(v.aAfter[i]):'');
        for(const [cell,before,after,gradient] of [[c.plain,v.sBefore[i],v.sAfter[i],v.gS?.[i]],[c.adam,v.aBefore[i],v.aAfter[i],v.gA?.[i]]]){
          const updated=v.phase==='update';
          cell.replaceChildren(make('strong','',fmt(before)+(updated?' → '+fmt(after):'')));
          if(gradient!==undefined)cell.append(make('small','','g = '+fmt(gradient)));
          cell.classList.toggle('az-updated',updated&&Math.abs(after-before)>1e-9);
        }
      }
    }
    return {fig,render};
  }
  window.AtlasWeightZoom={build};
})();
