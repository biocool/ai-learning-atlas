(() => {
  const comparisonIds = new Set(['gpt-2018','bert-2018','gpt2-2019','gpt3-2020','llama-2023']);
  customElements.define('atlas-visual-explainer', class extends HTMLElement {
    connectedCallback() {
      if (this.childNodes.length) return;
      const id = this.dataset.event;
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
        const heading = document.createElement('h3');
        heading.textContent = 'Architecture and training data';
        const list = document.createElement('dl');
        const labels = {variant:'Variant',architecture:'Architecture',parameters:'Parameters',layers:'Layers',input:'Input',trainingData:'Training data'};
        for (const [key,label] of Object.entries(labels)) {
          if (!spec[key]) continue;
          const term = document.createElement('dt'), desc = document.createElement('dd');
          term.textContent = label; desc.textContent = spec[key]; list.append(term,desc);
        }
        section.append(heading,list);
        if (spec.sourceUrl) {
          const source = document.createElement('a');
          source.href=spec.sourceUrl; source.target='_blank'; source.rel='noopener noreferrer';
          source.textContent='Primary source (opens in a new tab)'; section.append(source);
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
