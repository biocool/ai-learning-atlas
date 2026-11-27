/* AI Learning Atlas: curated world context. A shared axis indicates chronology, not causality. */
(() => {
  'use strict';
  const data = [
 [
  "france",
  "Civics",
  "1789",
  "1799",
  "1789–1799",
  "French Revolution",
  "France",
  "The opening of the Estates General in 1789 marked the start of a decade that transformed France’s monarchy, political institutions and society. The range uses the conventional end at the 1799 transition to the Consulate.",
  [
   [
    "Palace of Versailles",
    "https://en.chateauversailles.fr/discover/resources/versailles-french-revolution-interwar-period"
   ]
  ]
 ],
 [
  "haiti",
  "Civics",
  "1791",
  "1804-01-01",
  "1791–1 Jan 1804",
  "Haitian Revolution",
  "Saint-Domingue, now Haiti",
  "An uprising by enslaved people grew into a struggle against French colonial rule. Haiti declared independence on January 1, 1804.",
  [
   [
    "Library of Congress",
    "https://guides.loc.gov/haiti-reimagined"
   ]
  ]
 ],
 [
  "selection",
  "Science",
  "1858-07-01",
  null,
  "1 Jul 1858",
  "Darwin and Wallace present natural selection",
  "London, United Kingdom",
  "The Linnean Society heard writings by Charles Darwin and Alfred Russel Wallace presenting closely related explanations of evolution by natural selection. Darwin published On the Origin of Species in 1859.",
  [
   [
    "Natural History Museum archive",
    "https://www.nhm.ac.uk/CalmView/Record.aspx?id=WP%2F7%2F9&src=CalmView.Catalog"
   ],
   [
    "Natural History Museum overview",
    "https://www.nhm.ac.uk/discover/what-is-natural-selection.html"
   ]
  ]
 ],
 [
  "lumiere",
  "Culture",
  "1895-12-28",
  null,
  "28 Dec 1895",
  "Lumière brothers’ paid public film screening",
  "Grand Café, Paris, France",
  "Auguste and Louis Lumière’s Cinématographe projected ten short films for a paying audience. This was an early landmark in projected cinema, not the first motion picture ever made.",
  [
   [
    "Institut Lumière",
    "https://www.institut-lumiere.org/musee-lumiere-fr"
   ]
  ]
 ],
 [
  "wwi",
  "Civics",
  "1914-07-28",
  "1918-11-11",
  "28 Jul 1914–11 Nov 1918",
  "First World War",
  "Global",
  "Austria-Hungary declared war on Serbia on July 28, 1914. November 11, 1918 marks the armistice with Germany, not the signing of the later peace treaties.",
  [
   [
    "National WWI Museum and Memorial",
    "https://www.theworldwar.org/learn/about-wwi/key-dates"
   ]
  ]
 ],
 [
  "stalin",
  "Civics",
  "1924-01",
  "1934",
  "1924–1934",
  "Stalin consolidates power",
  "Soviet Union",
  "Joseph Stalin was already Communist Party general secretary when Lenin died in 1924. He gained dominance over party rivals in stages and was unchallenged in party and state by late 1934.",
  [
   [
    "Library of Congress: Russian Archives",
    "https://www.loc.gov/exhibits/archives/intn"
   ],
   [
    "Library of Congress country study",
    "https://tile.loc.gov/storage-services/master/frd/frdcstdy/so/sovietunioncount00zick/sovietunioncount00zick.pdf"
   ]
  ]
 ],
 [
  "talkies",
  "Culture",
  "1927",
  null,
  "1927",
  "The Jazz Singer popularizes talking pictures",
  "United States",
  "The Warner Bros. release brought synchronized spoken dialogue to parts of a feature film. It was a landmark in the transition to sound, not the first experiment to pair sound and moving images.",
  [
   [
    "Library of Congress: National Film Registry",
    "https://loc.gov/static/programs/national-film-preservation-board/documents/jazz_singer.pdf"
   ]
  ]
 ],
 [
  "wwii",
  "Civics",
  "1939-09-01",
  "1945-09-02",
  "1 Sep 1939–2 Sep 1945",
  "Second World War",
  "Global",
  "The range uses the conventional European starting date, Germany’s invasion of Poland, and Japan’s formal surrender. Fighting in Asia had already begun before 1939, including the full-scale war between China and Japan from 1937.",
  [
   [
    "National WWII Museum: origins and Allies",
    "https://www.nationalww2museum.org/war/articles/allies-world-war-ii"
   ],
   [
    "National WWII Museum: formal surrender",
    "https://www.nationalww2museum.org/war/topics/v-j-day-surrender-japan"
   ]
  ]
 ],
 [
  "un",
  "Civics",
  "1945-10-24",
  null,
  "24 Oct 1945",
  "UN Charter enters into force",
  "Global",
  "The United Nations formally came into existence when its Charter took effect, after being signed in San Francisco in June 1945.",
  [
   [
    "United Nations Charter",
    "https://www.un.org/en/about-us/un-charter/"
   ]
  ]
 ],
 [
  "dna",
  "Science",
  "1953-04-25",
  null,
  "25 Apr 1953",
  "The DNA double-helix model is published",
  "Cambridge and London, United Kingdom",
  "James Watson and Francis Crick proposed the double-helix model. The same Nature issue published companion X-ray diffraction work by Rosalind Franklin and Raymond Gosling and by Maurice Wilkins, Alexander Stokes and Herbert Wilson. The milestone concerns DNA’s structure, not the discovery of DNA itself.",
  [
   [
    "Original Nature issue: all three papers",
    "https://www.nature.com/nature/volumes/171/issues/4356"
   ]
  ]
 ],
 [
  "apollo",
  "Science",
  "1969-07-20",
  null,
  "20 Jul 1969",
  "Apollo 11 lands on the Moon",
  "Moon; NASA, United States",
  "Neil Armstrong and Buzz Aldrin landed in the lunar module; Michael Collins remained in lunar orbit aboard the command module.",
  [
   [
    "NASA mission record",
    "https://www.nasa.gov/mission/apollo-11/"
   ]
  ]
 ],
 [
  "iran",
  "Civics",
  "1978-01",
  "1979-04-01",
  "1978–Apr 1979",
  "Iranian Revolution",
  "Iran",
  "Mass mobilization grew through 1978. The monarchy fell in February 1979 and the Islamic Republic was proclaimed after a referendum at the end of March.",
  [
   [
    "Encyclopaedia Iranica: chronology",
    "https://www.iranicaonline.org/articles/chronology-of-iranian-history-part-4/"
   ],
   [
    "Contemporary US diplomatic record",
    "https://history.state.gov/historicaldocuments/frus1977-80v11p1/d205"
   ]
  ]
 ],
 [
  "web",
  "Science",
  "1989-03",
  null,
  "Mar 1989",
  "World Wide Web proposal",
  "CERN, near Geneva",
  "Tim Berners-Lee proposed a hypertext information system while working at CERN. The Web built on the existing internet; the two were not invented together.",
  [
   [
    "CERN",
    "https://home.cern/science/computing/the-birth-of-the-web/short-history-web/"
   ]
  ]
 ],
 [
  "apartheid",
  "Civics",
  "1994-04-27",
  null,
  "27 Apr 1994",
  "South Africa’s democratic transition",
  "South Africa",
  "The interim constitution took effect during South Africa’s first elections with full enfranchisement. This marks the end of apartheid as a system of government, not the end of its social effects.",
  [
   [
    "United Nations General Assembly",
    "https://mandates.un.org/mandate/A/RES/48/258%5BA%5D"
   ]
  ]
 ],
 [
  "covid",
  "Science",
  "2020-03-11",
  null,
  "11 Mar 2020",
  "WHO characterizes COVID-19 as a pandemic",
  "Global",
  "The World Health Organization described the ongoing outbreak as a pandemic. This was a public-health milestone, not the date the outbreak began.",
  [
   [
    "WHO contemporaneous timeline",
    "https://www.who.int/emergencies/diseases/novel-coronavirus-2019/events-as-they-happen"
   ]
  ]
 ],
 [
  "rashomon",
  "Culture",
  "1951",
  null,
  "1951",
  "Rashomon wins the Golden Lion",
  "Japan and Venice, Italy",
  "The Venice Film Festival awarded its top prize to Akira Kurosawa’s Rashomon, drawing wider international attention to Japanese cinema.",
  [
   [
    "La Biennale di Venezia: festival archive",
    "https://www.labiennale.org/en/history-venice-film-festival"
   ]
  ]
 ],
 [
  "parasite",
  "Culture",
  "2020-02-09",
  null,
  "9 Feb 2020",
  "Parasite wins Best Picture",
  "South Korea and Los Angeles, United States",
  "Bong Joon Ho’s South Korean film became the first non-English-language film to win the Academy’s Best Picture award.",
  [
   [
    "Academy of Motion Picture Arts and Sciences",
    "https://www.oscars.org/oscars/ceremonies/2020"
   ],
   [
    "Academy historical note",
    "https://www.oscars.org/newmembers2020/pdf/2020_new_members.pdf"
   ]
  ]
 ],
 [
  "higgs",
  "Science",
  "2012-07-04",
  null,
  "4 Jul 2012",
  "CERN announces a Higgs-like particle",
  "CERN, near Geneva",
  "The ATLAS and CMS teams announced evidence for a particle consistent with the Higgs boson. Follow-up measurements tested its properties.",
  [
   [
    "CERN’s original announcement",
    "https://home.cern/cern-experiments-observe-particle-consistent-with-long-sought-higgs-boson/"
   ]
  ]
 ],
 [
  "webb",
  "Science",
  "2022-07-12",
  null,
  "12 Jul 2022",
  "Webb’s first full-color image set",
  "NASA, ESA and Canadian Space Agency",
  "The partners released the first full set of images and spectra from the James Webb Space Telescope. The first individual full-color image had been previewed the previous evening.",
  [
   [
    "NASA mission timeline",
    "https://science.nasa.gov/mission/webb/webb-mission-timeline/"
   ]
  ]
 ]
];
  const categories = ['Civics', 'Science', 'Culture'];
  const storageKey = 'atlas:world-context:v1';
  function isShown() {
    try { return localStorage.getItem(storageKey) !== 'off'; } catch { return true; }
  }
  function setShown(value) {
    try { localStorage.setItem(storageKey, value ? 'on' : 'off'); } catch {}
  }
  function decimal(iso, end = false) {
    const [year, month, day] = iso.split('-').map(Number);
    const first = Date.UTC(year, 0, 1), next = Date.UTC(year + 1, 0, 1);
    const date = month ? Date.UTC(year, month - 1, day || 1) : end ? next - 86400000 : first;
    return year + (date - first) / (next - first);
  }
  const events = data.map(([id, category, date, end, label, title, place, copy, sources]) => ({
    id, category, label, title, place, copy, sources, start: decimal(date), end: end ? decimal(end, true) : null
  })).sort((a, b) => a.start - b.start);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  function comparePoint(year, segments, endOfEra) {
    let segment = segments.find(({era}) => year >= era.start && year < endOfEra(era));
    if (!segment) return year < segments[0].era.start ? 0 : 100;
    return segment.left + segment.width * (year - segment.era.start) / (endOfEra(segment.era) - segment.era.start);
  }
  function Track({runtime, jsx, scope, minimum, maximum, position, guides = []}) {
    const {jsx: h, jsxs: hs} = jsx;
    const [selected, setSelected] = runtime.useState(null);
    const [width, setWidth] = runtime.useState(scope === 'overview' ? 760 : 350);
    const panel = runtime.useRef(null);
    runtime.useEffect(() => {
      if (!panel.current || typeof ResizeObserver !== 'function') return;
      const ro = new ResizeObserver(([entry]) => setWidth(Math.max(entry.contentRect.width, 180)));
      ro.observe(panel.current);
      return () => ro.disconnect();
    }, []);
    const visible = events.filter(({start, end}) => start <= maximum && (end ?? start) >= minimum);
    const active = visible.find(event => event.id === selected);
    const detailId = 'world-context-detail-' + scope;
    const rows = categories.map(category => {
      const last = [];
      const markers = visible.filter(event => event.category === category).map(event => {
        const start = clamp(position(Math.max(minimum, event.start)), 0, 100) * width / 100;
        const finish = event.end === null ? start : clamp(position(Math.min(maximum, event.end)), 0, 100) * width / 100;
        const center = clamp((start + finish) / 2, 13, width - 13);
        const footprintStart = Math.min(start, center - 14);
        const footprintEnd = Math.max(finish, center + 14);
        let row = last.findIndex(lastEnd => lastEnd + 4 <= footprintStart);
        if (row < 0) row = last.length;
        last[row] = footprintEnd;
        return {event, start, finish, center, row};
      });
      return {category, markers, count: Math.max(1, last.length)};
    });
    const toggle = event => setSelected(selected === event.id ? null : event.id);
    const caption = scope === 'zoom' ? 'World events · same scale as this AI era' : null;
    return hs('section', {className:'world-track world-track-' + scope, 'aria-label':scope === 'zoom' ? 'World context for selected era' : 'World context overview', children:[
      caption && h('p', {className:'world-track-title', children:caption}),
      hs('div', {ref:panel, className:'world-track-plot', children:[
        guides.filter(g => g > 0 && g < 100).map(g => h('span', {'aria-hidden':true, className:'world-track-guide', style:{left:g+'%'}}, g)),
        rows.map(({category, markers, count}) => hs('div', {className:'world-lane world-' + category.toLowerCase(), role:'group', 'aria-label':category,
          style:{'--world-lane-size': (count * 29 + 13) + 'px'}, children:[
            h('span', {className:'world-lane-label','aria-hidden':true, children:category}),
            markers.map(({event, start, finish, center, row}) => {
              const top = 5 + row * 29, tab = active?.id === event.id, span = event.end !== null;
              const caption = event.label + ' · ' + event.title;
              return hs('span', {children:[
                span && h('span', {className:'world-range', 'aria-hidden':true, style:{left:(start / width * 100)+'%', width:((finish-start)/width*100)+'%', top:top+10}}),
                h('button', {type:'button', className:'world-marker', title:caption, 'aria-label':caption,
                  'aria-pressed':tab, 'aria-controls':detailId, style:{left:(center/width*100)+'%',top}, onClick:() => toggle(event),
                  children:h('span',{className:'world-marker-symbol','aria-hidden':true,children:span?'–':category==='Science'?'●':category==='Culture'?'◆':'■'})})
              ]}, event.id);
            })
          ]}, category))
      ]}),
      hs('div', {id:detailId, className:'world-detail', 'aria-live':'polite', children:active ? [
        hs('p',{className:'world-detail-date', children:[active.label,' · ',active.category,' · ',active.place]}),
        h('h3',{children:active.title}),
        h('p',{children:active.copy}),
        hs('ul',{className:'world-sources',children:active.sources.map(([name,url])=>h('li',{children:h('a',{href:url,target:'_blank',rel:'noopener noreferrer',children:name})},url))})
      ] : [h('p',{className:'muted', children:visible.length?'Select a marker or an event name for its story and sources.':'No world events recorded in this date window.'})]}),
      visible.length > 0 && h('details',{className:'world-index',children:[
        h('summary',{children:'World events in view ('+ visible.length +')'}),
        h('ul',{children:visible.map(event=>h('li',{children:h('button',{type:'button','aria-pressed':active?.id===event.id,'aria-controls':detailId,onClick:()=>{toggle(event); if (selected!==event.id) requestAnimationFrame(()=>document.getElementById(detailId)?.scrollIntoView({block:'nearest'}));},children:event.label+' · '+event.title})},event.id))})
      ]})
    ]});
  }
  window.AtlasWorldTrack = Object.freeze({Track, comparePoint, isShown, setShown});
})();
