/* Publication-affiliation summaries for the deep-learning timeline era. */
(() => {
  'use strict';
  const registry = () => window.AtlasAffiliationData || {};
  const knownNames = {
    'United States':'US','United Kingdom':'UK','Canada':'CA','Germany':'DE','Switzerland':'CH','France':'FR',
    'Australia':'AU','Japan':'JP','China':'CN','South Korea':'KR','Netherlands':'NL','Sweden':'SE',
    'Massachusetts Institute of Technology':'MIT','University of Toronto':'U of T',
    'University of California, Berkeley':'UC Berkeley','University of California, San Diego':'UC San Diego',
    'Université de Montréal':'UdeM','New York University':'NYU','Carnegie Mellon University':'CMU',
    'University of Oxford':'Oxford','University of Cambridge':'Cambridge','Stanford University':'Stanford',
    'University of California, Irvine':'UC Irvine','University of Washington':'UW',
    'Google Brain':'Google Brain','DeepMind Technologies':'DeepMind',
    'Microsoft Research':'Microsoft Research',
  };
  const displayName = n => knownNames[n] || n.match(/\(([A-Z][A-Z0-9.&-]{1,11})\)\s*$/)?.[1] || n;
  const make = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value != null) node.textContent = value;
    return node;
  };
  const hash = s => [...s].reduce((h,c) => ((h * 31 + c.codePointAt(0)) >>> 0), 0);
  const sorted = map => [...map.entries()].sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0])).map(([name,count]) => ({name,count}));
  const plural = n => n + (n === 1 ? ' event' : ' events');

  function pack(entries, x=0, y=0, w=100, h=100, out=[]) {
    if (entries.length === 1) { out.push({...entries[0],x,y,w,h}); return out; }
    if (!entries.length) return out;
    const total = entries.reduce((sum, p) => sum + p.count, 0);
    let cut = 1, left = entries[0].count;
    while (cut < entries.length - 1 && Math.abs(total/2-left-entries[cut].count) < Math.abs(total/2-left)) {
      left += entries[cut++].count;
    }
    const split = left / total;
    if (w * 1.38 >= h) {
      pack(entries.slice(0,cut),x,y,w*split,h,out);
      pack(entries.slice(cut),x+w*split,y,w*(1-split),h,out);
    } else {
      pack(entries.slice(0,cut),x,y,w,h*split,out);
      pack(entries.slice(cut),x,y+h*split,w,h*(1-split),out);
    }
    return out;
  }
  function plot(title, entries, key) {
    const pane = make('section','atlas-aff-pane');
    pane.append(make('h4','atlas-aff-heading',title));
    const details = make('details','atlas-aff-details');
    details.append(make('summary','', 'View exact counts'));
    const list = make('ul','');
    for (const p of entries) list.append(make('li','',p.name + ': ' + plural(p.count)));
    details.append(list);
    const grid = make('div','atlas-aff-grid');
    grid.setAttribute('aria-hidden','true');
    for (const v of pack(entries)) {
      const tile = make('div','atlas-aff-tile atlas-aff-swatch-'+((hash(v.name)+(key==='countries'?3:0))%8));
      tile.style.cssText='left:'+v.x+'%;top:'+v.y+'%;width:'+v.w+'%;height:'+v.h+'%';
      tile.title=v.name+' · '+plural(v.count);
      if (v.w >= 13 && v.h >= 11) {
        const label = make('span','atlas-aff-tile-label', displayName(v.name));
        tile.append(label);
        if (v.w >= 20 && v.h >= 19) tile.append(make('b','',String(v.count)));
      }
      grid.append(tile);
    }
    if (entries.length) pane.append(grid, details);
    else pane.append(make('p','atlas-aff-readme','No documented affiliations in the filtered events.'));
    return pane;
  }
  function addCounts(map, values) {
    for (const value of new Set(values.filter(v => typeof v==='string' && v.trim()).map(v=>v.trim())))
      map.set(value, (map.get(value)||0)+1);
  }

  class AtlasAffiliationMaps extends HTMLElement {
    static get observedAttributes() { return ['data-events']; }
    connectedCallback() { this.render(); }
    attributeChangedCallback() { if (this.isConnected) this.render(); }
    render() {
      const ids = [...new Set((this.getAttribute('data-events') || '').split(',').filter(Boolean))];
      const countries = new Map(), institutions = new Map();
      let documented = 0;
      for (const id of ids) {
        const orgs = registry()[id]?.institutions || [];
        if (orgs.length) documented++;
        addCounts(countries, orgs.map(o=>o.country));
        addCounts(institutions, orgs.map(o=>o.name));
      }
      const panel = make('aside','atlas-aff-panel');
      panel.setAttribute('aria-label','Publication affiliations and timeline label key');
      panel.append(make('h3','atlas-aff-title','Where the work came from'));
      panel.append(make('p','atlas-aff-readme', documented+' of '+ids.length+' visible events with documented institutional affiliations. Tile area shows event counts, not authors or funding.'));
      panel.append(plot('Countries',sorted(countries),'countries'),plot('Institutions',sorted(institutions),'institutions'));
      const legend = make('div','atlas-aff-legend');
      legend.append(make('strong','','Event label key'));
      const tags = make('div','atlas-aff-tags');
      for (const [kind,label] of [['app','Application'],['impact','Impact'],['org','Institution']]) tags.append(make('span','atlas-aff-chip atlas-aff-'+kind,label));
      legend.append(tags, make('p','atlas-aff-readme','An event can count under multiple countries or institutions. Affiliations are those documented for the work, not authors’ nationality.'));
      panel.append(legend);
      this.replaceChildren(panel);
    }
  }
  class AtlasAffiliationChips extends HTMLElement {
    connectedCallback() {
      const item = registry()[this.getAttribute('data-event')];
      if (!item) return;
      const tags=make('span','atlas-aff-tags');
      const add=(kind,label,value,display=value) => {
        if (!value) return;
        const chip=make('span','atlas-aff-chip atlas-aff-'+kind,display);
        chip.title=label+': '+value;
        chip.append(make('span','sr-only',' ('+label+(display===value?'':': '+value)+')'));
        tags.append(chip);
      };
      add('app','Application',item.application);
      add('impact','Impact',item.impact);
      const orgs = [...new Set((item.institutions||[]).map(o=>o.name).filter(Boolean))];
      if (orgs.length===1) add('org','Institution',orgs[0],displayName(orgs[0]));
      if (orgs.length>1) {
        const disclosure=make('details','atlas-aff-org-disclosure');
        const trigger=make('summary','atlas-aff-chip atlas-aff-org',displayName(orgs[0])+' +'+(orgs.length-1));
        trigger.setAttribute('aria-label','Show all '+orgs.length+' institutions for this event');
        const list=make('ul','atlas-aff-org-list');
        for (const name of orgs) {
          const o=item.institutions.find(x=>x.name===name);
          list.append(make('li','',name+(o.country?' · '+o.country:'')));
        }
        disclosure.addEventListener('keydown',ev=>{
          if(ev.key==='Escape'&&disclosure.open){
            ev.stopPropagation();
            disclosure.open=false;
            trigger.focus();
          }
        });
        disclosure.append(trigger,list);
        tags.append(disclosure);
      }
      if (!orgs.length) add('org','Institution','No institutional affiliation verified');
      this.replaceChildren(tags);
    }
  }
  class AtlasAffiliationSource extends HTMLElement {
    connectedCallback() {
      const item = registry()[this.getAttribute('data-event')];
      if (!item?.source) return;
      let url; try { url=new URL(item.source); if (url.protocol!=='https:') return; } catch { return; }
      const p=make('p','atlas-aff-readme atlas-aff-source');
      const anchor=make('a','','Publication affiliation source');
      anchor.href=url.href;anchor.target='_blank';anchor.rel='noopener noreferrer';
      p.append(anchor);
      if (item.evidenceNote) p.append(document.createTextNode(' · '+item.evidenceNote));
      this.replaceChildren(p);
    }
  }
  if (!customElements.get('atlas-affiliation-maps')) customElements.define('atlas-affiliation-maps',AtlasAffiliationMaps);
  if (!customElements.get('atlas-affiliation-chips')) customElements.define('atlas-affiliation-chips',AtlasAffiliationChips);
  if (!customElements.get('atlas-affiliation-source')) customElements.define('atlas-affiliation-source',AtlasAffiliationSource);
})();
