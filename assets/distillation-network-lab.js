/* Teacher/student lesson with inspectable softmax updates on a toy student's output biases. */
(() => {
  'use strict';
  if(!window.AtlasWorkedExamples)return;
  const definitions=[
    {title:'A handwritten 7 that resembles a 1',kind:'Numeric',input:'Classroom drawing of the digit 7',labels:['7','1','3'],q:[.88,.11,.01],p:[.50,.40,.10],digit:true,why:'Both networks already rank 7 first, but the student assigns far more probability to 1.'},
    {title:'A conversational sentence with two plausible intents',kind:'Everyday text',input:'“Thanks. Can we talk tomorrow?”',labels:['Request','Thanks','Other'],q:[.71,.26,.03],p:[.41,.47,.12],why:'The teacher treats a request as more likely, but it preserves the hint of thanks.'},
    {title:'An invented DNA string, three token-count bins',kind:'Biology',input:'ACGT',labels:['2 G/C','1 G/C','Other'],mark:'GC',why:'The probabilities are from an explicit classroom count rule, not predictions of genomic function.'},
    {title:'An invented amino-acid string, three token-count bins',kind:'Biology',input:'AGSTK',labels:['2 S/T','1 S/T','Other'],mark:'ST',why:'The labels only describe letter counts in a classroom string; they do not predict properties of a protein.'},
    {title:'See how a mistaken teacher can pass on its mistake',kind:'Applied',input:'Classroom drawing of a 7, verified label: 7',labels:['7','1','3'],q:[.38,.59,.03],p:[.51,.40,.09],digit:true,why:'The teacher is wrong on this input. Matching it is not the same as matching the verified label.'}
  ];
  const fmt=x=>String(Number(x.toFixed(3))), percent=x=>(100*x).toFixed(1)+'%';
  const vec=xs=>'['+xs.map(fmt).join(', ')+']';
  const softmax=z=>{const max=Math.max(...z),e=z.map(v=>Math.exp(v-max)),s=e.reduce((a,b)=>a+b,0);return e.map(v=>v/s)};
  const eta=1;
  const cross=(q,p)=>-q.reduce((s,x,i)=>s+x*Math.log(p[i]),0);
  function update(z,q){const p=softmax(z);return z.map((x,i)=>x-eta*(p[i]-q[i]))}
  function exercise(c){
    let sequence;
    if(c.mark){const count=[...c.input].filter(ch=>c.mark.includes(ch)).length;const correct=count===2?0:count===1?1:2;const tw=c.labels.map((_,i)=>i===correct?5:1),sw=c.labels.map((_,i)=>i===correct?3:2);sequence={seq:c.input,groups:[c.mark],count,correct,tw,sw};c={...c,q:tw.map(w=>w/7),p:sw.map(w=>w/7)};}
    const z0=c.p.map(Math.log),z1=update(z0,c.q),z2=update(z1,c.q),p1=softmax(z1),p2=softmax(z2);
    const s=(phase,label,state,note,p,base,after)=>({label,state,note,visual:{type:'distillation',phase,p,q:c.q,labels:c.labels,input:c.input,digit:c.digit,base,after,sequence}});
    return {title:c.title,kind:c.kind,steps:[
      s(0,'One input goes to two different networks',c.input+'\nTeacher: already trained. Student: a smaller network.','This diagram is schematic. In the arithmetic below, only the student’s three output biases are updated.',c.p),
      s(1,'Read the frozen Teacher’s soft targets','Teacher: '+c.labels.map((x,i)=>x+' '+percent(c.q[i])).join(' · '),c.why+' The teacher is frozen throughout.',c.p),
      s(2,'Compare the Student before the update','Student: '+c.labels.map((x,i)=>x+' '+percent(c.p[i])).join(' · ')+'\nDistillation cross-entropy: '+fmt(cross(c.q,c.p))+'.','Training compares the whole distribution, not just the top label. This toy uses soft targets only and temperature 1.',c.p),
      s(3,'Update one small part of the Student','Student output biases: '+vec(z0)+' → '+vec(z1)+'\nStudent probabilities now: '+p1.map(percent).join(' · ')+'\nCross-entropy: '+fmt(cross(c.q,c.p))+' → '+fmt(cross(c.q,p1))+'.','One gradient step: subtract (p_student − p_teacher) from the three biases. No Teacher weight is copied or changed.',p1,z0,z1),
      s(4,'Update again, then try the Student alone','Student output biases: '+vec(z1)+' → '+vec(z2)+'\nStudent probabilities now: '+p2.map(percent).join(' · ')+'\nCross-entropy: '+fmt(cross(c.q,p1))+' → '+fmt(cross(c.q,p2))+'.','Only the Student runs at deployment; Teacher probabilities shown here are cached for comparison. Two toy steps do not establish real-world accuracy.',p2,z1,z2)
    ]};
  }
  window.AtlasWorkedExamples=Object.freeze({...window.AtlasWorkedExamples,'distillation-2015':definitions.map(exercise),'knowledge-distillation':definitions.map(exercise)});
  const NS='http://www.w3.org/2000/svg';
  const e=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const g=(tag,attrs={},text)=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n;};
  function diagram(type){
    const layers=type==='teacher'?[[33,[29,55,81,107]],[101,[19,43,67,91,115]],[171,[28,54,80,106]],[245,[37,67,97]]]:[[33,[37,67,97]],[117,[49,86]],[245,[37,67,97]]];
    const pic=g('svg',{viewBox:'0 0 275 126','aria-hidden':'true'});
    layers.forEach(([x,ys],i)=>{
      if(i<layers.length-1)for(const y of ys)for(const q of layers[i+1][1])pic.append(g('line',{x1:x,y1:y,x2:layers[i+1][0],y2:q,class:i===layers.length-2?'kd-output-edge':'kd-edge'}));
    });
    layers.forEach(([x,ys],i)=>ys.forEach(y=>pic.append(g('circle',{cx:x,cy:y,r:6,class:i===layers.length-1?'kd-output-node':'kd-node'}))));
    pic.append(g('rect',{x:225,y:21,width:39,height:92,rx:5,class:'kd-focus'}));
    return pic;
  }
  function build(){
    const fig=e('figure','kd-figure'),cap=e('figcaption','kd-caption','Same input, two networks');
    const input=e('p','kd-input'),panels=e('div','kd-panels'), teacher=e('section','kd-panel kd-teacher'),student=e('section','kd-panel kd-student');
    const teacherStatus=e('p','kd-state'),studentStatus=e('p','kd-state');
    teacher.append(e('strong','','Teacher · larger network'),diagram('teacher'),teacherStatus);
    student.append(e('strong','','Student · smaller network'),diagram('student'),studentStatus);
    panels.append(teacher,student);
    const table=e('table','kd-table'),caption=e('caption','','Probability for each possible answer'),thead=e('thead'),tr=e('tr'),tbody=e('tbody');
    for(const h of ['Answer','Teacher target','Student prediction']){const th=e('th','',h);th.scope='col';tr.append(th)}
    thead.append(tr);
    const cells=Array.from({length:3},()=>{
      const row=e('tr'),name=e('th');name.scope='row';
      const t=e('td','kd-q'),s=e('td','kd-p');row.append(name,t,s);tbody.append(row);return{name,t,s};
    });
    table.append(caption,thead,tbody);const biases=e('p','kd-biases');
    fig.append(cap,input,panels,table,biases);
    function render(m){
      if(!m){fig.hidden=true;return}fig.hidden=false;fig.dataset.phase=String(m.phase);
      input.replaceChildren(e('strong','','Input: '));
      if(m.digit)input.append(e('span','kd-digit','7'));
      input.append(document.createTextNode(m.input));
      teacherStatus.textContent=m.phase===4?'Not run at deployment; target shown from training':'Frozen · weights never change';
      studentStatus.textContent=m.phase<3?'Weights before training updates':m.phase===3?'Only these output biases change':'Student alone serves the prediction';
      table.hidden=m.phase===0; biases.hidden=!m.base;
      if(m.base)biases.textContent='Student output biases: '+vec(m.base)+' → '+vec(m.after)+'.';
      m.labels.forEach((x,i)=>{
        cells[i].name.textContent=x;cells[i].t.textContent=percent(m.q[i]);cells[i].s.textContent=m.phase===1?'Not run yet':percent(m.p[i]);
      });
    }
    return {fig,render};
  }
  window.AtlasDistillationZoom={build};
})();
