/* Native, dependency-free controller for the Atlas timeline diagrams. */
(() => {
  'use strict';
  if (customElements.get('atlas-timeline-motion')) return;
  const svgNS = 'http://www.w3.org/2000/svg';
  function el(tag, className, value) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (value) n.textContent = value;
    return n;
  }
  function control(text, action) {
    const b = el('button', 'am-control', text);
    b.type = 'button';
    b.addEventListener('click', action);
    return b;
  }
  class TimelineMotion extends HTMLElement {
    connectedCallback() {
      if (this.ready) return;
      const scene = window.AtlasMotionScenes?.[this.getAttribute('data-scene')];
      if (!scene?.steps?.length) return;
      this.ready = true;
      this.frame = 0;
      this.playing = false;
      const section = el('section', 'am-section');
      section.setAttribute('aria-label', 'Animated infographic: ' + scene.title);
      section.append(el('p', 'am-kicker', 'Animated infographic'),
        el('h4', 'am-heading', scene.title), el('p', 'am-intro', scene.intro));
      const stage = el('div', 'am-stage');
      stage.tabIndex = 0;
      stage.setAttribute('role', 'group');
      stage.setAttribute('aria-label', 'Infographic diagram. On small screens, scroll horizontally to see all labels.');
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 720 260');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      stage.append(svg);
      const caption = el('p', 'am-caption');
      caption.setAttribute('role', 'status');
      const row = el('div', 'am-actions');
      const label = el('span', 'am-step');
      const progress = el('progress', 'am-progress');
      progress.max = scene.steps.length;
      progress.setAttribute('aria-label', 'Infographic step');
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const stop = () => {
        clearTimeout(this.timer);
        this.timer = null;
        this.playing = false;
        play.textContent = this.frame === scene.steps.length - 1 ? 'Replay' : 'Play';
      };
      const render = () => {
        const step = scene.steps[this.frame];
        // SVG fragments are authored in the trusted, local motion data modules.
        svg.innerHTML = step.svg;
        caption.textContent = step.caption;
        progress.value = this.frame + 1;
        label.textContent = (this.frame + 1) + ' / ' + scene.steps.length;
        prev.disabled = this.frame === 0;
        next.disabled = this.frame >= scene.steps.length - 1;
        if (!this.playing) {
          play.textContent = this.frame === scene.steps.length - 1 ? 'Replay' : 'Play';
        }
      };
      const tick = () => {
        clearTimeout(this.timer);
        if (!this.playing) return;
        this.timer = setTimeout(() => {
          if (this.frame >= scene.steps.length - 1) { stop(); return; }
          this.frame += 1;
          render();
          tick();
        }, 3400);
      };
      const prev = control('Previous', () => { stop(); this.frame -= 1; render(); });
      const next = control('Next', () => { stop(); this.frame += 1; render(); });
      const reset = control('Reset', () => { stop(); this.frame = 0; render(); });
      const play = control('Play', () => {
        if (this.playing) { stop(); return; }
        if (this.frame >= scene.steps.length - 1) this.frame = 0;
        this.playing = true;
        play.textContent = 'Pause';
        render();
        tick();
      });
      play.classList.add('am-primary');
      const respectMotion = () => {
        if (reduced.matches) stop();
        play.hidden = reduced.matches;
      };
      const watchVisibility = () => { if (document.hidden) stop(); };
      this.observer = new IntersectionObserver(entries => {
        if (entries.some(entry => !entry.isIntersecting)) stop();
      }, { threshold: 0.05 });
      reduced.addEventListener('change', respectMotion);
      document.addEventListener('visibilitychange', watchVisibility);
      this.cleanup = () => {
        stop();
        reduced.removeEventListener('change', respectMotion);
        document.removeEventListener('visibilitychange', watchVisibility);
        this.observer.disconnect();
      };
      row.append(play, prev, next, reset, label);
      section.append(stage, caption, row, progress);
      if (scene.media?.length) {
        const media = el('div', 'am-evidence');
        for (const m of scene.media) {
          const fg = el('figure', 'am-media');
          const anchor = el('a');
          anchor.href = m.href;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          const img = el('img');
          img.src = m.src;
          img.alt = m.alt;
          img.loading = 'lazy';
          img.decoding = 'async';
          img.addEventListener('error', () => {
            img.replaceWith(el('span', 'am-media-fallback', 'Open original source'));
          }, {once: true});
          anchor.append(img);
          fg.append(anchor, el('figcaption', '', m.credit));
          media.append(fg);
        }
        section.append(media);
      }
      if (scene.sources?.length) {
        const sources = el('ul', 'am-sources');
        for (const item of scene.sources) {
          const li = el('li'), link = el('a', '', item.label);
          link.href = item.href; link.target = '_blank'; link.rel = 'noopener noreferrer';
          li.append(link); sources.append(li);
        }
        section.append(sources);
      }
      this.replaceChildren(section);
      render();
      respectMotion();
      this.observer.observe(stage);
    }
    disconnectedCallback() {
      this.cleanup?.();
      this.ready = false;
    }
  }
  customElements.define('atlas-timeline-motion', TimelineMotion);
})();
