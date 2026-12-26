(() => {
  const timelineIds = new Set(['scaling-laws-2020','alexnet-imagenet-2012','gpt-2018','gpt2-2019','gpt3-2020','bert-2018','t5-2019','vision-transformer-2020','ddpm-2020','llama-2023']);
  const companionVideos = Object.freeze({
    'mcp-announced-2024': {
      file: 'mcp-mission-control.mp4?v=21d7ae4',
      title: 'Model Context Protocol: connecting Mission Control',
      description: 'How an existing API becomes an MCP tool, from the 2024 introduction through the July 2026 revision.'
    },
    'building-effective-agents-2024': {
      file: 'harness-engineering.mp4?v=f2b5d34',
      title: 'Harness engineering: the system around the model',
      description: 'How tools, permissions, verification, and handoffs make agent work more reliable.'
    }
  });
  const comparisonIds = new Set(['gpt-2018','bert-2018','gpt2-2019','gpt3-2020','llama-2023']);
  const artwork = {
    chip:'M8 8h8v8H8z M5 5h14v14H5z M9 2v3 M15 2v3 M9 19v3 M15 19v3 M2 9h3 M2 15h3 M19 9h3 M19 15h3',
    layers:'M12 3 3 8l9 5 9-5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',
    width:'M3 12h18 M7 8l-4 4 4 4 M17 8l4 4-4 4',
    heads:'M5 4h4v4H5z M15 4h4v4h-4z M5 16h4v4H5z M15 16h4v4h-4z M7 8v8 M17 8v8 M7 12h10',
    tokens:'M3 6h7v5H3z M14 6h7v5h-7z M3 15h7v5H3z M14 15h7v5h-7z',
    data:'M4 6c0-2 4-3 8-3s8 1 8 3-4 3-8 3-8-1-8-3z M4 6v6c0 2 4 3 8 3s8-1 8-3V6 M4 12v6c0 2 4 3 8 3s8-1 8-3v-6',
    target:'M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9z M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5z M12 11v2',
    labels:'M3 5h10l8 7-8 7H3z M7 12h1',
    input:'M7 3h10l3 3v15H4V3z M7 10h10 M7 14h8 M7 18h6',
    output:'M4 4h16v12H9l-5 4V4z M8 9h8 M8 12h5',
    flow:'M3 12h5m8 0h5 M8 8h8v8H8z'
  };
  function icon(name) {
    const ns='http://www.w3.org/2000/svg';
    const art=document.createElementNS(ns,'svg');
    for (const [key,val] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.65','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false',class:'atlas-spec-icon'})) art.setAttribute(key,val);
    const path=document.createElementNS(ns,'path');
    path.setAttribute('d',artwork[name]||artwork.flow); art.append(path);return art;
  }
  function node(tag, name, content) {
    const el=document.createElement(tag); if(name)el.className=name;
    if(content)el.textContent=content;return el;
  }
  customElements.define('atlas-visual-explainer', class extends HTMLElement {
    connectedCallback() {
      if (this.childNodes.length) return;
      const id = this.dataset.event;
      const companion = companionVideos[id];
      if (Object.hasOwn(companionVideos, id) && companion) {
        const visual = node('figure','atlas-model-flow');
        visual.append(node('figcaption','',companion.title));
        const video = node('video');
        video.src = './assets/visual-explainers/' + companion.file;
        video.controls = true; video.playsInline = true; video.preload = 'metadata';
        video.style.width = '100%'; video.style.maxWidth = '48rem';
        video.setAttribute('aria-label',companion.title);
        const link = node('a','atlas-spec-primary','Open video file');
        link.href = video.src;
        const footer = node('p','atlas-spec-notice','Presented by Javad Zahiri · English narration and on-screen labels.');
        visual.append(video,node('p','atlas-spec-notice',companion.description),footer,link);
        this.append(visual);
      }
      if (id === 'react-2022') {
        const visual = node('figure','atlas-model-flow');
        visual.append(node('figcaption','','ReAct vs. RAG · a 34-second schematic'));
        const video = node('video');
        video.src = './assets/visual-explainers/react-vs-rag.mp4';
        video.controls = true; video.playsInline = true; video.preload = 'metadata';
        video.style.width = '100%'; video.style.maxWidth = '48rem';
        video.setAttribute('aria-label','ReAct and RAG illustrated with a reservation example');
        visual.append(video,node('p','atlas-spec-notice','English on-screen labels; no audio.'));
        this.append(visual);
      }
      if (id === 'indirect-prompt-injection-2023') {
        const visual = node('figure','atlas-model-flow');
        visual.append(node('figcaption','','Prompt injection vs. jailbreak · a short illustrated comparison'));
        const video = node('video');
        video.src = './assets/visual-explainers/prompt-injection-vs-jailbreak.mp4';
        video.controls = true; video.playsInline = true; video.preload = 'metadata';
        video.style.width = '100%'; video.style.maxWidth = '48rem';
        video.setAttribute('aria-label','Prompt injection and jailbreak: how to distinguish and guard against them');
        const explainer = node('p','atlas-spec-notice','Prompt injection is about what gets treated as an instruction. Jailbreaks target behavioral safeguards. The terms can overlap.');
        const external = node('a','atlas-spec-primary','Watch on YouTube: LLM Hacking Defense (IBM Technology)');
        external.href = 'https://www.youtube.com/watch?v=y8iDGA4Y650';
        external.target = '_blank'; external.rel = 'noopener noreferrer';
        visual.append(video,explainer,external);
        this.append(visual);
      }
      if (timelineIds.has(id)) {
        const timeline = node('p','atlas-network-scale-entry');
        const timelineLink = node('a','atlas-spec-primary','Explore model scale through time (1943–2026)');
        timelineLink.href = './network-scale-timeline.html';
        timeline.append(timelineLink);
        this.append(timeline);
      }
      const clip = window.AtlasVisualExplainers?.[id];
      if (clip) {
        const wrap = document.createElement('p');
        wrap.className = 'atlas-visual-link';
        const link = document.createElement('a');
        link.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(clip.videoId);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const duration = Math.floor(clip.durationSeconds/60) + ':' + String(clip.durationSeconds%60).padStart(2,'0');
        link.textContent = 'Visual explainer: ' + clip.title + ' (' + duration + ')';
        const platform = document.createElement('span');
        platform.textContent = 'YouTube · opens in a new tab';
        wrap.append(link, platform);
        this.append(wrap);
      }
      const spec = window.AtlasModelSpecs?.[id];
      if (spec) {
        const section = document.createElement('section');
        section.className = 'atlas-model-spec';
        const head=node('header','atlas-spec-heading');
        head.append(node('p','atlas-spec-eyebrow','MODEL PROFILE'),node('h3','','Architecture and training data'));
        if(spec.variant)head.append(node('p','atlas-spec-variant',spec.variant));
        section.append(head);
        const stats=node('dl','atlas-spec-metrics');
        const metrics=spec.visualMetrics||[
          ['chip',spec.parameters,'Parameters'],
          ['layers',spec.layers,'Layers'],
          ['width',spec.input,'Input / dimensions']
        ].filter(m=>m[1]);
        for (const [art,value,label,caption] of metrics) {
          const tile=node('div','atlas-spec-metric');
          const term=node('dt');term.append(icon(art),node('span','',label));
          const desc=node('dd','',value);
          if(caption)desc.append(node('span','atlas-spec-caption',caption));
          tile.append(term,desc);stats.append(tile);
        }
        if(metrics.length)section.append(stats);
        if(spec.architecture)section.append(node('p','atlas-spec-arch',spec.architecture));
        if(spec.visualNote)section.append(node('p','atlas-spec-notice',spec.visualNote));
        if (Array.isArray(spec.schematic) && spec.schematic.length) {
          const figure = document.createElement('figure');
          figure.className = 'atlas-model-flow';
          const figureTitle = document.createElement('figcaption');
          figureTitle.append(icon('flow'),node('span','','Architecture at a glance'));
          figure.append(figureTitle);
          for (const [label, steps] of spec.schematic) {
            const row = document.createElement('div');
            const labelNode = document.createElement('h4');
            labelNode.textContent = label;
            const sequence = document.createElement('ol');
            steps.forEach((step,index)=>{
              const item=node('li'), kind=index===0?'input':index===steps.length-1?'output':/encoder|decoder|layers|blocks/i.test(step)?'layers':/lens|vectors|pool|token/i.test(step)?'width':'flow';
              item.append(icon(kind),node('span','',step));
              sequence.append(item);
            });
            row.append(labelNode, sequence);
            figure.append(row);
          }
          section.append(figure);
        }
        const learning=spec.visualTraining|| (spec.trainingData?[['data','Source and training set',spec.trainingData]]:[]);
        if (learning.length) {
          const dataPanel=node('section','atlas-spec-datasets');
          const title=node('h4');title.append(icon('data'),node('span','','Training data and objective'));
          const stages=node('ol');
          for(const [art,label,description] of learning) {
            const row=node('li'); const txt=node('div');
            txt.append(node('strong','',label),node('p','',description));row.append(icon(art),txt);stages.append(row);
          }
          dataPanel.append(title,stages);section.append(dataPanel);
        }
        if (spec.sourceUrl) {
          const source=node('a','atlas-spec-primary','Primary source');
          source.href=spec.sourceUrl;source.target='_blank';source.rel='noopener noreferrer';section.append(source);
        }
        if (Array.isArray(spec.notes) && spec.notes.length) {
          const details = document.createElement('details');
          const summary = document.createElement('summary');
          summary.textContent = 'Training datasets and a worked example';
          details.append(summary);
          for (const [label, explanation] of spec.notes) {
            const paragraph = document.createElement('p');
            const title = document.createElement('strong');
            title.textContent = label + ' ';
            const note = document.createElement('span');
            note.textContent = explanation;
            paragraph.append(title,note);
            details.append(paragraph);
          }
          section.append(details);
        }
        if (Array.isArray(spec.sources) && spec.sources.length) {
          const citations = document.createElement('ul');
          for (const [label, url] of spec.sources) {
            const entry = document.createElement('li');
            const source = document.createElement('a');
            source.href = url; source.target = '_blank'; source.rel = 'noopener noreferrer';
            source.textContent = label;
            entry.append(source);
            citations.append(entry);
          }
          section.append(citations);
        }
        this.append(section);
      }
      if (comparisonIds.has(id) && window.AtlasModelComparisonHTML) {
        const comparison = document.createElement('details');
        comparison.className = 'atlas-model-comparison';
        const summary = document.createElement('summary');
        summary.textContent = 'Compare GPT‑1, BERT, GPT‑2, GPT‑3, and LLaMA';
        const content = document.createElement('div');
        // The fragment is a repository-reviewed asset, never remote or user-generated HTML.
        content.innerHTML = window.AtlasModelComparisonHTML;
        comparison.append(summary, content);
        this.append(comparison);
      }
    }
  });
})();
