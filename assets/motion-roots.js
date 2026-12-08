/* Mathematical roots. Original schematic artwork; archival credits accompany each scene. */
(() => {
  const txt=(x,y,s,c='am-text',extra='')=>`<text x="${x}" y="${y}" class="${c}" ${extra}>${s}</text>`;
  const box=(x,y,w,h,c='am-node')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="${c}"/>`;
  const line=(x1,y1,x2,y2,c='am-line',extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" ${extra}/>`;
  const pt=(x,y,c='am-accent',r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const entering=s=>`<g class="am-enter">${s}</g>`;
  const media=(file,alt,credit,href)=>({src:`assets/motion-roots/${file}`,alt,credit,href});

  function bayesFrame(stage) {
    const focus=stage>0;
    const grid=Array.from({length:100},(_,i)=>{
      const x=58+(i%10)*23, y=35+Math.floor(i/10)*21;
      const yes=i<20?i<15:i<28;
      const dot=pt(x,y,i<20?'am-accent':'am-node',6);
      return focus&&yes?entering(dot+line(x-3,y,x+3,y,'am-line')):
        focus?`<g opacity=".27">${dot}</g>`:dot;
    }).join('');
    const title=['Prior: 100 pieces','Likelihood: tests that signal','Posterior: flagged pieces'][stage];
    const details=[['20 have a defect','80 do not have a defect','Before the signal: 20%'],['15 of 20 defective pieces signal','8 of 80 other pieces also signal','Marks show the 23 signals'],['15 true signals + 8 false signals','15 ÷ 23 ≈ 65%','After the signal: about 65%']][stage];
    return grid+box(309,37,373,180)+entering(txt(330,75,title)+details.map((v,i)=>txt(330,110+i*32,v,i===2?'am-text':'am-small')).join(''));
  }

  const ox=62, oy=214, sx=105, sy=24;
  const xy=(x,y)=>[ox+x*sx,oy-y*sy];
  const data=[[0,1],[1,3],[2,2],[3,6]];
  function leastFrame(stage) {
    const m=stage===2?1.4:1, b=stage===2?.9:1;
    const plot=line(...xy(0,0),...xy(3.45,0))+line(...xy(0,0),...xy(0,7.25))+
      txt(350,242,'observation','am-small')+txt(38,27,'y','am-small');
    const fit=line(...xy(0,b),...xy(3.2,b+3.2*m),'am-line','style="stroke:var(--am-accent)"');
    const residuals=data.map(([x,y])=>line(...xy(x,y),...xy(x,b+m*x),'am-line','stroke-dasharray="4 4"')).join('');
    const dots=data.map(([x,y])=>pt(...xy(x,y))).join('');
    const labels=[['Four observations','A candidate line: y = 1 + x','Vertical gaps are prediction errors.'],['Square each residual','0² + 1² + (−1)² + 2²','Total squared error = 6.0'],['A better fit','y = 0.9 + 1.4x','Minimum squared error = 4.2']][stage];
    return plot+fit+(stage?entering(residuals):'')+dots+box(455,48,229,158)+entering(labels.map((v,i)=>txt(469,89+i*34,v,i===0?'am-text':'am-small')).join(''));
  }

  function jevonsFrame(stage) {
    const values=[100,60,120];
    const names=['Before','Same demand','Demand doubles'];
    return txt(64,32,'Total fuel = fuel per unit × units used')+
      [0,1,2].map((i)=>{
        const y=62+i*58;
        const label=txt(64,y+17,names[i],'am-small');
        if(i>stage)return `<g opacity=".33">${label+line(230,y+12,451,y+12,'am-line','stroke-dasharray="4 6"')}</g>`;
        const bar=box(230,y,values[i]*2.5,24,i===stage?'am-accent':'am-node');
        const value=txt(245+values[i]*2.5,y+17,['10 × 10 = 100','6 × 10 = 60','6 × 20 = 120'][i],'am-small');
        return label+(i===stage?entering(bar+value):bar+value);
      }).join('')+txt(230,244,['Baseline demand','Lower fuel if demand stays fixed','More total fuel in this example'][stage],'am-text');
  }

  const samples=[[-135,14],[-104,-16],[-68,21],[-37,-10],[-12,-9],[12,-9],[37,-10],[68,21],[104,-16],[135,14]];
  const pcPoint=(u,v)=>[292+.8*u+.6*v,125-.6*u+.8*v];
  function pcaFrame(stage) {
    const axes=line(47,125,490,125,'am-line','stroke-dasharray="4 5"')+
      line(292,18,292,232,'am-line','stroke-dasharray="4 5"')+txt(478,147,'x','am-small')+txt(304,30,'y','am-small');
    const points=samples.map(([u,v])=>pt(...pcPoint(u,v),stage<2?'am-accent':'am-node')).join('');
    const pc=line(...pcPoint(-169,0),...pcPoint(175,0),'am-line')+txt(416,34,'PC1','am-text');
    const projection=samples.map(([u,v])=>line(...pcPoint(u,v),...pcPoint(u,0),'am-line','stroke-dasharray="3 3"')+pt(...pcPoint(u,0),'am-accent',4)).join('');
    const words=[['Center the cloud','Subtract the mean.','Keep both dimensions.'],['Find the axis','Maximize spread','along that axis.'],['Project the points','Keep the PC1 score.','Drop the offset.']][stage];
    return axes+(stage>0?entering(pc):'')+points+(stage===2?entering(projection):'')+
      box(507,61,181,131)+entering(words.map((v,i)=>txt(520,95+i*29,v,i===0?'am-text':'am-small')).join(''));
  }

  window.AtlasMotionScenes = Object.assign(window.AtlasMotionScenes || {}, {
    'bayes-essay-1763':{
      title:'Bayesian updating: from prior to posterior',
      intro:'A modern illustrative example of inverse probability. Can a quality-control signal tell us whether a piece is defective?',
      steps:[
        {caption:'Start with a base rate: 20 of 100 pieces are defective before any test result is known.',svg:bayesFrame(0)},
        {caption:'The test flags 15 of the 20 defective pieces and 8 of the 80 sound pieces. A signal is not proof of a defect.',svg:bayesFrame(1)},
        {caption:'Among the 23 flagged pieces, 15 really are defective. The signal updates the probability from 20% to about 65%.',svg:bayesFrame(2)}
      ],
      media:[media('bayes-paper.jpg','Opening page of Thomas Bayes’s 1763 essay, introduced by Richard Price','Thomas Bayes and Richard Price · Philosophical Transactions, 1763 · public domain', 'https://commons.wikimedia.org/wiki/File:An_Essay_towards_Solving_a_Problem_in_the_Doctrine_of_Chances._By_the_Late_Rev._Mr._Bayes,_F._R._S._Communicated_by_Mr._Price,_in_a_Letter_to_John_Canton,_A._M._F._R._S._(IA_jstor-105741).pdf')]
    },
    'least-squares-1805':{
      title:'Least squares: find the line with the smallest squared error',
      intro:'Legendre published the method in 1805 for astronomical calculations. This four-point example shows the fitting rule.',
      steps:[
        {caption:'Pick a candidate line. For each observation, compare the actual y to the y predicted at the same x.',svg:leastFrame(0)},
        {caption:'Square the four vertical differences and add them. The first line scores 6.0, with a larger penalty for a larger miss.',svg:leastFrame(1)},
        {caption:'Adjust the slope and intercept to minimize that sum. The least-squares line scores 4.2. It need not pass through any individual point.',svg:leastFrame(2)}
      ],
      media:[media('legendre-paper.jpg','First page of Legendre’s least-squares appendix in the 1806 edition','A.-M. Legendre · appendix first published in 1805; 1806 edition scanned by the Asiatic Society of Mumbai · public domain','https://commons.wikimedia.org/wiki/File:Nouvelles_Methodes_pour_la_Determination_des_Orbites_des_Cometes_(IA_dli.granth.107011).pdf'),
        media('legendre-1820.jpg','1820 watercolor caricatures of Adrien-Marie Legendre (left) and Joseph Fourier (right)','Julien-Léopold Boilly · authentic 1820 caricature, not a photograph · public domain','https://commons.wikimedia.org/wiki/File:Legendre_and_Fourier_(1820).jpg')]
    },
    'jevons-coal-question-1865':{
      title:'The Jevons effect: lower cost per use, higher total use?',
      intro:'A hypothetical fuel example. The result depends on how demand responds to the efficiency gain.',
      steps:[
        {caption:'Suppose ten uses require ten units of fuel each. Total fuel use is 100 units.',svg:jevonsFrame(0)},
        {caption:'Efficiency cuts fuel per use from ten to six. If demand stays fixed at ten uses, total fuel drops to 60.',svg:jevonsFrame(1)},
        {caption:'If cheaper use doubles demand to 20 uses, total fuel use reaches 120. Rebound can offset the gain; it does not always do so.',svg:jevonsFrame(2)}
      ],
      media:[media('jevons-1858.jpg','William Stanley Jevons seated in a photograph dated January 1858','Jevons Family Papers · University of Manchester Libraries, JRL223500304 · public domain','https://commons.wikimedia.org/wiki/File:William_Stanley_Jevons_1858_extract.jpg'),
        media('jevons-coal-1865.jpg','Title page of the 1865 first edition of The Coal Question','W. Stanley Jevons · The Coal Question, 1865 · Internet Archive scan · public domain','https://commons.wikimedia.org/wiki/File:The_coal_question;_an_enquiry_concerning_the_progress_of_the_Nation,_and_the_probable_exhaustion_of_our_coal-mines_(IA_bub_gb_gAAKAAAAIAAJ).pdf')]
    },
    'pca-1901':{
      title:'PCA: find the direction with the most variation',
      intro:'Pearson’s closest-fit geometry motivates a modern dimensionality-reduction example. The plot uses synthetic points.',
      steps:[
        {caption:'Center the points by subtracting their mean. The original x and y axes need not match the direction in which the cloud stretches.',svg:pcaFrame(0)},
        {caption:'Find the direction through the center with maximum variance of the projected points. This is the first principal component, PC1.',svg:pcaFrame(1)},
        {caption:'Project each point perpendicularly onto PC1. Its position along that line is now one number; the perpendicular offset is discarded.',svg:pcaFrame(2)}
      ],
      media:[media('pearson-1890.jpg','Photographic portrait of Karl Pearson, about 1890','Elliott & Fry · National Portrait Gallery, London · public-domain photograph','https://commons.wikimedia.org/wiki/File:Portrait_of_Karl_Pearson.jpg'),
        media('pearson-paper.jpg','Opening page of Pearson’s 1901 paper on lines and planes of closest fit','Karl Pearson · Philosophical Magazine, 1901 · public-domain paper','https://zenodo.org/records/1430636')]
    }
  });
})();
