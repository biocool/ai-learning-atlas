/* Atlas timeline: original, illustrative motion graphics for milestones after 2011. */
(() => {
  'use strict';
  const scenes={};
  const txt=(x,y,value,c='am-text',a='middle')=>`<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${value}</text>`;
  const rect=(x,y,w,h,c='am-node')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="${c}"/>`;
  const line=(x,y,X,Y)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" class="am-line"/>`;
  const dot=(x,y,r,c='am-accent')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const box=(x,y,w,h,[title,sub])=>rect(x,y,w,h)+txt(x+w/2,y+h/2+(sub?-3:7),title)+(sub?txt(x+w/2,y+h/2+21,sub,'am-small'):'');
  const enter=s=>`<g class="am-enter">${s}</g>`;
  const heading=s=>txt(22,32,s,'am-small','start');
  const footer=s=>txt(360,228,s,'am-small');
  const arrow=(x,y)=>txt(x,y,'→');
  const strip=(labels,note='')=>{
    const w=labels.length===2?272:184;
    const gap=44;const start=(720-labels.length*w-(labels.length-1)*gap)/2;
    return labels.map((v,i)=>box(start+i*(w+gap),83,w,92,v)+(i<labels.length-1?arrow(start+(i+1)*w+(i+.5)*gap,136):'')).join('')+(note?footer(note):'');
  };
  const f=(head,caption,body)=>({caption,svg:heading(head)+enter(body)});
  const frame=(head,caption,labels,note)=>f(head,caption,strip(labels,note));
  const source=(label,href)=>({label,href});
  const photo=(file,alt,credit,href)=>({src:'assets/motion-modern/'+file,alt,credit,href});
  const add=(id,title,intro,sources,steps,media)=>{scenes[id]={title,intro,sources,steps,...(media?{media}:{})}};

  add('alexnet-imagenet-2012','AlexNet: from pixels to ranked labels',
    'A simplified view of a convolutional image classifier and the competition metric. The bar chart uses the published test results.',
    [source('Krizhevsky, Sutskever and Hinton (2012), especially Table 2','https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf#page=7')],[
    frame('01 / Learn features from pixels','Convolutional layers reuse learned filters across the image. Early layers respond to simple patterns; later layers can combine them into more useful shapes.',[['Input image','pixel grid'],['Learned filters','edges and textures'],['Deeper layers','combined patterns']]),
    frame('02 / Rank possible classes','The model scores candidate labels. For top-five evaluation, the prediction counts as correct if the true class is among the five highest-scored guesses.',[['Class scores','one score per class'],['Five highest','compare to true class']], 'The correct label need not be the first guess'),
    f('03 / Compare the 2012 competition results','The winning submission combined seven networks and had 15.3% top-five test error. The runner-up had 26.2%. These are lower-is-better error rates, not accuracies.',
      txt(26,100,'AlexNet team','am-small','start')+rect(205,76,229.5,31)+txt(448,99,'15.3%','am-small','start')+txt(26,173,'Runner-up','am-small','start')+rect(205,149,393,31)+txt(610,172,'26.2%','am-small','start')+footer('2012 competition holdout · lower is better'))
  ]);

  const net=mask=>{
    const xs=[145,355,570], ys=[76,132,188];let a='';
    for (let i=0;i<2;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
      const off=mask&&(i===0?k===1:j===1); if(!off)a+=line(xs[i],ys[j],xs[i+1],ys[k]);
    }
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)a+=dot(xs[i],ys[j],13,mask&&i===1&&j===1?'am-node':'am-accent');
    return a+footer(mask?'The middle unit is masked in this training pass':'Illustrative, not the original network architecture');
  };
  add('dropout-2012','Dropout: train with randomly missing units',
    'Dropout changes the training pass. It is not the same as pruning a neural network.',
    [source('Hinton et al., early dropout paper (2012)','https://arxiv.org/abs/1207.0580')],[
    f('01 / Use a full layer as a starting point','Normally all these units contribute to the forward pass.',net(false)),
    f('02 / Sample a mask during training','For this pass one hidden unit and its contribution are switched off. Other training passes use different masks.',net(true)),
    f('03 / Restore the full network for inference','At evaluation all units are available, with the expected activation scale accounted for. The model should rely less on any one specific unit.',net(false))
  ]);

  add('word2vec-2013','Word2vec: learn vectors from neighboring words','A small skip-gram example. Context is the training signal, not a manually assigned synonym list.',
    [source('Mikolov et al., Efficient Estimation of Word Representations (2013)','https://arxiv.org/abs/1301.3781')],[
    frame('01 / Select a word and its context','Given a window such as “small cats chase mice”, select “cats” as a center word and surrounding words as context.',[['Window','small · cats · chase'],['Center word','cats'],['Context targets','small, chase']]),
    frame('02 / Predict context words','Use the center word’s trainable vector to predict observed context words. Feedback changes the model’s parameters and the vector.',[['Center vector','one row for cats'],['Context prediction','compare to training targets']]),
    frame('03 / Compare the learned vectors','Words that occur in similar contexts often get nearby vectors. Nearness reflects usage patterns, not a guarantee of identical meaning.',[['cats ↔ dogs','often similar contexts'],['cats ↔ invoice','less similar contexts']])
  ]);

  add('gan-2014','GAN: a generator and a discriminator learn together','An illustrative picture-generation loop. The discriminator is a training signal, not a ground-truth judge of image quality.',
    [source('Goodfellow et al., Generative Adversarial Nets (2014)','https://papers.nips.cc/paper_files/paper/2014/hash/f033ed80deb0234979a61f95710dbe25-Paper.pdf')],[
    frame('01 / Generate a sample','The generator turns a random input into a synthetic sample.',[['Random input','sample z'],['Generator','learned mapping'],['Synthetic image','a first attempt']]),
    frame('02 / Compare real and generated samples','The discriminator learns to distinguish examples from the training set from generated samples. Its errors improve its own predictions.',[['Real + generated','mixed examples'],['Discriminator','score real vs synthetic']]),
    frame('03 / Update the generator','The generator is trained to make samples that score as more realistic. Repeating the two updates improves the game only if training stays stable.',[['Discriminator score','feedback'],['Generator update','change the next samples'],['Repeat','both models adapt']])
  ]);

  add('resnet-2015','ResNet: learn a correction to an identity path','The diagram shows a block whose input and output have matching dimensions.',
    [source('He et al., Deep Residual Learning for Image Recognition','https://arxiv.org/abs/1512.03385')],[
    frame('01 / Keep an identity path','Instead of requiring new layers to reproduce all useful input features, pass the input around the learned branch.',[['Input','features x'],['Identity path','carry x forward']]),
    f('02 / Learn a residual in parallel','The learned branch computes F(x), a correction to the same input. The shortcut and residual meet at an addition.',
      box(30,98,110,61,['x'])+line(140,110,282,69)+box(282,46,154,49,['x'])+line(436,69,550,119)+line(140,149,282,178)+box(282,154,154,49,['F(x)'])+line(436,178,550,137)+box(550,98,132,61,['Add'])),
    frame('03 / Pass the result on','The next block receives x + F(x). If the residual is close to zero, the block can approximately preserve its input.',[['Shortcut','x'],['Residual','F(x)'],['Output','x + F(x)']])
  ]);

  add('alphago-2016','AlphaGo: use learned estimates to focus search','A schematic of the approach. The historical photo is of Lee Sedol in 2016, not a photo of the match.',
    [source('Silver et al., Mastering the game of Go (2016)','https://doi.org/10.1038/nature16961')],[
    frame('01 / Pick promising moves','The policy network suggests promising moves from the current board position. It helps the search concentrate on useful branches.',[['Current board','many legal moves'],['Policy network','prioritise candidates']]),
    frame('02 / Estimate positions','Tree search explores replies. Learned position values help estimate which branches look favorable; search is not just a single network guess.',[['Promising moves','candidate branches'],['Tree search','look ahead'],['Value network','estimate positions']]),
    frame('03 / Choose from the search','The procedure uses accumulated search evidence to pick a move. This combines learned knowledge with looking ahead.',[['Search evidence','across alternatives'],['Selected move','played on the board']])
  ],[photo('lee-sedol-2016.webp','Go professional Lee Sedol photographed in 2016.','LG Electronics / Flickr via Commons, May 2016. CC BY 2.0; resized.','https://commons.wikimedia.org/wiki/File:Lee_Se-Dol.jpg')]);

  const att=(weights,subtitle)=>{
    const words=['The','animal','was','tired'];
    return words.map((w,i)=>{const x=105+i*168;return rect(x-61,133-weights[i]*60,122,47)+txt(x,163-weights[i]*60,w)+txt(x,194,Math.round(weights[i]*100)+'%','am-small')}).join('')+footer(subtitle);
  };
  add('transformer-paper-2017','Transformer: use attention to combine context',
    'A toy attention head. Percentages are illustrative, not measured model weights.',
    [source('Vaswani et al., Attention Is All You Need (2017)','https://arxiv.org/abs/1706.03762')],[
    frame('01 / Form a query, keys and values','Each token representation is projected into queries, keys, and values. A query is compared with accessible keys to decide how to mix their values.',[['Query','what is relevant here?'],['Keys','compare with the query'],['Values','the representations to mix']]),
    f('02 / Weight the accessible context','In this illustrative encoder head, a query for “tired” assigns most weight to “animal”. These are toy attention weights, not an explanation of a trained model.',att([.08,.66,.09,.17],'Example: query “tired” attends to the input sentence')),
    frame('03 / Combine values and repeat','The weighted sum becomes an attention output. Different heads learn different patterns; stacked blocks mix attention with feed-forward transformations.',[['Weighted mixture','one head’s output'],['Multiple heads','different learned views'],['Next block','refine representations']])
  ]);

  add('bert-2018','BERT: learn from context on both sides',
    'A masked-token example illustrates a pretraining objective, not how every fine-tuned BERT task runs.',
    [source('Devlin et al., BERT','https://arxiv.org/abs/1810.04805')],[
    frame('01 / Mask a token','During pretraining, some input tokens are hidden or altered. Here we mask the missing word in a short sentence.',[['The cat sat on','left context'],['[MASK]','predict the token'],['sofa near us','right context']]),
    frame('02 / Predict the missing word','The encoder can use words on both sides. The goal here is to recover the original masked token, not predict left to right.',[['Left + right context','through the encoder'],['Predict “the”','compare to original target']]),
    frame('03 / Adapt the representation','The resulting model gives contextual representations that can be fine-tuned for a downstream task, such as classifying a sentence.',[['Pretrained encoder','learned representations'],['Task examples','fine-tune for a new objective']])
  ]);
  add('rag-2020','RAG: retrieve evidence, then generate',
    'A toy question about an employee handbook. Retrieval helps, but it does not guarantee a correct answer.',
    [source('Lewis et al., Retrieval-Augmented Generation (2020)','https://arxiv.org/abs/2005.11401')],[
    frame('01 / Start with a question','A question about the latest vacation policy may require current information that was not in the model’s training data.',[['User question','What is the current policy?'],['Retriever','find matching passages']]),
    frame('02 / Retrieve relevant passages','The retriever finds potentially relevant passages in the indexed document collection. The generator receives those passages as context.',[['Handbook index','look up matching text'],['Selected passage','current policy section'],['Generator context','question + passage']]),
    frame('03 / Answer with verifiable evidence','Generate an answer from the supplied material and surface the source if available. If passages do not support the answer, acknowledge the gap.',[['Evidence','check its relevance'],['Answer','with a source or uncertainty']])
  ]);

  const pix=(amount,mode='training')=>{
    let q='';for(let i=0;i<8;i++)for(let j=0;j<9;j++){
      const on=mode==='generated' ? (i>0&&i<7&&(j===4-Math.floor(i/2)||j===4+Math.floor(i/2)||i===6&&j>=1&&j<=7)) : ((j===2&&i>1&&i<6)||(j===6&&i>1&&i<6)||(i===1&&j>2&&j<6)||(i===6&&j>2&&j<6));
      const fuzz=((i*31+j*17)%11)/11;
      const opacity=mode==='noise'? .13+fuzz*.82 : on?Math.max(.25,.98-amount*fuzz):Math.max(.03,amount*fuzz*.72);
      q+=`<rect x="${232+j*27}" y="${45+i*21}" width="23" height="17" rx="2" class="am-accent" opacity="${opacity.toFixed(2)}"/>`;
    } return q;
  };
  add('ddpm-2020','DDPM: learn the reverse of a noising process',
    'The pixel grid is a conceptual illustration. It is not a sample generated by a trained model.',
    [source('Ho, Jain and Abbeel, Denoising Diffusion Probabilistic Models (2020)','https://arxiv.org/abs/2006.11239')],[
    f('01 / Training: add noise at different levels','The forward process gradually adds noise to training images. This gives known targets for learning the reverse process.',pix(.25)+footer('A clean training example with a little noise')),
    f('02 / Teach a model to denoise','During training the model learns to predict noise at different steps. It does not learn a single jump from pure noise to the final image.',pix(1)+footer('More of the signal is obscured by noise')),
    f('03 / Generation starts from noise','The generation process starts with a random sample, not with the training image used above.',pix(1,'noise')+footer('A separate random starting point')),
    f('04 / Repeat the learned reverse steps','The model applies a sequence of learned denoising steps until a new sample forms. The triangle is an illustrative result, not the original square.',pix(.05,'generated')+footer('Repeated reverse steps reveal a new pattern'))
  ]);

  add('lora-2021','LoRA: update a small adapter instead of every weight',
    'A conceptual example for one linear layer. The base model’s original weights stay frozen during adapter training.',
    [source('Hu et al., LoRA (2021)','https://arxiv.org/abs/2106.09685')],[
    frame('01 / Keep the base weights frozen','A pretrained layer has a large weight matrix W. Full fine-tuning would normally update many of those parameters.',[['Pretrained weights','W'],['Freeze them','keep original values']]),
    frame('02 / Learn two smaller factors','Represent the update as the product of two thin matrices, B and A. Training adjusts those factors rather than replacing W.',[['Small factor A','trainable'],['Small factor B','trainable'],['Update','ΔW = B × A']]),
    frame('03 / Use the adapted layer','The layer applies the base weight plus the learned update. One base model can be paired with distinct adapters for different tasks.',[['Base weights','W'],['Adapter update','ΔW'],['Effective weights','W + ΔW']])
  ]);

  add('instructgpt-2022','InstructGPT: use human preferences to tune responses',
    'The original workflow used supervised demonstrations, preference rankings, then reinforcement learning.',
    [source('Ouyang et al., Training Language Models to Follow Instructions with Human Feedback (2022)','https://arxiv.org/abs/2203.02155')],[
    frame('01 / Learn from demonstrations','Human-written example responses teach a pretrained model how to respond to instructions.',[['Instructions','varied examples'],['Demonstrations','human-written answers'],['Initial tuning','supervised learning']]),
    frame('02 / Compare different answers','People rank several answers to the same prompt. A reward model learns to approximate these comparisons.',[['Candidate answers','same instruction'],['Human rankings','which is better?'],['Reward model','learn preference signal']]),
    frame('03 / Tune towards the preference signal','The policy is then tuned using scores from the learned reward model. A higher learned score does not guarantee every response is correct.',[['Reward score','learned feedback'],['Policy update','reinforcement learning'],['Evaluation','human and task checks']])
  ]);

  add('react-2022','ReAct: alternate planning, actions and observations',
    'A simplified public-library example. The diagram shows task decisions, not a model’s private reasoning.',
    [source('Yao et al., ReAct (2022)','https://arxiv.org/abs/2210.03629')],[
    frame('01 / Decide what information is missing','To answer when the library closes today, the system first identifies the need for an official schedule.',[['User question','When does it close today?'],['Next action','look up official hours']]),
    frame('02 / Observe what the tool returns','The lookup returns the current schedule. If it is incomplete, the observation guides the next lookup rather than being treated as a final answer.',[['Read-only lookup','official calendar'],['Observation','today closes at 6 p.m.']]),
    frame('03 / Answer or take another step','If there is enough trustworthy information, stop and answer. If not, choose another permitted action. Reading hours does not authorize making a booking.',[['Evidence ready?','yes, hours found'],['Answer','6 p.m. today'],['Stop','no further action']])
  ]);

  add('nist-ai-rmf-2023','NIST AI RMF: govern, map, measure, manage',
    'A toy meeting-summary tool illustrates the four functions. These are ongoing activities, not a once-only checklist.',
    [source('NIST AI 100-1, AI Risk Management Framework 1.0 (2023)','https://doi.org/10.6028/NIST.AI.100-1')],[
    frame('01 / Govern and map','Assign ownership, define allowed uses, and map who could be affected by inaccurate summaries or inappropriate sharing.',[['Govern','ownership and rules'],['Map','context and affected people']]),
    frame('02 / Measure','Test with representative examples. Measure missing decisions and wrong attributions rather than assuming a fluent summary is good.',[['Reference record','verified meeting notes'],['Compare summaries','errors and omissions']]),
    frame('03 / Manage and repeat','Prioritize risks and decide what needs correction, review, or monitoring. Revisit those decisions when the tool, data, or use changes.',[['Manage','prioritise and act'],['Monitor','check after launch'],['Revisit','if conditions change']])
  ],[photo('nist-ai-rmf-cover.webp','Cover page of NIST AI RMF 1.0, publication NIST AI 100-1.','NIST AI 100-1, January 2023. U.S. government publication, public domain; rendered cover excerpt.','https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf#page=1')]);

  add('function-calling-api-2023','Function calling: the model requests, the app executes',
    'A read-only calendar example. The model proposes a tool call; the surrounding application decides whether to run it.',
    [source('OpenAI, Function calling and other API updates (2023)','https://openai.com/index/function-calling-and-other-api-updates/')],[
    frame('01 / Give the model a tool description','The application describes a calendar search tool and the fields it accepts. Describing a tool does not give the model a direct connection to the calendar.',[['Application','defines tool inputs'],['Model','reads tool schema']]),
    frame('02 / Propose and validate a call','The model proposes a time range. The application validates the parameters and account permissions before executing the lookup.',[['Model proposal','date and time range'],['App validation','check allowed scope'],['Calendar lookup','read-only action']]),
    frame('03 / Return the result','The application passes the result back to the model to explain. A separate write action, such as sending an invite, is not part of this lookup.',[['Structured result','available times'],['Model response','summarise options']])
  ]);

  add('mcp-announced-2024','MCP: a standard connection between an app and a tool provider',
    'A local document example shows the roles. A shared protocol does not grant permissions or make tool output trustworthy.',
    [source('Anthropic, Introducing the Model Context Protocol (2024)','https://www.anthropic.com/news/model-context-protocol'),source('MCP architecture documentation','https://modelcontextprotocol.io/docs/learn/architecture')],[
    frame('01 / Connect through a host and client','The host is the AI application the person uses. An MCP client in the host connects to a server that provides specific capabilities.',[['AI host','user-facing application'],['MCP client','connection and requests'],['MCP server','exposed capabilities']]),
    frame('02 / Discover available capabilities','The server can advertise tools, resources, or prompts. The host decides what it is appropriate to make available for this session.',[['Server advertises','tools and resources'],['Host filters','scope and user permissions']]),
    frame('03 / Use an allowed operation','For example, read an approved project document and return the result. Writing or sharing the document would be a different operation with its own permissions.',[['Approved request','read a project document'],['Server result','return document text'],['Host response','use it as untrusted data']])
  ]);

  window.AtlasMotionScenes=Object.assign(window.AtlasMotionScenes||{},scenes);
})();
