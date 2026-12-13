/* Batch Normalization: five worked, synthetic teaching examples. */
(() => {
  'use strict';
  const epsilon = 1e-5, gamma = 1, beta = 0, weight = 0.5, bias = 1;
  const meanOf = xs => xs.reduce((sum, x) => sum + x, 0) / xs.length;
  function calculate(raw) {
    const mean = meanOf(raw);
    const centered = raw.map(x => x - mean);
    const variance = meanOf(centered.map(x => x * x));
    const bn = centered.map(x => gamma * x / Math.sqrt(variance + epsilon) + beta);
    return {
      raw, mean, centered, variance, bn,
      rawOutput: raw.map(x => weight * x + bias),
      bnOutput: bn.map(x => weight * x + bias),
    };
  }
  const fmt = x => Number(x.toFixed(4)).toString();
  const vec = xs => '[' + xs.map(fmt).join(', ') + ']';
  const specs = [
    {
      title: 'Same shape, ten times the activation scale', kind: 'Numeric',
      batch: ['Example 1', 'Example 2', 'Example 3'],
      a: [10, 20, 30], b: [100, 200, 300],
      input: 'The same three toy examples produce two possible first-layer activation batches.',
      clue: 'Version B multiplies the activations by 10. Predict what will happen to their means and standard deviations.',
      outcome: 'The same downstream weight and bias produce very different raw outputs, but almost identical normalized outputs. Epsilon prevents exact scale invariance.',
    },
    {
      title: 'Normalize a channel for three everyday messages', kind: 'Everyday text',
      batch: ['“Thanks”', '“Thanks, that helps”', '“Thanks, that really helps”'],
      a: [3, 6, 9], b: [5, 8, 11],
      input: 'A fictional text model emits one scalar per message in the chosen channel. These are invented activations, not sentiment labels.',
      clue: 'Version B adds 2 to every activation. Predict what happens after subtracting each batch’s own mean.',
      outcome: 'An additive shift cancels exactly when centering; with unchanged variance, both normalized vectors and both normalized layer outputs coincide.',
    },
    {
      title: 'Compare toy DNA token-count features', kind: 'Biology',
      batch: ['AAAT', 'ACGT', 'CCGC'], sequenceMode:'dna',
      a: [0, 2, 4], b: [0, 4, 8],
      input: 'Three invented four-letter classroom strings. Layer 1 counts G or C tokens; version B doubles that count. No function is assigned to a string.',
      clue: 'AAAT has 0 G/C tokens, ACGT has 2, and CCGC has 4. Which example will be centered at zero?',
      outcome: 'Both batches put the middle example at zero before the linear layer; that example therefore produces exactly the shared downstream bias, 1.',
    },
    {
      title: 'Normalize toy amino-acid token counts', kind: 'Biology',
      batch: ['STST', 'AGST', 'AAAA'], sequenceMode:'protein',
      a: [0, 2, 4], b: [4, 2, 0],
      input: 'Three invented four-letter classroom token strings. Layer 1A counts A/G; layer 1B counts S/T. The labels are symbolic and establish no protein function.',
      clue: 'Each row has four tokens, so B = 4 − A. Predict how this reversal changes the signs after normalization.',
      outcome: 'The same spread is retained but the normalized signs flip. BatchNorm does not undo reversals or force different channels to have the same output.',
    },
    {
      title: 'See why an outlier changes the other rows', kind: 'Applied',
      batch: ['Low reading', 'Middle reading', 'High reading'],
      a: [10, 20, 30], b: [10, 20, 300],
      input: 'The first two readings stay fixed, and only the last activation changes. Treat these as two different training mini-batches.',
      clue: 'Predict whether the unchanged middle reading still normalizes to zero when the last reading jumps.',
      outcome: 'The middle normalized activation changes despite its unchanged raw value. Training uses the whole batch; standard inference uses stored running statistics.',
    },
  ];
  function build(spec) {
    const a = calculate(spec.a), b = calculate(spec.b);
    const step = (phase, label, state, note) => ({
      label, state, note,
      visual: {
        type: 'batchnorm', phase, batch: spec.batch, sequenceMode:spec.sequenceMode, a, b, g: gamma, h: beta,
        weight, bias, epsilon,
      },
    });
    return { title: spec.title, kind: spec.kind, steps: [
      step(0, 'Start with the full network',
        'Toy network: Input → Layer 1 → optional BatchNorm → Layer 2 → Output',
        spec.input),
      step(1, 'Zoom in: hold Layer 2 fixed',
        'Compare L1 → L2 with L1 → BatchNorm → L2. Both use Layer 2: y = 0.5x + 1.',
        'Versions A and B change Layer 1’s activations. Compare each version with and without BatchNorm; Layer 2 never changes.'),
      step(2, 'Pick one channel across the mini-batch',
        'Rows: ' + spec.batch.join(' | ') + '\nChannel activations A ' + vec(a.raw) + ' / B ' + vec(b.raw),
        spec.clue),
      step(3, 'Compare the actual inputs to Layer 2',
        'A: raw ' + vec(a.raw) + '; BN ' + vec(a.bn) +
        ' (mean ' + fmt(a.mean) + ', variance ' + fmt(a.variance) + ').\n' +
        'B: raw ' + vec(b.raw) + '; BN ' + vec(b.bn) +
        ' (mean ' + fmt(b.mean) + ', variance ' + fmt(b.variance) + ').',
        'Use variance = average squared distance from the batch mean, then (x − mean)/√(variance + ε). Here ε = 0.00001, γ = 1, β = 0.'),
      step(4, 'Compare the outputs of Layer 2',
        'A: raw path ' + vec(a.rawOutput) + '; BN path ' + vec(a.bnOutput) +
        '\nB: raw path ' + vec(b.rawOutput) + '; BN path ' + vec(b.bnOutput),
        spec.outcome),
    ] };
  }
  window.AtlasBatchZoom = { ...(window.AtlasBatchZoom || {}), examples: specs.map(build) };
})();

