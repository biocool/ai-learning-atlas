/* Reusable, keyboard-accessible worked-example player for Atlas concept and timeline cards. */
(() => {
  'use strict';
  const tag = 'atlas-worked-examples';
  if (customElements.get(tag)) return;
  const related = {
    'transformer-paper-2017': ['Explore Self-Attention separately', '#/concepts/self-attention'],
    'transformer': ['Explore Self-Attention separately', '#/concepts/self-attention'],
    'recurrent-neural-network': ['See the five LSTM examples', '#/timeline?event=lstm-1997'],
    'lstm-1997': ['Compare a plain RNN', '#/concepts/recurrent-neural-network'],
    'alexnet-imagenet-2012': ['Practice convolution on the CNN card', '#/concepts/convolutional-neural-network'],
    'convolutional-neural-network': ['See AlexNet in the timeline', '#/timeline?event=alexnet-imagenet-2012']
  };
  const make = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const button = (text, fn) => {
    const e = make('button', 'aw-button', text);
    e.type = 'button'; e.addEventListener('click', fn); return e;
  };
  let seq = 0;
  class AtlasWorkedExamples extends HTMLElement {
    connectedCallback() {
      if (this.teardown) return;
      const topic = this.getAttribute('data-topic');
      const examples = window.AtlasWorkedExamples?.[topic];
      if (examples?.length !== 5) return;
      let choice = 0, frame = 0, playing = false, timer, speed = 3600;
      const base = 'atlas-worked-' + (++seq);
      const details = make('details', 'aw-panel');
      const summary = make('summary', 'aw-summary');
      summary.append(make('span', 'aw-summary-title', 'Worked examples'), make('span', 'aw-count', '5 to explore'));
      const box = make('section', 'aw-body');
      box.setAttribute('aria-label', 'Step-by-step teaching examples');
      const intro = make('p', 'aw-intro', 'Choose an example and advance one step at a time, or play through it. Values and sequences are illustrative.');
      const selector = make('select', 'aw-select');
      selector.id = base + '-example';
      const selectorLabel = make('label', 'aw-label', 'Choose an example');
      selectorLabel.htmlFor = selector.id;
      examples.forEach((e, i) => {
        const o = make('option', '', (i + 1) + '. ' + e.title + ' [' + e.kind + ']');
        o.value = String(i); selector.append(o);
      });
      const visualType = examples[0].steps[0].visual?.type;
      const hasVisual = examples.some(item=>item.steps.some(step=>step.visual));
      const zoom = visualType === "resnetZoom" ? window.AtlasResNetZoom?.build() : visualType === "distillation" ? window.AtlasDistillationZoom?.build() : visualType === "batchnorm" ? window.AtlasBatchZoom?.build() : hasVisual ? window.AtlasWeightZoom?.build() : null;
      const stage = make('div', 'aw-stage');
      stage.setAttribute('role', 'status');
      stage.setAttribute('aria-live', 'polite');
      stage.setAttribute('aria-atomic', 'true');
      const eyebrow = make('p', 'aw-eyebrow');
      const title = make('h4', 'aw-step-title');
      const state = make('pre', 'aw-state');
      state.dir = 'auto';
      const note = make('p', 'aw-note');
      stage.append(eyebrow, title, state, note);
      const controls = make('div', 'aw-controls');
      const progress = make('progress', 'aw-progress');
      progress.setAttribute('aria-label', 'Worked example progress');
      const pace = make('select', 'aw-pace');
      pace.setAttribute('aria-label', 'Playback speed');
      for (const [ms, label] of [[2100, 'Fast'], [3600, 'Normal'], [6200, 'Slow']]) {
        const o = make('option', '', label);
        o.value = String(ms); o.selected = ms === speed; pace.append(o);
      }
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const reducedNote = make('p', 'aw-note', 'Reduced motion is on. Use Previous or Next to step through.');
      const playLabel = () => {
        play.textContent = playing ? 'Pause' : frame >= examples[choice].steps.length - 1 ? 'Replay' : 'Play';
      };
      const stop = () => {
        clearTimeout(timer); timer = undefined; playing = false; playLabel();
      };
      const render = () => {
        const e = examples[choice], count = e.steps.length, s = e.steps[frame];
        eyebrow.textContent = e.kind + ' · Step ' + (frame + 1) + ' of ' + count;
        title.textContent = s.label; state.textContent = s.state; note.textContent = s.note;
        zoom?.render(s.visual);
        progress.max = count; progress.value = frame + 1;
        prev.disabled = frame === 0; next.disabled = frame === count - 1;
        playLabel();
      };
      const schedule = () => {
        clearTimeout(timer);
        if (!playing) return;
        timer = setTimeout(() => {
          if (!details.open || document.hidden || this.parentElement?.hidden) { stop(); return; }
          frame += 1; render();
          if (frame === examples[choice].steps.length - 1) stop(); else schedule();
        }, speed);
      };
      const play = button('Play', () => {
        if (playing) { stop(); return; }
        if (reduced.matches || !details.open) return;
        if (frame >= examples[choice].steps.length - 1) frame = 0;
        playing = true; render(); schedule();
      });
      play.classList.add('aw-play');
      const prev = button('Previous', () => { stop(); if (frame > 0) frame--; render(); });
      const next = button('Next', () => { stop(); if (frame < examples[choice].steps.length - 1) frame++; render(); });
      const reset = button('Reset', () => { stop(); frame = 0; render(); });
      selector.addEventListener('change', () => { stop(); choice = Number(selector.value); frame = 0; render(); });
      pace.addEventListener('change', () => { speed = Number(pace.value); schedule(); });
      const updateMotion = () => { if (reduced.matches) stop(); play.hidden = pace.hidden = reduced.matches; reducedNote.hidden = !reduced.matches; };
      const visibility = () => { if (document.hidden) stop(); };
      details.addEventListener('toggle', () => { if (!details.open) stop(); });
      const viewport = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) stop();
      }, {threshold: 0}) : null;
      viewport?.observe(details);
      reduced.addEventListener('change', updateMotion);
      document.addEventListener('visibilitychange', visibility);
      controls.append(play, prev, next, reset, pace);
      box.append(intro, selectorLabel, selector);
      if (zoom) box.append(zoom.fig);
      box.append(stage, controls, progress, reducedNote);
      if (related[topic]) {
        const [label, href] = related[topic];
        const link = make('a', 'aw-link', label); link.href = href; box.append(link);
      }
      details.append(summary, box);
      this.replaceChildren(details);
      this.teardown = () => {
        stop(); viewport?.disconnect();
        reduced.removeEventListener('change', updateMotion);
        document.removeEventListener('visibilitychange', visibility);
      };
      render(); updateMotion();
    }
    disconnectedCallback() { this.teardown?.(); this.teardown = undefined; }
  }
  customElements.define(tag, AtlasWorkedExamples);
})();
