/* Atlas, 1994–2011. Original illustrative examples, with linked primary sources. */
(() => {
  'use strict';
  const scenes = {};
  const T=(x,y,s,c='am-text',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
  const R=(x,y,w,h,c='am-node')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="${c}"/>`;
  const L=(a,b,c,d,cls='am-line',other='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="${cls}" ${other}/>`;
  const C=(x,y,r,c='am-node')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const E=(...xs)=>`<g class="am-enter">${xs.join('')}</g>`;
  const H=s=>T(20,30,s,'am-small','start');
  const B=(x,y,w,h,title,sub)=>R(x,y,w,h)+T(x+w/2,y+h/2+(sub?-4:7),title)+(sub?T(x+w/2,y+h/2+20,sub,'am-small'):'');
  const A=(x,y)=>T(x,y,'→','am-text');
  const step=(caption,svg)=>({caption,svg});
  const source=(label,href)=>({label,href});
  const photo=(src,alt,credit,href)=>({src:'assets/motion-statistical/'+src,alt,credit,href});

  const svmPts=()=>[[120,97],[220,80],[290,132],[185,184],[263,214]].map(([x,y])=>C(x,y,8,'am-accent')).join('')+
    [[430,113],[552,85],[497,158],[610,179],[467,204]].map(([x,y])=>R(x-7,y-7,14,14)).join('');
  scenes['svm-1995']={
    title:'SVM: choose the boundary with the widest margin',
    intro:'Circles and squares are two classes. This simple separable example isolates the margin idea.',
    sources:[source('Cortes and Vapnik, Support-Vector Networks (1995)','https://doi.org/10.1007/BF00994018')],
    steps:[
      step('Many straight lines could separate these two classes. This boundary works, but it runs close to the nearest circle.',H('01 / A valid boundary')+svmPts()+E(L(315,50,315,222,'am-line','style="stroke-width:4"'))),
      step('Move the boundary into the middle of the gap. The wider margin gives points on either side more room before their predicted class changes.',H('02 / Maximise the margin')+svmPts()+E(L(290,50,290,222,'am-line','stroke-dasharray="5 6"'),L(430,50,430,222,'am-line','stroke-dasharray="5 6"'),L(360,50,360,222,'am-line','style="stroke-width:4"'),T(360,245,'←  margin  →','am-small'))),
      step('The nearest cases, circled here, are the support vectors. The 1995 soft-margin method also allows some violations when real data cannot be cleanly separated.',H('03 / The closest points support the boundary')+svmPts()+L(360,50,360,222)+E(C(290,132,16,'am-line'),C(430,113,16,'am-line'),T(360,245,'The two nearest points fix this toy margin','am-small')))
    ]};

  const chess=(a,b,c)=>B(251,47,218,56,'Current position','candidate moves')+L(315,103,196,145)+L(405,103,524,145)+B(86,145,220,58,a,b)+B(414,145,220,58,c,'opponent can reply');
  scenes['deep-blue-1997']={
    title:'Deep Blue: search ahead, then choose a move',
    intro:'A toy two-move tree illustrates game-tree search. These are illustrative scores, not positions from the match.',
    media:[photo('deep-blue-2007.webp','IBM Deep Blue computing cabinet at the Computer History Museum.','James the photographer, 2007, via Wikimedia Commons. CC BY 2.0; resized.','https://commons.wikimedia.org/wiki/File:Deep_Blue.jpg')],
    sources:[source('Computer History Museum: Deep Blue computer chess','https://www.computerhistory.org/chess/stl-431e1a0802660/')],
    steps:[
      step('Start from the current position and propose legal moves. The next level asks what the opponent could do in response.',H('01 / Branch into possible moves')+E(chess('Move A','opponent can reply','Move B'))),
      step('Evaluate positions reached by the search. In this toy example the opponent can force the lower value after each move: +1 after A and −2 after B.',H('02 / Score the best replies')+E(chess('Move A','reply scores: +4, +1','Move B'),T(524,228,'reply scores: +5, −2','am-small'),T(196,228,'worst case: +1','am-small'))),
      step('Choose A because its worst reply still leaves a better position. Deep Blue combined search, a chess-specific evaluation function, and specialised hardware.',H('03 / Choose the stronger guarantee')+chess('Move A','worst reply: +1','Move B')+E(T(196,232,'Selected','am-text'),T(524,232,'worst reply: −2','am-small')))
    ]};

  const weights=(xs)=>xs.map((v,i)=>{let x=119+i*160;return R(x-35,185-v*200,70,v*200)+T(x,211,'Case '+(i+1),'am-small')+T(x,172-v*200,v===.25?'¼':v===.5?'½':'⅙','am-text');}).join('');
  scenes['adaboost-1997']={
    title:'AdaBoost: put more weight on mistakes',
    intro:'Four training examples start equal. A weak classifier changes how much each example matters to the next one.',
    sources:[source('Freund and Schapire, AdaBoost paper (1997)','https://doi.org/10.1006/jcss.1997.1504')],
    steps:[
      step('Each example starts with one quarter of the total weight. The first classifier gets three right and misses case 4.',H('01 / Start with equal weights')+E(weights([.25,.25,.25,.25]),T(599,239,'misclassified','am-small'))),
      step('With weighted error ¼ in this toy example, the normalized weights become ⅙, ⅙, ⅙ and ½. The missed case now takes half the attention.',H('02 / Reweight the training examples')+E(weights([1/6,1/6,1/6,.5]))),
      step('Train another classifier using the new weights. For a new case the classifiers vote, with stronger rounds getting more voting weight.',H('03 / Combine the classifiers')+E(B(38,86,180,90,'Classifier 1','weighted vote'),A(242,130),B(267,86,186,90,'Classifier 2','weighted vote'),A(478,130),B(502,86,178,90,'Final vote','combined result')))
    ]};

  scenes['lstm-1997']={
    title:'LSTM: carry useful context forward',
    intro:'A sentence example shows how a memory state preserves context. The forget gate shown here belongs to the later, familiar LSTM design.',
    sources:[source('Hochreiter and Schmidhuber, Long Short-Term Memory (1997)','https://doi.org/10.1162/neco.1997.9.8.1735'),source('Gers, Schmidhuber and Cummins, Learning to Forget (2000)','https://doi.org/10.1162/089976600300015015')],
    steps:[
      step('The input gate helps the model write a useful cue into its memory. In this illustration the cue is where the speaker grew up.',H('01 / Write a useful cue')+E(B(60,86,242,92,'“I grew up in France”','input'),A(355,132),B(409,86,249,92,'Memory state','France'))),
      step('As more words arrive, gates can preserve useful context and reduce the influence of details that are no longer useful.',H('02 / Carry the memory through time')+E(B(40,92,184,82,'France','earlier state'),A(247,134),B(270,92,180,82,'More words','gates select'),A(474,134),B(498,92,180,82,'France','current state'))),
      step('When the speaker mentions a native language, the output uses the stored cue. It makes “French” more likely; it does not make it certain.',H('03 / Use the context')+E(B(45,86,273,95,'“My native language is …”','plus the memory cue'),A(366,134),B(418,86,252,95,'French','one plausible prediction')))
    ]};

  scenes['gradient-boosting-2001']={
    title:'Gradient Boosting: fix what the whole model still misses',
    intro:'A house-price example with squared error. For this loss, the correction target is the remaining residual.',
    sources:[source('Friedman, Greedy Function Approximation (2001)','https://doi.org/10.1214/aos/1013203451')],
    steps:[
      step('Start with a constant prediction of $700k. This house sold for $750k, so the target correction starts at +$50k.',H('01 / Start from a baseline')+E(B(72,87,242,84,'Predict $700k','actual $750k'),A(364,130),B(413,87,237,84,'Residual +$50k','actual minus current'))),
      step('The first tree learns a correction from many examples. Here its contribution after shrinkage is +$20k. The whole model now predicts $720k.',H('02 / Add the learned correction')+E(B(45,88,172,83,'$700k','baseline'),A(241,130),B(262,88,195,83,'+$20k','tree 1 contribution'),A(481,130),B(504,88,170,83,'$720k','current total'))),
      step('The second tree sees a residual of +$30k from $720k, not from tree 1 in isolation. If it contributes another +$10k, the new total is $730k.',H('03 / Recalculate from the total')+E(B(45,88,172,83,'+$30k','new residual'),A(241,130),B(262,88,195,83,'+$10k','tree 2 contribution'),A(481,130),B(504,88,170,83,'$730k','new total')))
    ]};

  scenes['random-forests-2001']={
    title:'Random Forest: train independent trees and combine their answers',
    intro:'A house-price example, using regression. The same structure can be used for classification with voting.',
    sources:[source('Breiman, Random Forests (2001)','https://doi.org/10.1023/A:1010933404324')],
    steps:[
      step('Take a separate bootstrap sample for each tree. A row may be drawn more than once inside a sample.',H('01 / Resample the training data')+E(B(43,83,196,92,'Tree A','rows 1, 1, 3, 4'),B(262,83,196,92,'Tree B','rows 2, 4, 4, 5'),B(481,83,196,92,'Tree C','rows 1, 3, 5, 5'))),
      step('Each tree checks a random subset of features at a split. The trees do not depend on one another’s errors, so they can be trained in parallel.',H('02 / Grow the trees independently')+E(B(43,83,196,92,'Tree A','checks size, yard'),B(262,83,196,92,'Tree B','checks age, yard'),B(481,83,196,92,'Tree C','checks age, size'))),
      step('The tree predictions are $720k, $750k, and $780k. Their average, the forest’s answer, is $750k.',H('03 / Average the predictions')+E(B(45,56,182,64,'$720k'),B(269,56,182,64,'$750k'),B(493,56,182,64,'$780k'),L(136,120,282,174),L(360,120,360,174),L(584,120,438,174),B(250,174,220,62,'$750k average')))
    ]};

  scenes['darpa-grand-challenge-2005']={
    title:'Stanley: from observations to a driving decision',
    intro:'An illustrative civilian self-driving loop from the 2005 desert course. The original photograph below shows Stanford’s vehicle.',
    media:[photo('stanley-2005.webp','Stanley, Stanford’s actual autonomous vehicle at the 2005 DARPA Grand Challenge.','Official DARPA photograph of Stanley, 2005. U.S. public domain; resized.','https://commons.wikimedia.org/wiki/File:Stanley2.JPG')],
    sources:[source('Thrun et al., Stanley: The Robot that Won the DARPA Grand Challenge','https://robots.stanford.edu/papers/thrun.stanley05.pdf')],
    steps:[
      step('Stanley observed the terrain and estimated where it was on the route. Knowing the destination alone did not say which part of the ground was drivable.',H('01 / Observe the route and nearby terrain')+E(B(65,86,260,98,'Position on route','where am I?'),B(397,86,260,98,'Nearby terrain','what is in front?'))),
      step('The system estimated which nearby parts of the terrain could be crossed. Uncertain or obstructed areas were treated differently from clear road.',H('02 / Estimate what is drivable')+E(R(64,69,592,125),L(120,151,600,151),T(360,119,'Likely drivable path','am-text'),T(360,177,'Edges and uncertain terrain','am-small'))),
      step('The vehicle chose a path and adjusted its motion. As the next observations arrived, it reconsidered the path rather than relying on the first guess.',H('03 / Act, observe again, repeat')+E(B(36,90,183,82,'Observe'),A(245,131),B(270,90,180,82,'Plan'),A(476,131),B(501,90,184,82,'Drive'),T(360,223,'↶  New observations feed the next decision','am-small')))
    ]};

  scenes['imagenet-dataset-2009']={
    title:'ImageNet: from candidate photos to verified labels',
    intro:'The data pipeline behind the 2009 release. The labels and numbers below are illustrative unless stated otherwise.',
    media:[photo('fei-fei-li-2017.webp','Fei-Fei Li speaking at AI for Good in 2017.','Fei-Fei Li at AI for Good, 2017. ITU Pictures, CC BY 2.0; resized.','https://commons.wikimedia.org/wiki/File:Fei-Fei_Li_at_AI_for_Good_2017.jpg')],
    sources:[source('Deng et al., original ImageNet paper (2009), §3.2 and Fig. 7','https://svl.stanford.edu/assets/publications/pdfs/ImageNet_CVPR2009.pdf#page=5')],
    steps:[
      step('Use WordNet to organise visual concepts. The group retrieves candidate images for each concept; search results are not accepted as labels.',H('01 / Find candidates for a concept')+E(B(46,85,176,90,'Animal'),A(246,131),B(270,85,176,90,'Cat'),A(471,131),B(494,85,180,90,'Burmese cat'))),
      step('Independent reviewers check candidates. In Figure 7, three yes votes corresponded to estimated confidence of 0.99 for “cat” versus 0.90 for “Burmese cat.”',H('02 / Use human votes to estimate confidence')+E(B(59,86,280,98,'Cat','3 yes votes → 0.99'),B(382,86,280,98,'Burmese cat','3 yes votes → 0.90'))),
      step('The paper reports about 3.2 million verified images in 5,247 WordNet categories in 2009. That is the paper’s release, not the later 1,000-class competition subset.',H('03 / Keep the verified collection')+E(B(127,75,466,116,'3.2 million verified images','5,247 WordNet categories in the 2009 paper')))
    ]};

  scenes['active-learning-survey-2009']={
    title:'Active Learning: choose which examples to label',
    intro:'One simple strategy is uncertainty sampling. It is a query strategy, not a guarantee that every uncertain example is useful.',
    sources:[source('Settles, Active Learning Literature Survey (2009)','https://research.cs.wisc.edu/techreports/2009/TR1648.pdf'),source('Lewis and Gale, early uncertainty sampling example (1994)','https://arxiv.org/abs/cmp-lg/9407020')],
    steps:[
      step('An initial model scores unlabeled examples. Here it is confident about one photo but close to 50/50 about a second one.',H('01 / Compare unlabeled candidates')+E(B(54,85,285,97,'Photo A','95% cat / 5% fox'),B(381,85,285,97,'Photo B','52% cat / 48% fox'))),
      step('For this strategy pick Photo B, the more uncertain case, and ask a human for its actual label. Other strategies may also consider diversity or representativeness.',H('02 / Ask for the most informative label')+E(B(80,85,230,97,'Photo B','query this example'),A(359,135),B(414,85,230,97,'Human review','returns “fox”'))),
      step('Add the new label, retrain, and choose again. To tell whether this saves effort, compare with random sampling at the same labeling budget on a separate test set.',H('03 / Retrain and repeat')+E(B(41,90,177,86,'Add label'),A(242,137),B(270,90,178,86,'Retrain'),A(479,137),B(504,90,177,86,'Next query')))
    ]};

  scenes['scikit-learn-2011']={
    title:'Scikit-learn: compare models through the same interface',
    intro:'The contribution is a shared toolkit and consistent workflow, not a new learning algorithm.',
    sources:[source('Pedregosa et al., original scikit-learn paper (2011)','https://jmlr.org/papers/v12/pedregosa11a.html'),source('Official project history','https://scikit-learn.org/stable/about.html#history')],
    steps:[
      step('Create one training split and hold out the test split before fitting. Use the same split for both models so the comparison is fair.',H('01 / Keep the comparison fair')+E(B(69,88,280,86,'Training data','used in fit'),B(373,88,280,86,'Held-out test data','used for evaluation'))),
      step('Fit both candidate models using the same method name and training data. Their learning algorithms are different; the calling pattern stays the same.',H('02 / Train both models')+E(B(69,88,280,86,'Random Forest','fit(X_train, y_train)'),B(373,88,280,86,'Gradient Boosting','fit(X_train, y_train)'))),
      step('Use predict on the same held-out data and score both results with the same metric. For reliable model selection, keep a final untouched test set.',H('03 / Predict and compare')+E(B(42,89,271,85,'predict(X_test)','each model'),A(360,131),B(411,89,272,85,'Same metric','compare like with like')))
    ]};
  window.AtlasMotionScenes = Object.assign(window.AtlasMotionScenes || {}, scenes);
})();
