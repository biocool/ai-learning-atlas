/* Diagram contents are original teaching illustrations, not historical facsimiles. */
(() => {
  const t=(x,y,v,c='am-text',anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="${c}">${v}</text>`;
  const rect=(x,y,w,h,c='am-node')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" class="${c}"/>`;
  const edge=(x1,y1,x2,y2,c='am-line')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
  const disk=(x,y,r,c='am-node')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const group=(...v)=>'<g class="am-enter">'+v.join('')+'</g>';
  const highlight = (markup) => markup.replace('/>', ' style="fill:var(--am-soft);stroke:var(--am-accent);stroke-width:3"/>');
  const box=(x,y,w,h,label,detail,selected=false)=>(selected?highlight(rect(x,y,w,h)):rect(x,y,w,h))+t(x+w/2,y+h/2+(detail?-3:5),label)+(detail?t(x+w/2,y+h/2+19,detail,'am-small'):'');
  const top=(s)=>t(28,29,s,'am-small am-muted','start');
  const note=(s)=>t(360,239,s,'am-small');
  const scenes={};

  scenes['perceptron-1958']={
    title:'How a perceptron corrects a wrong answer',
    intro:'A small modern two-input example makes the perceptron’s weighted decision and error-driven update visible.',
    media:[
      {src:'assets/motion-early/rosenblatt.jpg',alt:'Archival photograph of Frank Rosenblatt as a young student.',credit:'Frank Rosenblatt, 1950. Photographer unknown; Heinz Nixdorf MuseumsForum via Wikimedia Commons, CC BY-SA 4.0.',href:'https://commons.wikimedia.org/wiki/File:Frank_Rosenblatt.jpg'},
      {src:'assets/motion-early/perceptron-source.webp',alt:'Two diagrams from Frank Rosenblatt’s 1958 Office of Naval Research article comparing a biological brain and a perceptron.',credit:'Frank Rosenblatt, The Design of an Intelligent Automaton (Office of Naval Research, 1958), figures 1–2. U.S. public domain; resized.',href:'https://commons.wikimedia.org/wiki/File:Organization_of_a_biological_brain_and_a_perceptron.png'}
    ],
    steps:[0,1,2].map(i=>{
      const headers=['01 / score the input','02 / compare with the target','03 / update the weight'];
      const caption=[
        'The perceptron multiplies each input by a weight and adds the results. Here the input is (1, 0), so the score is −1.',
        'A score below zero predicts class 0, but the training label is 1. This mismatch triggers an update.',
        'With learning rate 2, the active input’s weight moves from −1 to +1. The inactive input’s weight stays fixed. Recheck: the prediction changes to 1.'
      ][i];
      const updated=i===2;
      const svg=top(headers[i])+edge(164,84,310,124)+edge(164,170,310,136)+edge(435,130,546,130)+box(34,58,130,53,'Input 1','x₁ = 1')+box(34,144,130,53,'Input 2','x₂ = 0')+
        group(t(233,88,updated?'w₁ = +1':'w₁ = −1'),t(232,175,'w₂ = +1'),box(310,97,125,66,updated?'Score +1':'Score −1','weighted sum',updated))+
        (i>0?group(box(546,95,130,72,updated?'Predict 1':'Predict 0','target = 1',updated)):'')+
        note(updated?'w₁ ← w₁ + 2 × (1 − 0) × 1':'Predict 1 if the score is at least zero.');
      return {caption,svg};
    })
  };

  scenes['shakey-robot-1966']={
    title:'From a map to a robot action',
    intro:'This simplified room illustrates a perceive, plan and act loop. The camera and actuators are from the historical machine; the room diagram is an illustration.',
    media:[{src:'assets/motion-early/shakey.jpg',alt:'Archival SRI photograph of Shakey with labels for its camera, range finder, bumper and other components.',credit:'Shakey with callouts, SRI International (1972), via Wikimedia Commons. CC BY-SA 3.0; unmodified.',href:'https://commons.wikimedia.org/wiki/File:SRI_Shakey_with_callouts.jpg'}],
    steps:[0,1,2].map(i=>{
      const captions=['Shakey’s sensors tell it where it is and which routes are open. In this teaching map the short path is blocked.','A planner chooses a route made of legal actions: move down, cross the room, and approach the goal from below.','The robot executes the first action and checks the world again. If the map has changed, it may replan before proceeding.'];
      const room=rect(47,55,626,133)+edge(340,55,340,122)+rect(308,106,64,30)+t(340,126,'BLOCK','am-small');
      const path='<path d="M 130 95 V 153 H 573 V 95" class="am-line" fill="none" stroke-dasharray="8 5"/>';
      const sx=130, sy=i===2?153:95;
      const svg=top(['01 / perceive','02 / plan','03 / act and check'][i])+room+(i>0?group(path):'')+group(disk(sx,sy,15,'am-accent'))+t(132,77,'SHAKEY','am-small')+disk(573,95,15)+t(573,76,'GOAL','am-small')+note(['Observe room → update the map','Blocked route → choose a legal alternative','Execute one action → sense again'][i]);
      return {caption:captions[i],svg};
    })
  };

  scenes['id3-decision-trees-1986']={
    title:'How ID3 chooses a split',
    intro:'ID3 tests which attribute reduces label uncertainty most, then repeats the process on any unresolved branch. The eight examples below are synthetic.',
    steps:[0,1,2,3].map(i=>{
      const captions=[
        'Start with eight labeled training cases: four YES and four NO. An even split gives one bit of uncertainty.',
        'Test a forecast split and a gear split. Forecast produces two groups that are mostly one label; gear leaves both groups evenly mixed.',
        'Forecast wins: its weighted child entropy is about 0.811 bits, a gain of 0.189 bits. Gear’s gain is zero. ID3 selects Forecast at this node.',
        'A new example follows the branch for its forecast. Both toy leaves here still show mixed training labels, so ID3 would try remaining attributes on each branch; if no attributes remain, it uses the local majority.'
      ];
      const dotRows=(a,b,x,y)=>Array.from({length:a+b},(_,j)=>{const yes=j<a,cx=x+j*35;return (yes?highlight(disk(cx,y,13)):disk(cx,y,13))+t(cx,y+5,yes?'Y':'N','am-small');}).join('');
      let svg=top(['01 / inspect labels','02 / compare attributes','03 / select the highest information gain','04 / recurse or classify'][i]);
      if(i===0) svg+=group(box(186,55,348,51,'Training cases','target: hold the event outside?'),dotRows(4,4,237,153),note('4 YES + 4 NO → entropy = 1 bit'));
      if(i===1) svg+=box(35,55,310,43,'Split by forecast','')+box(375,55,310,43,'Split by gear','')+group(t(77,130,'Clear','am-small'),dotRows(3,1,151,126),t(77,177,'Rain','am-small'),dotRows(1,3,151,173),t(419,130,'Has gear','am-small'),dotRows(2,2,490,126),t(419,177,'No gear','am-small'),dotRows(2,2,490,173))+note('Good splits make the labels in each branch less mixed.');
      if(i>=2) svg+=edge(310,110,188,151)+edge(410,110,532,151)+group(box(254,52,212,59,'Forecast?','gain = 0.189 bits',true),box(71,153,230,47,'Clear','3 Yes / 1 No',i===3),box(419,153,230,47,'Rain','1 Yes / 3 No'))+note(i===2?'Gear has 0 information gain.':'New case: clear → take the left branch.');
      return {caption:captions[i],svg};
    })
  };

  scenes['backpropagation-paper-1986']={
    title:'Follow the prediction error backward',
    intro:'A small neural net shows how one loss generates a separate gradient for each weight. The optimizer then applies those gradients.',
    media:[{src:'assets/backpropagation-paper-1986.png',alt:'A scan of the first page of the Nature paper Learning representations by back-propagating errors.',credit:'David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, Nature (1986). Paper scan already in the Atlas; source and rights via publisher.',href:'https://doi.org/10.1038/323533a0'}],
    steps:[0,1,2,3].map(i=>{
      const captions=['Signals travel from the input to hidden units, then to the output. The training example has a target value.','Compare the prediction with the target. The loss measures the size of the error.','Work backward from the loss. The chain rule combines local derivatives so each weight gets a gradient.','The optimizer uses those gradients to adjust the weights. Backpropagation computes gradients; it is not itself the update rule.'];
      const points=[[82,96],[82,160],[275,74],[275,130],[275,184],[451,130]];
      const wires=points.slice(0,2).flatMap(([x,y])=>points.slice(2,5).map(([u,v])=>edge(x+18,y,u-17,v))).join('')+points.slice(2,5).map(([x,y])=>edge(x+18,y,433,130)).join('');
      const nodes=points.map(([x,y],j)=>disk(x,y,18,j===5&&i===1?'am-accent':'am-node')).join('');
      let svg=top(['01 / forward pass','02 / measure loss','03 / backward pass','04 / optimizer step'][i])+wires+nodes+t(82,210,'INPUT','am-small')+t(275,210,'HIDDEN LAYER','am-small')+t(451,210,'PREDICTION','am-small');
      if(i===0)svg+=group(t(175,120,'→','am-text'),t(358,117,'→','am-text'));
      if(i>=1)svg+=edge(469,130,526,130)+group(box(526,92,147,73,'Loss','prediction vs target',i===1));
      if(i===2)svg+=group(t(496,115,'←'),t(361,112,'←'),t(173,112,'←'))+note('Chain rule → a gradient for each weight');
      if(i===3)svg+=group(t(174,115,'Δw'),t(356,115,'Δw'))+note('New weight = old weight − learning rate × gradient');
      return {caption:captions[i],svg};
    })
  };

  scenes['watkins-q-learning-1989']={
    title:'Watch a Q-value learn from one transition',
    intro:'Q-learning improves an estimate of the future reward for a particular state and action. This toy example shows a single tabular update.',
    steps:[0,1,2,3].map(i=>{
      const captions=['At state A the agent chooses Move Right. Its current estimate Q(A, Right) is 2.','The action earns an immediate reward of 1 and takes the agent to B. At B the highest current Q-value among available actions is 4.','With discount γ = 0.5, the learning target is reward plus the discounted best next-state value: 1 + 0.5 × 4 = 3.','With learning rate α = 0.5, the old value moves halfway toward the target: 2 + 0.5 × (3 − 2) = 2.5. Repeat after subsequent transitions.'];
      let svg=top(['01 / choose an action','02 / observe the transition','03 / build the target','04 / update the estimate'][i])+box(42,68,182,81,'State A',i===3?'Q(A, Right) = 2.5':'Q(A, Right) = 2',i===3)+edge(224,109,481,109)+group(t(354,96,'Move Right →'))+(i>0?group(box(481,68,188,81,'State B','max Q(B, ·) = 4',i===1),t(354,135,'reward = 1','am-small')):'');
      if(i===2)svg+=group(box(180,175,360,58,'Target = 3','1 + 0.5 × 4',true));
      if(i===3)svg+=group(box(180,175,360,58,'Updated value = 2.5','2 + 0.5 × (3 − 2)',true));
      return {caption:captions[i],svg};
    })
  };
  window.AtlasMotionScenes=Object.assign(window.AtlasMotionScenes||{},scenes);
})();
