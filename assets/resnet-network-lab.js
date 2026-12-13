/* A visual teaching aid for identity skip connections in ResNet. */
(() => {
  'use strict';
  if (!window.AtlasWorkedExamples) return;
  const cases = [
    ['Computer vision','Image patch: two edge-strength features',[4,2],[1,-1],'A local correction strengthens one edge feature and softens the other. These are features, not pixels or class probabilities.'],
    ['Numeric','Toy block: pass two numbers through unchanged',[3,-2],[0,0],'When the learned correction is zero, the skip path preserves both features at the addition.'],
    ['Everyday text','“Can we move the meeting?”',[1,3],[2,-1],'These are fictional text features. This example illustrates the shortcut idea, not the original ResNet image experiment.'],
    ['Biology · DNA','Invented DNA classroom string: ACGTAC',null,null,'The inputs count A and G in an invented string. The two layers use fixed classroom weights, not biology.',{seq:'ACGTAC',groups:['A','G'],scale:-1}],
    ['Biology · Protein','Invented short amino-acid string: ASGSTA',null,null,'The inputs count S and T in an invented string. The toy output does not predict structure or function.',{seq:'ASGSTA',groups:['S','T'],scale:0}]
  ];
  const vec = x => '['+x.join(', ')+']';
  const examples = cases.map(([kind,input,x,f,why,sequence])=>{
    if(sequence){x=sequence.groups.map(g=>[...sequence.seq].filter(c=>g.includes(c)).length);const h=[x[1],x[0]];f=[sequence.scale*h[0],h[1]];}
    const y=x.map((v,i)=>v+f[i]);
    const step=(phase,label,state,note)=>({label,state,note,visual:{type:'resnetZoom',phase,x,f,y,input,sequence}});
    return {title:input,kind,steps:[
      step(0,'Find one block inside the network','Input → stem → several blocks → prediction.','This is a schematic of a much deeper network. The dashed box identifies the block we will zoom into.'),
      step(1,'Zoom in: the input splits','Both paths receive x = '+vec(x)+'.','The shortcut is an identity path: it passes the values through unchanged.'),
      step(2,'Watch the layers compute a correction','Learned branch: F(x) = '+vec(f)+'. Shortcut: x = '+vec(x)+'.',sequence?'Layer 1 swaps the two inputs. Layer 2 multiplies the first swapped value by '+sequence.scale+' and keeps the second. These fixed weights are for teaching.':'In this toy block the correction is given, so we can focus on the addition. In a real block, trained layers compute it.'),
      step(3,'Add the paths, element by element','x + F(x) = '+vec(x)+' + '+vec(f)+' = '+vec(y)+'.',why),
      step(4,'Turn the shortcut off to compare','With the shortcut: '+vec(y)+'. Without it: '+vec(f)+'.','The two branches use the same given F(x) here. A separately trained plain network could learn a different transformation. We are looking at the sum before any following activation.')
    ]};
  });
  window.AtlasWorkedExamples=Object.freeze({...window.AtlasWorkedExamples,'resnet-2015':examples});
  const svgNS='http://www.w3.org/2000/svg';
  const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
  const svg=(tag,props,txt)=>{const n=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(props))n.setAttribute(k,v);if(txt!=null)n.textContent=txt;return n;};
  const stroke={fill:'none',stroke:'currentColor','stroke-width':2};
  function diagram(m){
    const overview=m.phase===0;
    const pic=svg('svg',{viewBox:overview?'0 0 420 104':'0 0 420 152','aria-hidden':'true',style:'display:block;width:100%;height:auto;max-height:11rem'});
    const path=(d,css=stroke)=>pic.append(svg('path',{d,...css}));
    const label=(x,y,value,size=14)=>pic.append(svg('text',{x,y,fill:'currentColor','text-anchor':'middle','font-size':size},value));
    const box=(x,y,w,h,dash=false)=>pic.append(svg('rect',{x,y,width:w,height:h,rx:6,...stroke,...(dash?{'stroke-dasharray':'5 4'}:{})}));
    const arrow=(x,y)=>path('M '+(x-5)+' '+(y-4)+' L '+x+' '+y+' L '+(x-5)+' '+(y+4));
    if(overview){
      path('M 18 51 H 400');arrow(401,51);
      for(let i=0;i<5;i++){const x=27+i*73;box(x,29,57,44);label(x+28,55,['Stem','Block 1','Block 2','Block 3','Head'][i],11);}
      box(163,21,77,60,true);label(201,97,'Zoom into Block 2',12);
    }else{
      path('M 21 76 H 83 V 31 H 301 V 76', {...stroke,'stroke-width':3,'stroke-dasharray':'7 4'});
      path('M 83 76 V 117 H 301 V 76 H 398');arrow(399,76);
      box(110,102,56,29);box(179,102,56,29);label(138,94,'Layer 1',12);label(207,94,'Layer 2',12);
      pic.append(svg('circle',{cx:301,cy:76,r:12,fill:'var(--surface,#fff)',stroke:'currentColor','stroke-width':2}));label(301,81,'+',16);
      label(183,21,'Skip: x = '+vec(m.x),14);label(45,63,'Input x',13);
      label(196,149,m.phase<2?'Learned branch: F(x)':'Correction: '+vec(m.f),14);
      label(359,63,m.phase<3?'Output':'y = '+vec(m.y),14);
    }
    return pic;
  }
  function build(){
    const fig=node('figure','resnet-figure'),cap=node('figcaption','kd-caption','ResNet: from the full network to one skip connection');
    const viz=node('div','resnet-viz'),compare=node('p','kd-state resnet-comparison');
    fig.style.cssText='margin:.65rem 0;border:1px solid var(--border);border-radius:.6rem;padding:.65rem;min-width:0;color:var(--text);background:var(--surface-2)';
    fig.append(cap,viz,compare);
    return {fig,render(m){fig.hidden=!m;if(!m)return;fig.dataset.phase=m.phase;viz.replaceChildren(diagram(m));compare.hidden=m.phase<4;if(m.phase===4)compare.textContent='With shortcut: '+vec(m.y)+' · Without shortcut: '+vec(m.f);}};
  }
  window.AtlasResNetZoom={build};
})();
