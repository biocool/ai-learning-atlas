/* Trace invented sequence letters into numbers before the worked calculation. */
(() => {
  'use strict';
  const make=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;return n;};
  const vec=a=>'['+a.join(', ')+']';
  const count=(seq,set)=>[...seq].filter(c=>set.includes(c)).length;
  const groupName=g=>g.split('').join('/');
  function rows(kind,m){
    if(kind==='resnet'&&m.sequence){
      const {seq,groups,scale}=m.sequence,h=[m.x[1],m.x[0]];
      return {tokens:[{seq,groups,legend:groups.map((g,i)=>g+': '+m.x[i]).join(' · ')+' → x = '+vec(m.x)}],
       finish:m.phase<2?'The input is a pair of counts. The shortcut passes those counts through unchanged.':
        'Layer 1 swaps x → '+vec(h)+'. Layer 2 uses ['+scale+' × '+h[0]+', 1 × '+h[1]+'] → F(x) = '+vec(m.f)+'.'+(m.phase>=3?' Add the original counts: '+vec(m.x)+' + '+vec(m.f)+' = '+vec(m.y)+'.':'')+' These are toy numbers, not a biological prediction.'};
    }
    if(kind==='adam'&&m.mark){
      const seq=m.row.input,n=count(seq,m.mark);
      return {tokens:[{seq,groups:[m.mark],legend:groupName(m.mark)+': '+n+' of '+seq.length+' → '+n+'/'+seq.length+' ≈ '+Number((n/seq.length).toFixed(4))+'; constant input = 1 → x = '+vec(m.row.x.map(x=>Number(x.toFixed(4))))}],
       finish:'The first number comes from the sequence. The second is a constant for the bias. The training target '+m.row.y+' is assigned for the lesson.'};
    }
    if(kind==='bn'&&m.sequenceMode){
      return {tokens:m.batch.map((seq,i)=>m.sequenceMode==='dna'?
        {seq,groups:['GC'],legend:'G/C: '+m.a.raw[i]+' → A = '+m.a.raw[i]+'; B = 2 × A = '+m.b.raw[i]}:
        {seq,groups:['AG','ST'],legend:'A/G: '+m.a.raw[i]+' → A; S/T: '+m.b.raw[i]+' → B'}),
       finish:'Each row is one example in the mini-batch. The counts become the Layer 1 activations; BatchNorm normalizes across those rows.'};
    }
    if(kind==='kd'&&m.sequence){
      const s=m.sequence;
      return {tokens:[{seq:s.seq,groups:s.groups,legend:groupName(s.groups[0])+': '+s.count+' → matching label: '+m.labels[s.correct]}],
       finish:'The toy Teacher gives the matching label weight 5 and others 1; divide '+vec(s.tw)+' by 7 for its probabilities. The Student starts with '+vec(s.sw)+' ÷ 7, then updates only its output biases.'};
    }
    return null;
  }
  function wrap(key,kind){
    const component=window[key];if(!component?.build)return;
    const old=component.build;
    component.build=function(){
      const ui=old();
      const panel=make('div');panel.className='sequence-input-trace';
      panel.style.cssText='margin:.65rem 0;padding:.55rem .65rem;border:1px solid currentColor;border-radius:.5rem;max-width:100%;font-size:.88rem;overflow-wrap:anywhere';
      ui.fig.insertBefore(panel,ui.fig.children[1]||null);
      return {...ui,render(m){
        ui.render(m);
        const model=m&&rows(kind,m);panel.hidden=!model;
        if(!model)return;
        const title=make('strong','Sequence → model input');
        panel.replaceChildren(title);
        for(const item of model.tokens){
          const row=make('div');row.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .7rem;margin-top:.35rem';
          const seq=make('code');seq.setAttribute('aria-label','Sequence '+item.seq.split('').join(' '));
          for(const c of item.seq){
            const i=item.groups.findIndex(g=>g.includes(c)),token=make('span',c);
            token.setAttribute('aria-hidden','true');
            token.style.cssText='display:inline-block;padding:.08rem .18rem;margin-inline-end:.04rem;'+(i===0?'border-bottom:2px solid currentColor;font-weight:800':i===1?'border:1px dashed currentColor;font-weight:800':'border-bottom:2px solid transparent');
            seq.append(token);
          }
          row.append(seq,make('span',item.legend));panel.append(row);
        }
        const line=make('p',model.finish);line.style.margin='.45rem 0 0';panel.append(line);
      }};
    };
  }
  wrap('AtlasResNetZoom','resnet');
  wrap('AtlasWeightZoom','adam');
  wrap('AtlasBatchZoom','bn');
  wrap('AtlasDistillationZoom','kd');
})();
