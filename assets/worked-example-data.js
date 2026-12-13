/* Five worked demonstrations per event or concept. Teaching values are synthetic. */
(()=>{
  "use strict";
  const examples={
  "alexnet-imagenet-2012": [
    {
      "kind": "Numeric",
      "title": "A convolution finds a bright edge",
      "steps": [
        {
          "label": "Pixels",
          "state": "[0 1 3 3]",
          "note": "Treat these as four neighboring pixel intensities."
        },
        {
          "label": "Apply filter",
          "state": "[−1,1] → [1,2,0]",
          "note": "The same sliding filter subtracts the left pixel from the right."
        },
        {
          "label": "Rectify",
          "state": "ReLU([1,2,0]) = [1,2,0]",
          "note": "Negative responses would be set to zero."
        },
        {
          "label": "Pool",
          "state": "max(1,2,0) = 2",
          "note": "The largest edge response survives compression."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "An image of an EXIT sign",
      "steps": [
        {
          "label": "Input",
          "state": "Image shows “EXIT” above a doorway",
          "note": "The model sees pixels, not a typed sentence."
        },
        {
          "label": "Find strokes",
          "state": "Vertical edge = 3; horizontal edge = 2",
          "note": "Toy feature maps respond to different stroke directions."
        },
        {
          "label": "Combine",
          "state": "Sign-shape detector = 3 + 2 = 5",
          "note": "A later unit can combine simple patterns into a shape."
        },
        {
          "label": "Rank labels",
          "state": "Sign 5, doorway 2",
          "note": "This toy classifier recognizes the sign category without reading its text."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "Recognize a leaf edge in a crop",
      "steps": [
        {
          "label": "Leaf pixels",
          "state": "[2,2,7,7]",
          "note": "Four grayscale samples cross a leaf boundary."
        },
        {
          "label": "Slide",
          "state": "[−1,1] → [0,5,0]",
          "note": "The sharp dark-to-light boundary lights up the middle location."
        },
        {
          "label": "Shift the crop",
          "state": "[2,7,7,7] → [5,0,0]",
          "note": "The same feature moves left with the boundary."
        },
        {
          "label": "Pool",
          "state": "Both windows → max 5",
          "note": "Pooling preserves the strongest edge despite this small shift."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Color channels reveal an object patch",
      "steps": [
        {
          "label": "RGB samples",
          "state": "(4,1,1), (1,4,1), (2,2,2)",
          "note": "These are red, green and neutral toy pixels."
        },
        {
          "label": "Mix channels",
          "state": "Filter (1,−1,0) → [3,−3,0]",
          "note": "The filter responds positively to red relative to green."
        },
        {
          "label": "Rectify",
          "state": "[3,0,0]",
          "note": "Only positive red-versus-green evidence is retained."
        },
        {
          "label": "Classify",
          "state": "Three positions collapse to max 3",
          "note": "This is one possible feature, not enough to identify an object alone."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Rank several image guesses",
      "steps": [
        {
          "label": "Logits",
          "state": "Cat 3, dog 2, chair 0",
          "note": "These are unnormalized toy network outputs."
        },
        {
          "label": "Exponentiate",
          "state": "[e³,e²,1] ≈ [20.09,7.39,1]",
          "note": "Softmax turns logits into positive weights."
        },
        {
          "label": "Normalize",
          "state": "[0.705,0.259,0.035] rounded",
          "note": "Divide by their shared sum, about 28.47."
        },
        {
          "label": "Compare rankings",
          "state": "With true label dog: top-1 miss, top-2 hit",
          "note": "Image benchmarks can count a correct label among several guesses."
        }
      ]
    }
  ],
  "dropout-2012": [
    {
      "kind": "Numeric",
      "title": "Turn some units off while training",
      "steps": [
        {
          "label": "Activations",
          "state": "[2,4,6,8], keep probability 0.5",
          "note": "Inverted dropout is used in this toy layer."
        },
        {
          "label": "Sample a mask",
          "state": "[1,0,1,0]",
          "note": "A new random mask can be drawn on a different training pass."
        },
        {
          "label": "Scale survivors",
          "state": "[4,0,12,0]",
          "note": "Multiply by the mask and divide by the keep probability."
        },
        {
          "label": "Evaluate",
          "state": "[2,4,6,8], no mask",
          "note": "At inference there is no random dropout in this convention."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "A reply stays positive without one clue",
      "steps": [
        {
          "label": "Message",
          "state": "“Thanks, that really helped!”",
          "note": "Two toy hidden units track thanks and helpfulness."
        },
        {
          "label": "Full signal",
          "state": "Thanks 3, helpfulness 2",
          "note": "Both clues point toward positive sentiment."
        },
        {
          "label": "Training mask",
          "state": "Drop thanks, keep helpfulness → [0,4] at p = 0.5",
          "note": "A surviving clue can still support the correct label."
        },
        {
          "label": "Next pass",
          "state": "Keep thanks, drop helpfulness → [6,0]",
          "note": "Neither specific hidden unit can be relied on every time."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "Toy leaf classification without one cue",
      "steps": [
        {
          "label": "Features",
          "state": "Leaf shape 6; vein texture 4",
          "note": "Illustrative activations from a harmless leaf image."
        },
        {
          "label": "One training pass",
          "state": "p = 0.5, mask [1,0] → [12,0]",
          "note": "Dropout is applied to hidden activations, not to the plant."
        },
        {
          "label": "Another pass",
          "state": "Mask [0,1] → [0,8]",
          "note": "The model also encounters texture-only evidence."
        },
        {
          "label": "Inference",
          "state": "Use [6,4] together",
          "note": "A classifier may learn less reliance on a single cue."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Why inverted dropout preserves the mean",
      "steps": [
        {
          "label": "Single unit",
          "state": "Activation = 5; keep probability = 0.25",
          "note": "Its value is fixed before the random gate."
        },
        {
          "label": "When it survives",
          "state": "5 / 0.25 = 20",
          "note": "This happens one-quarter of the time."
        },
        {
          "label": "When it drops",
          "state": "0",
          "note": "This happens three-quarters of the time."
        },
        {
          "label": "Average effect",
          "state": "0.25 × 20 + 0.75 × 0 = 5",
          "note": "Expectation is preserved, although individual passes differ."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "A dropped unit gets no direct gradient",
      "steps": [
        {
          "label": "Start",
          "state": "Hidden values [3,7], next-layer weights [2,−1]",
          "note": "Use a scalar output with an upstream derivative of 1."
        },
        {
          "label": "Apply mask",
          "state": "p = 0.5, mask [0,1] → [0,14]",
          "note": "Only the second hidden path connects on this pass."
        },
        {
          "label": "Forward value",
          "state": "2 × 0 − 14 = −14",
          "note": "The first hidden activation contributes nothing."
        },
        {
          "label": "Backward value",
          "state": "Gradient to original hidden values = [0,−2]",
          "note": "Multiplication by mask/p also controls the backward path."
        }
      ]
    }
  ],
  "dnn-acoustic-models-2012": [
    {
      "kind": "Numeric",
      "title": "Turn acoustic scores into state probabilities",
      "steps": [
        {
          "label": "Frame scores",
          "state": "States A, B, C → logits [0,1,2]",
          "note": "The network output describes one frame before decoding."
        },
        {
          "label": "Exponentiate",
          "state": "[1,2.718,7.389]",
          "note": "Exponentials preserve ordering and remove negative weights."
        },
        {
          "label": "Normalize",
          "state": "Sum 11.107 → [0.090,0.245,0.665]",
          "note": "These are approximate softmax probabilities."
        },
        {
          "label": "Pass downstream",
          "state": "Frame favors C, not a complete word",
          "note": "A decoder still considers other frames and state transitions."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "Resolve “night” versus “knight”",
      "steps": [
        {
          "label": "Utterance",
          "state": "“We walked at …”",
          "note": "In ordinary English these two written words sound alike."
        },
        {
          "label": "Acoustic evidence",
          "state": "night 0.5; knight 0.5",
          "note": "A toy acoustic score cannot separate the homophones."
        },
        {
          "label": "Add context",
          "state": "Context weights night 0.9; knight 0.1",
          "note": "A language model supplies separate contextual evidence."
        },
        {
          "label": "Compare paths",
          "state": "0.45 versus 0.05 → night",
          "note": "This toy product illustrates why acoustic and language scores are combined."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "Label a frog-call recording, by analogy",
      "steps": [
        {
          "label": "Audio frames",
          "state": "Energy bands: [6,1], [5,2], [1,1]",
          "note": "Imagine a benign field recording with two measured bands."
        },
        {
          "label": "Frame classifier",
          "state": "Call scores: [0.9,0.8,0.2]",
          "note": "A toy learned acoustic model maps measurements to frame scores."
        },
        {
          "label": "Decode",
          "state": "Call → call → background",
          "note": "A basic decoder selects the coherent segment."
        },
        {
          "label": "Verify",
          "state": "2 labeled call frames and 1 background frame",
          "note": "Recognizing frog calls is an analogy, not a claim about the 2012 speech systems."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Neighboring frames disambiguate a sound",
      "steps": [
        {
          "label": "Current frame",
          "state": "[1,4] is shared by two toy sounds",
          "note": "One spectrum alone leaves an ambiguous feature."
        },
        {
          "label": "Read context A",
          "state": "[1,2] → [1,4] → [1,6]",
          "note": "The high band rises over the window."
        },
        {
          "label": "Read context B",
          "state": "[1,6] → [1,4] → [1,2]",
          "note": "The same center frame occurs during a fall."
        },
        {
          "label": "Compute cue",
          "state": "Last minus first high-band value: +4 versus −4",
          "note": "A multi-frame network can learn to distinguish these patterns."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Decode a sequence, not isolated frames",
      "steps": [
        {
          "label": "Emissions",
          "state": "Frame 1: A .8/B .2; frame 2: A .4/B .6",
          "note": "Independent best decisions would be A then B."
        },
        {
          "label": "Transition preferences",
          "state": "Stay 0.9; change 0.1",
          "note": "Toy transition probabilities favor continuity."
        },
        {
          "label": "Score alternatives",
          "state": "A→A: .8 × .9 × .4 = .288; A→B = .048",
          "note": "The best emission need not give the best sequence."
        },
        {
          "label": "Choose full path",
          "state": "B→B .108; B→A .008; winner A→A",
          "note": "Compare entire path scores, assuming equal starting priors."
        }
      ]
    }
  ],
  "word2vec-2013": [
    {
      "kind": "Numeric",
      "title": "Update a Skip-gram context score",
      "steps": [
        {
          "label": "Start",
          "state": "Center vector [1,0]; context vector [0.2,0.5]",
          "note": "Their dot product is 0.2."
        },
        {
          "label": "Predict",
          "state": "σ(0.2) ≈ 0.550; observed pair y = 1",
          "note": "A positive training pair should get a higher score."
        },
        {
          "label": "Step",
          "state": "With rate 0.1 and center fixed, context update ≈ [0.045,0]",
          "note": "The derivative magnitude is 1 − 0.550 for this positive pair."
        },
        {
          "label": "Re-score",
          "state": "New context ≈ [0.245,0.5]; σ ≈ 0.561",
          "note": "One update made this specific observed pair more likely."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "Predict neighbors around “coffee”",
      "steps": [
        {
          "label": "Read",
          "state": "“we ordered hot coffee today”",
          "note": "Use a symmetric context window of one word."
        },
        {
          "label": "Pick center",
          "state": "coffee → hot, today",
          "note": "Skip-gram makes one positive pair per neighbor."
        },
        {
          "label": "Contrast",
          "state": "coffee–hot: positive; coffee–pencil: sampled negative",
          "note": "The model learns from observed contexts and sampled alternatives."
        },
        {
          "label": "Read embeddings",
          "state": "Across many sentences, similar contexts can bring coffee and tea closer",
          "note": "A single sentence by itself cannot establish reliable similarity."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "Learn nearby words in plant field notes",
      "steps": [
        {
          "label": "Corpus",
          "state": "“red rose blooms”; “white rose blooms”; “white lily blooms”",
          "note": "These are invented botanical descriptions, not molecular sequences."
        },
        {
          "label": "Make pairs",
          "state": "rose→red, blooms, white, blooms; lily→white, blooms",
          "note": "A window of one extracts nearby tokens."
        },
        {
          "label": "Count overlap",
          "state": "rose and lily share 2 distinct context words out of 3",
          "note": "These visible counts motivate why their learned vectors might be close."
        },
        {
          "label": "Interpret",
          "state": "Similar text context ≠ biological ancestry",
          "note": "Word2vec learns usage patterns, not evolutionary relationships."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Use CBOW to predict a missing word",
      "steps": [
        {
          "label": "Sentence",
          "state": "“turn the ___ off”",
          "note": "Use the nearby words “the” and “off” in a toy example."
        },
        {
          "label": "Average",
          "state": "the [1,0], off [0,2] → [0.5,1]",
          "note": "Averaging yields one context representation."
        },
        {
          "label": "Score candidates",
          "state": "light [1,2] → 2.5; book [2,0] → 1",
          "note": "Candidate output vectors are scored by dot product."
        },
        {
          "label": "Pick",
          "state": "light scores above book",
          "note": "CBOW predicts the center from context, reversing Skip-gram's direction."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Compare neighbors by cosine similarity",
      "steps": [
        {
          "label": "Set vectors",
          "state": "tea [2,1], coffee [4,2], notebook [0,1]",
          "note": "These are illustrative learned vectors, not frequency counts."
        },
        {
          "label": "Dot products",
          "state": "tea·coffee = 10; tea·notebook = 1",
          "note": "A dot product reflects direction and vector size together."
        },
        {
          "label": "Normalize",
          "state": "10/(√5 × √20) = 1; 1/(√5 × 1) ≈ .447",
          "note": "Cosine removes the influence of vector length."
        },
        {
          "label": "Rank",
          "state": "coffee before notebook",
          "note": "In the toy space, coffee points in the same direction as tea."
        }
      ]
    }
  ],
  "vae-2013": [
    {
      "kind": "Numeric",
      "title": "Reconstruct a scalar through a sampled latent",
      "steps": [
        {
          "label": "Input",
          "state": "x = 5; encoder predicts μ = 2, σ = 0.5",
          "note": "A VAE encoder predicts a distribution, not one fixed code."
        },
        {
          "label": "Sample",
          "state": "ε = 1 → z = 2 + 0.5 × 1 = 2.5",
          "note": "This is one reparameterized draw."
        },
        {
          "label": "Decode",
          "state": "x̂ = 2z = 5",
          "note": "A toy linear decoder reconstructs the measured value exactly on this draw."
        },
        {
          "label": "Compare another draw",
          "state": "ε = −1 → z = 1.5 → x̂ = 3 → squared error 4",
          "note": "A different draw changes reconstruction quality."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "Summarize the style of short messages",
      "steps": [
        {
          "label": "Input",
          "state": "“Sure thing!”",
          "note": "Imagine a text VAE with one latent coordinate related to formality."
        },
        {
          "label": "Encode",
          "state": "q(z|x) has mean 0.6, standard deviation 0.2",
          "note": "The style coordinate has uncertainty."
        },
        {
          "label": "Sample and decode",
          "state": "ε = −1 → z = 0.4 → decoder suggests “Of course!”",
          "note": "Both texts convey agreement in this illustrative example."
        },
        {
          "label": "Move in latent space",
          "state": "z = −0.8 → decoder suggests “Yep!”",
          "note": "Nearby states can change the output gradually, but no style axis is guaranteed."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "A latent summary of measured leaf shapes",
      "steps": [
        {
          "label": "Measured shape",
          "state": "Length and width standardized as [1.0,0.5]",
          "note": "These are invented measurements from ordinary leaves."
        },
        {
          "label": "Encode",
          "state": "q(z|x): μ = 1, σ = 0.25",
          "note": "One coordinate compresses variation in size or proportions."
        },
        {
          "label": "Decode first draw",
          "state": "z = 1 → [1.0,0.5] using [z,z/2]",
          "note": "This toy decoder ties width to length."
        },
        {
          "label": "Decode second draw",
          "state": "z = 0.75 → [0.75,0.375]",
          "note": "Generated measurements are plausible under the toy decoder, not new organisms."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "See why the prior adds a cost",
      "steps": [
        {
          "label": "Prior",
          "state": "p(z) = N(0,1); q(z|x) = N(1,1)",
          "note": "The variances match but the means do not."
        },
        {
          "label": "Calculate KL",
          "state": "0.5 × (1² + 1 − 1 − log 1) = 0.5 nat",
          "note": "For these normal distributions only the shifted mean adds a cost."
        },
        {
          "label": "Try matching means",
          "state": "q = N(0,1) → KL = 0",
          "note": "Perfect prior agreement is cheaper."
        },
        {
          "label": "Compare losses",
          "state": "Reconstruction 0.2 + KL 0.5 = 0.7; 0.9 + 0 = 0.9",
          "note": "With this simplified objective, zero KL does not automatically win."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Generate a feature without an input",
      "steps": [
        {
          "label": "Start",
          "state": "Prior draws z = −1, 0, +1",
          "note": "Sampling the prior differs from encoding a specific example."
        },
        {
          "label": "Decode",
          "state": "Intensity = 0.5 + 0.2z",
          "note": "A toy decoder maps latent values to shades."
        },
        {
          "label": "Result",
          "state": "0.3, 0.5, 0.7",
          "note": "These sampled points produce a smooth ordered change."
        },
        {
          "label": "Read carefully",
          "state": "No original image was supplied",
          "note": "This is generation, not reconstruction."
        }
      ]
    }
  ],
  "adversarial-examples-2013": [
    {
      "kind": "Numeric",
      "title": "Measure a toy boundary's robustness",
      "steps": [
        {
          "label": "Clean toy class",
          "state": "Square score 0.52, circle score 0.48",
          "note": "An invented, low-margin binary prediction."
        },
        {
          "label": "Test an ordinary perturbation",
          "state": "Preset intensity switch: +0.01",
          "note": "This is a fixed test case, not a search for an attack."
        },
        {
          "label": "Compare output",
          "state": "Square 0.49, circle 0.51",
          "note": "Even a visually minor preset change can flip a brittle toy prediction."
        },
        {
          "label": "Record margin",
          "state": "Clean +.04; perturbed −.02",
          "note": "A signed margin makes the robustness failure visible."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "Check stability under harmless punctuation",
      "steps": [
        {
          "label": "Original",
          "state": "“Thanks, that helped.” → positive 0.80",
          "note": "A toy baseline recognizes the meaning."
        },
        {
          "label": "Fixed variant",
          "state": "“Thanks—that helped!”",
          "note": "The sentiment is the same to a human reader."
        },
        {
          "label": "Compare",
          "state": "Variant positive 0.47, negative 0.53",
          "note": "This shows fragility to natural formatting, not an optimized adversarial example."
        },
        {
          "label": "Improve evaluation",
          "state": "Keep both strings with the same expected label",
          "note": "A regression test can guard against this kind of failure."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "Check leaf photo labels under lighting changes",
      "steps": [
        {
          "label": "Clean input",
          "state": "Toy leaf image → maple 0.70, birch 0.30",
          "note": "This is an invented ordinary plant-photo classifier."
        },
        {
          "label": "Routine variant",
          "state": "Preset brightness readjustment on the same photo",
          "note": "The specimen and its expected label do not change."
        },
        {
          "label": "Compare",
          "state": "Maple 0.49, birch 0.51 after adjustment",
          "note": "A label flip suggests the model used unstable visual cues."
        },
        {
          "label": "Record test",
          "state": "1 unstable prediction across the 2 versions",
          "note": "This is a lighting robustness diagnostic, not a biological modification."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Accuracy can hide a robustness gap",
      "steps": [
        {
          "label": "Baseline",
          "state": "Clean batch: 9 correct out of 10",
          "note": "The test uses invented geometric shapes."
        },
        {
          "label": "Stress test",
          "state": "Same labels; preset compression on every image",
          "note": "A uniform perturbation is applied regardless of prediction."
        },
        {
          "label": "Compare",
          "state": "Compressed batch: 7 correct out of 10",
          "note": "Accuracy is 70%, versus the clean 90%."
        },
        {
          "label": "Report",
          "state": "Robustness gap = 20 percentage points",
          "note": "Track both results; clean accuracy alone misses the regression."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Distinguish detection from confidence",
      "steps": [
        {
          "label": "Toy label",
          "state": "Visible shape is a circle; clean output circle 0.97",
          "note": "The classifier begins accurate and confident."
        },
        {
          "label": "Fixed image variant",
          "state": "Ordinary blur; human label still circle",
          "note": "No adversarial optimization is attempted."
        },
        {
          "label": "Reclassify",
          "state": "Square 0.93, circle 0.07",
          "note": "A wrong output can still be highly confident."
        },
        {
          "label": "Record an action",
          "state": "Send variant into a fixed robustness test suite",
          "note": "Confidence alone cannot substitute for labeled robustness checks."
        }
      ]
    }
  ],
  "gan-2014": [
    {
      "kind": "Numeric",
      "title": "Trace the two loss signals for one minibatch",
      "steps": [
        {
          "label": "Start",
          "state": "Discriminator: D(real) = 0.8, D(fake) = 0.3",
          "note": "D estimates how likely each scalar sample is real."
        },
        {
          "label": "D loss",
          "state": "−ln(0.8) − ln(0.7) ≈ 0.580",
          "note": "The discriminator prefers real high and fake low."
        },
        {
          "label": "G loss",
          "state": "−ln(0.3) ≈ 1.204",
          "note": "The usual non-saturating generator loss rewards higher D(fake)."
        },
        {
          "label": "After a G step",
          "state": "If D(fake) rises to .5, G loss falls to .693",
          "note": "The discriminator stayed fixed while evaluating this generator improvement."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "A critic evaluates synthetic café menu lines",
      "steps": [
        {
          "label": "Real examples",
          "state": "“Oat latte, served over ice”; “Mint tea, brewed fresh”",
          "note": "This is a stylized analogy, not a claim that direct gradients pass through sampled words."
        },
        {
          "label": "Generator attempt",
          "state": "“Latte served latte” → critic score 0.15",
          "note": "The generated line is repetitive."
        },
        {
          "label": "Second attempt",
          "state": "“Oat latte, served chilled” → critic score 0.62",
          "note": "A more plausible phrase gives the hypothetical generator better feedback."
        },
        {
          "label": "Check diversity",
          "state": "Four generated lines, all variations of oat latte",
          "note": "Passing the critic is not the same as covering the whole menu vocabulary."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "Generate illustrative leaf silhouettes",
      "steps": [
        {
          "label": "Real silhouettes",
          "state": "Toy collection: 3 round, 3 pointed",
          "note": "Only images are generated; the specimen is not changed."
        },
        {
          "label": "Generator batch",
          "state": "6 round, 0 pointed",
          "note": "The generator found a silhouette the discriminator often accepts."
        },
        {
          "label": "Compare coverage",
          "state": "Real categories 2; generated categories 1",
          "note": "A plausible-looking output can still miss real variation."
        },
        {
          "label": "Diagnose",
          "state": "This is a toy example of mode collapse",
          "note": "Inspect diversity as well as how realistic individual samples look."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Generator and discriminator take different turns",
      "steps": [
        {
          "label": "Round start",
          "state": "D(real) = .55; D(fake) = .52",
          "note": "The discriminator is barely distinguishing the toy batches."
        },
        {
          "label": "Train D only",
          "state": "D(real) → .75; D(fake) → .30",
          "note": "The generator outputs stay fixed during the discriminator's turn."
        },
        {
          "label": "Train G only",
          "state": "New fake examples get D(fake) → .55",
          "note": "Now hold the discriminator fixed and change generated samples."
        },
        {
          "label": "Compare roles",
          "state": "D separates; G tries to make fakes look real",
          "note": "Alternation creates the adversarial learning signal."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "An accepted sample need not duplicate a real one",
      "steps": [
        {
          "label": "Real intensities",
          "state": "Training samples: [1,2,4,5]",
          "note": "Imagine the discriminator accepts examples that resemble this range."
        },
        {
          "label": "Generated intensity",
          "state": "Latent z = 0.5 → fake value 3",
          "note": "A toy generator outputs a value absent from the training set."
        },
        {
          "label": "Critic feedback",
          "state": "D(fake 3) = 0.68",
          "note": "The generated value can appear consistent with training data without being a duplicate."
        },
        {
          "label": "Caution",
          "state": "Good on this sample does not prove generalization",
          "note": "Test unseen inputs, diversity and memorization separately."
        }
      ]
    }
  ],
  "attention-translation-2014": [
    {
      "kind": "Numeric",
      "title": "Convert scores into a weighted context",
      "steps": [
        {
          "label": "Encoder states",
          "state": "h₁ = 2, h₂ = 5, h₃ = 8",
          "note": "These one-dimensional states stand in for real vectors."
        },
        {
          "label": "Alignment scores",
          "state": "[0,ln 2,ln 3]",
          "note": "Higher scores signal a better match for this output step."
        },
        {
          "label": "Normalize",
          "state": "Softmax = [1/6,2/6,3/6]",
          "note": "Each exponential is divided by their sum, 6."
        },
        {
          "label": "Combine",
          "state": "Context = (2 + 10 + 24)/6 = 6",
          "note": "The context is a mixture, not just the top-weighted state."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "Translate a sentence out of source word order",
      "steps": [
        {
          "label": "Read source",
          "state": "“امروز هوا خوبه” ≈ “today weather is nice”",
          "note": "The encoder stores representations for three source chunks."
        },
        {
          "label": "At “weather”",
          "state": "Weights on today/weather/nice: [.10,.85,.05]",
          "note": "The decoder can emphasize the middle source chunk first."
        },
        {
          "label": "At “nice”",
          "state": "Weights shift to [.05,.10,.85]",
          "note": "The next output step draws mostly on a different source position."
        },
        {
          "label": "At “today”",
          "state": "Weights shift to [.90,.05,.05]",
          "note": "The translation can end with information that appeared first in the source."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "Focus a toy caption on one leaf observation",
      "steps": [
        {
          "label": "Input",
          "state": "Observations [oval, green, serrated]",
          "note": "These are descriptive words, not genetic instructions."
        },
        {
          "label": "Caption step: “green”",
          "state": "Weights [.10,.80,.10]",
          "note": "A hypothetical decoder finds color most useful here."
        },
        {
          "label": "Caption step: “edge”",
          "state": "Weights [.05,.15,.80]",
          "note": "It looks back to serration evidence for the edge phrase."
        },
        {
          "label": "Combine",
          "state": "“green leaf with a serrated edge”",
          "note": "Changing the weights lets different input facts support different output words."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Two decoder steps read the same states differently",
      "steps": [
        {
          "label": "States",
          "state": "h₁ = [1,0], h₂ = [0,2]",
          "note": "The same input representations remain available."
        },
        {
          "label": "First step",
          "state": "Weights [.75,.25] → context [.75,.5]",
          "note": "This step emphasizes the first source state."
        },
        {
          "label": "Second step",
          "state": "Weights [.25,.75] → context [.25,1.5]",
          "note": "This step emphasizes the second state."
        },
        {
          "label": "Contrast",
          "state": "Same encoder output, two different context vectors",
          "note": "This flexibility is what a single fixed summary does not offer."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "Uncertain attention spreads its weight",
      "steps": [
        {
          "label": "States",
          "state": "Values [0,4]",
          "note": "Imagine the first and second source states encode opposing clues."
        },
        {
          "label": "Clear match",
          "state": "Weights [.9,.1] → context 0.4",
          "note": "Most weight stays on the first clue."
        },
        {
          "label": "Tie",
          "state": "Equal alignment scores → weights [.5,.5] → context 2",
          "note": "When the scores tie, neither source gets priority."
        },
        {
          "label": "Interpret",
          "state": "Intermediate context does not mean a new source token",
          "note": "The decoder reads a weighted blend of what is already present."
        }
      ]
    }
  ],
  "seq2seq-2014": [
    {
      "kind": "Numeric",
      "title": "Encode a sequence, then decode its sum",
      "steps": [
        {
          "label": "Read numbers",
          "state": "Input [2,3,4]; hidden sum starts at 0",
          "note": "Use an intentionally tiny hand-built encoder."
        },
        {
          "label": "Update encoder",
          "state": "0 → 2 → 5 → 9",
          "note": "The input positions are consumed one after another."
        },
        {
          "label": "Start decoder",
          "state": "Context 9, initial token <start>",
          "note": "The output stage receives the fixed encoder summary."
        },
        {
          "label": "Generate",
          "state": "<start> → “9” → <end>",
          "note": "A sequence-to-sequence output may be shorter than its input."
        }
      ]
    },
    {
      "kind": "Everyday text",
      "title": "Turn a casual request into a short action",
      "steps": [
        {
          "label": "Input",
          "state": "“Could you call me after six?”",
          "note": "The encoder consumes the whole utterance before decoding."
        },
        {
          "label": "Toy context",
          "state": "Intent = call; timing = after 6",
          "note": "A real model would represent these clues with learned numbers, not named slots."
        },
        {
          "label": "Decode",
          "state": "“Call” → “after” → “six”",
          "note": "Each emitted token helps condition the next one."
        },
        {
          "label": "Stop",
          "state": "<end> → “Call after six”",
          "note": "The decoder learns when to stop instead of matching input length."
        }
      ]
    },
    {
      "kind": "Biology",
      "title": "Summarize a plant-observation sequence",
      "steps": [
        {
          "label": "Input",
          "state": "Day 1: seed; day 3: sprout; day 6: leaves",
          "note": "These are illustrative garden notes, not an intervention."
        },
        {
          "label": "Encode",
          "state": "Read three observations → last-stage summary: leaves",
          "note": "A toy summary retains the broad progression and last observation."
        },
        {
          "label": "Decode",
          "state": "“The” → “seedling” → “has” → “leaves”",
          "note": "The decoder produces a shorter natural-language summary."
        },
        {
          "label": "Check limits",
          "state": "Day-by-day timestamps are not present in the output",
          "note": "Compression is useful when the task does not need every detail."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "See a collision in an oversimplified encoder",
      "steps": [
        {
          "label": "Two inputs",
          "state": "A = [2,4]; B = [3,3]",
          "note": "Suppose the encoder stores only the sum."
        },
        {
          "label": "Compress",
          "state": "A → 6; B → 6",
          "note": "This hand-built encoder loses the distinction."
        },
        {
          "label": "Decode requested maximum",
          "state": "Correct answers: A → 4; B → 3",
          "note": "The decoder receives exactly the same context for both cases."
        },
        {
          "label": "Conclude",
          "state": "One fixed code cannot give both different outputs here",
          "note": "This is an example of a bottleneck, not a proof that all encoders fail."
        }
      ]
    },
    {
      "kind": "Applied",
      "title": "An early decoder choice shapes what follows",
      "steps": [
        {
          "label": "Context",
          "state": "Request concerns a meeting time",
          "note": "The source message is already compressed into one state."
        },
        {
          "label": "First output",
          "state": "Toy first-token probabilities: “Move” .6; “Keep” .4",
          "note": "The greedy decoder commits to “Move.”"
        },
        {
          "label": "Next output",
          "state": "After “Move”: “it” .8; “tomorrow” .2",
          "note": "The next distribution depends on the chosen token."
        },
        {
          "label": "Finish",
          "state": "“Move” → “it” → “to” → “Friday” → <end>",
          "note": "The emitted sequence has its own length and ordering."
        }
      ]
    }
  ],
  "adam-optimizer-2014": [
    {
      "title": "First step: one gradient scale or two?",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Start with two weights",
          "state": "Weights = [1, 1]; same mini-batch gradients g = [4, 1]; learning rate = .01.",
          "note": "Keep the starting weights and gradient identical for both optimizers."
        },
        {
          "label": "Plain SGD",
          "state": "Updates: −.01 × [4, 1] = [−.04, −.01].",
          "note": "SGD applies the same learning-rate multiplier to both gradients."
        },
        {
          "label": "Adam",
          "state": "First-step corrected m̂ = [4, 1]; √v̂ = [4, 1]. Updates ≈ −.01 × [4/4, 1/1].",
          "note": "Starting from zero moments, bias correction removes their initial shrinkage. A tiny ε is ignored in this rounding."
        },
        {
          "label": "Compare",
          "state": "SGD weights → [.96, .99]. Adam weights → approximately [.99, .99].",
          "note": "The first Adam step normalizes the two gradient magnitudes. After more steps the histories can differ."
        }
      ]
    },
    {
      "title": "Rank an everyday reply",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read the practice reply",
          "state": "Reply: “Sounds good, thanks!” Starting score weight = .30.",
          "note": "Treat a negative training gradient as a signal to raise the weight; this is a toy score."
        },
        {
          "label": "Score the same mini-batch",
          "state": "Gradient of loss = −.4; learning rate = .02 for both methods.",
          "note": "Predict which update has larger magnitude before you continue."
        },
        {
          "label": "Plain SGD",
          "state": "w = .30 − .02 × (−.4) = .308.",
          "note": "Only the current gradient determines this update."
        },
        {
          "label": "Adam",
          "state": "First-step m̂ = −.4; √v̂ = .4. w ≈ .30 − .02 × (−.4/.4) = .32.",
          "note": "The first Adam update uses the normalized scale. This says nothing about which reply ranker generalizes better."
        }
      ]
    },
    {
      "title": "Fit a toy clover-height model",
      "kind": "Biology",
      "steps": [
        {
          "label": "Set up a plant measurement example",
          "state": "Toy clover heights: 3 cm and 7 cm. Model weights [slope, intercept] = [.5, .5].",
          "note": "Numbers are invented for teaching, not biological findings."
        },
        {
          "label": "Share one gradient",
          "state": "Illustrative mini-batch gradient [20, 2]; learning rate .01.",
          "note": "The feature's gradient is ten times larger than the intercept gradient."
        },
        {
          "label": "Plain SGD",
          "state": "New weights = [.5−.2, .5−.02] = [.30, .48].",
          "note": "The unequal gradients directly produce unequal moves."
        },
        {
          "label": "Adam",
          "state": "First-step m̂ = [20, 2], √v̂ = [20, 2]; new weights ≈ [.49, .49].",
          "note": "Equal first-step magnitudes illustrate scale normalization, not which fitted model is better."
        }
      ]
    },
    {
      "title": "When the next gradient flips sign",
      "kind": "Applied",
      "steps": [
        {
          "label": "Set the comparison",
          "state": "Start θ = 1. Fixed toy gradients g₁ = 2, g₂ = −1; η = .1; Adam β₁ = β₂ = .5.",
          "note": "The two algorithms receive the same illustrative gradients, regardless of their weights. The β values are chosen for easy arithmetic."
        },
        {
          "label": "First step",
          "state": "SGD θ₁ = .8. Adam m₁=1, v₁=2; corrected m̂₁=2, √v̂₁=2; θ₁≈.9.",
          "note": "Both steps move down, with different magnitudes."
        },
        {
          "label": "Second step with plain SGD",
          "state": "θ₂ = .8 − .1 × (−1) = .9.",
          "note": "SGD follows the newest gradient immediately and moves back up."
        },
        {
          "label": "Second step with Adam",
          "state": "m₂=.5×1+.5×(−1)=0. Corrected m̂₂=0, v̂₂=2, so Adam stays at θ≈.9.",
          "note": "Its rolling direction cancels in this toy case. Same final weight here, different route."
        }
      ]
    },
    {
      "title": "See what epsilon changes",
      "kind": "Applied",
      "steps": [
        {
          "label": "A tiny gradient",
          "state": "Start θ=1; first gradient = 10⁻⁸; η=.1; Adam ε=10⁻⁸.",
          "note": "Epsilon is a small denominator term in Adam, not an SGD setting."
        },
        {
          "label": "Plain SGD",
          "state": "θ = 1 − .1×10⁻⁸ = .999999999.",
          "note": "The absolute change is one billionth."
        },
        {
          "label": "Adam scale",
          "state": "First-step m̂=10⁻⁸; v̂=10⁻¹⁶; √v̂+ε=2×10⁻⁸.",
          "note": "Here ε is as large as the square-root term, so it materially affects the result."
        },
        {
          "label": "Compare",
          "state": "Adam θ = 1 − .1×(1/2) = .95, versus SGD θ = .999999999.",
          "note": "This intentionally extreme first step is a teaching contrast, not a recommendation about optimizer or learning rate."
        }
      ]
    }
  ],
  "hidden-technical-debt-2015": [
    {
      "title": "Minutes silently turn into seconds",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Define",
          "state": "Training sends wait_minutes=2",
          "note": "The model scores 10−wait_minutes."
        },
        {
          "label": "Change",
          "state": "New producer sends wait=120 seconds",
          "note": "The key changed meaning, not its numeric type."
        },
        {
          "label": "Break",
          "state": "Old scorer computes 10−120=−110",
          "note": "No type error occurs, but the score is wrong."
        },
        {
          "label": "Contain",
          "state": "Convert 120/60=2; score returns to 8",
          "note": "Require an explicit unit in the interface and test it."
        }
      ]
    },
    {
      "title": "The inbox label that moved",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Start",
          "state": "Old labels: “refund”, “billing”, “shipping”",
          "note": "The tagger’s downstream router relies on literal label strings."
        },
        {
          "label": "Rename",
          "state": "Tagger sends “payments” instead of “billing”",
          "note": "The model works in its own test because its vocabulary was updated there."
        },
        {
          "label": "Observe",
          "state": "“My card was charged twice” → default queue",
          "note": "The consumer’s old label lookup silently misses."
        },
        {
          "label": "Repair",
          "state": "Publish old/new mapping; test message routes to billing queue",
          "note": "Version the labels instead of letting one producer silently break another."
        }
      ]
    },
    {
      "title": "Two meanings of a leaf-count zero",
      "kind": "Biology",
      "steps": [
        {
          "label": "Collect",
          "state": "Plant tray A: 0 leaves; tray B: unobserved",
          "note": "Zero and missing are different events."
        },
        {
          "label": "Flatten",
          "state": "Both records become 0",
          "note": "A spreadsheet export collapses the distinction."
        },
        {
          "label": "Estimate",
          "state": "[4,0,0] mean=1.33",
          "note": "Treating the missing tray as a measured zero biases the mean."
        },
        {
          "label": "Distinguish",
          "state": "[4,0,null] observed mean=2",
          "note": "Store missing separately and check coverage alongside counts."
        }
      ]
    },
    {
      "title": "Feedback shrinks a catalog model’s view",
      "kind": "Applied",
      "steps": [
        {
          "label": "Baseline",
          "state": "200 equally exposed items: 100 red and 100 blue",
          "note": "Click logs originally include both colors."
        },
        {
          "label": "Deploy",
          "state": "Next page shows 90 red, 10 blue",
          "note": "A recommender decides what can receive feedback."
        },
        {
          "label": "Read logs",
          "state": "18 red clicks, 2 blue clicks; each 20% of exposures",
          "note": "Raw clicks hide the exposure difference."
        },
        {
          "label": "Monitor",
          "state": "Track impressions and hold out randomly ordered slots",
          "note": "Future training should not infer preference from 18 vs 2 alone."
        }
      ]
    },
    {
      "title": "One extra feature, three owners",
      "kind": "Applied",
      "steps": [
        {
          "label": "Add",
          "state": "Holiday flag enters score at weight +3",
          "note": "The prototype reads the flag from a calendar table."
        },
        {
          "label": "Trace",
          "state": "Checkout, staffing and a dashboard all consume the resulting score",
          "note": "Three teams now depend on an implicit data contract."
        },
        {
          "label": "Fail",
          "state": "Missing holiday flag defaults to 0; score slips from 8 to 5",
          "note": "The hard-coded default hides the source outage."
        },
        {
          "label": "Contain",
          "state": "Alert on missing flags; log the source; document all three consumers",
          "note": "Measure and own dependencies rather than adding another invisible shortcut."
        }
      ]
    }
  ],
  "batch-normalization-2015": [
    {
      "title": "Normalize a three-value batch",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Batch",
          "state": "x=[1,3,5]",
          "note": "Use one activation channel and the population variance for this demo."
        },
        {
          "label": "Mean",
          "state": "μ=3; deviations=[−2,0,2]",
          "note": "Center the activation values."
        },
        {
          "label": "Scale",
          "state": "variance=8/3; z≈[−1.225,0,1.225]",
          "note": "Divide by the square root of variance plus a small ε."
        },
        {
          "label": "Restore freedom",
          "state": "γ=2; β=1; y≈[−1.449,1,3.449]",
          "note": "The learned affine transform need not retain zero mean or unit variance."
        }
      ]
    },
    {
      "title": "A word’s learned activation changes with its batch",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Token context",
          "state": "Toy scalar responses: “hello”=2, “hey”=4",
          "note": "These are hidden activations, not token IDs."
        },
        {
          "label": "Normalize batch A",
          "state": "μ=3; σ=1; z(“hey”)=1",
          "note": "For this demo use γ=1, β=0 and negligible ε."
        },
        {
          "label": "Swap companion",
          "state": "“regards”=8, “hey”=4; μ=6; σ=2",
          "note": "Only the companion example has changed."
        },
        {
          "label": "Compare",
          "state": "z(“hey”)=−1 in training batch B",
          "note": "At inference the layer uses stored statistics, not this pairing."
        }
      ]
    },
    {
      "title": "Standardize a leaf-size channel",
      "kind": "Biology",
      "steps": [
        {
          "label": "Observe",
          "state": "Toy leaf feature values [2,2,6,6]",
          "note": "A plant-image network produced these activations for one hidden channel."
        },
        {
          "label": "Center",
          "state": "Mean=4; deviations=[−2,−2,2,2]",
          "note": "Compare observations along the same channel."
        },
        {
          "label": "Normalize",
          "state": "Variance=4; z≈[−1,−1,1,1]",
          "note": "No species labels are needed for this transform."
        },
        {
          "label": "Shift",
          "state": "γ=.5, β=3; y≈[2.5,2.5,3.5,3.5]",
          "note": "The layer can learn where the normalized signals should sit."
        }
      ]
    },
    {
      "title": "Training statistics versus inference",
      "kind": "Applied",
      "steps": [
        {
          "label": "Train",
          "state": "Running mean=4; running variance=4",
          "note": "Assume these values have already been estimated during training."
        },
        {
          "label": "Score singly",
          "state": "One test activation x=8",
          "note": "A single serving should not recompute training statistics from itself."
        },
        {
          "label": "Compute",
          "state": "z≈(8−4)/2=2",
          "note": "Use the stored mean and variance at inference."
        },
        {
          "label": "Read",
          "state": "γ=1.5, β=−1; y≈2",
          "note": "Another request in the batch does not change this result at inference."
        }
      ]
    },
    {
      "title": "Why epsilon matters",
      "kind": "Applied",
      "steps": [
        {
          "label": "Observe",
          "state": "One batch has [7,7,7]",
          "note": "Every activation in the demonstration channel is identical."
        },
        {
          "label": "Compute",
          "state": "μ=7; variance=0",
          "note": "An unguarded division by the standard deviation is undefined."
        },
        {
          "label": "Guard",
          "state": "(x−7)/√(0+ε)=0 for ε>0",
          "note": "The small constant prevents division by zero."
        },
        {
          "label": "Shift",
          "state": "Each output equals β; e.g., y=[.2,.2,.2]",
          "note": "Normalization does not invent differences when a batch has none."
        }
      ]
    }
  ],
  "dqn-atari-2015": [
    {
      "title": "Build a one-step Bellman target",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Observe",
          "state": "r=1; γ=.9; nonterminal; Q target(next)=[2,4]",
          "note": "The action came from an earlier state."
        },
        {
          "label": "Bootstrap",
          "state": "y=1+.9×4=4.6",
          "note": "The target network estimates the best next action’s value."
        },
        {
          "label": "Compare",
          "state": "Online Q(current, chosen action)=3; error=1.6",
          "note": "Train only against the chosen action’s target for this sample."
        },
        {
          "label": "Reduce error",
          "state": "For an illustrative direct half-step: 3→3.8",
          "note": "A real DQN moves shared network parameters, not a table cell."
        }
      ]
    },
    {
      "title": "Choose a reply in a toy scheduling game",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read state",
          "state": "“Can we meet at noon?”; calendar: noon busy",
          "note": "Text can be encoded as a state instead of pixels here."
        },
        {
          "label": "Compare actions",
          "state": "Q(“accept”)=−1; Q(“offer 2 PM”)=2",
          "note": "These are estimated cumulative rewards, not probabilities."
        },
        {
          "label": "Act",
          "state": "Offer 2 PM; response “That works” gives +3 and ends episode",
          "note": "A terminal event has no next-state value."
        },
        {
          "label": "Learn",
          "state": "Target=3; old estimate=2; error=1",
          "note": "This is an illustrative game, not a claim about Atari or language models."
        }
      ]
    },
    {
      "title": "Replay a plant-photography simulator",
      "kind": "Biology",
      "steps": [
        {
          "label": "Simulate",
          "state": "State: pot at left; actions: pan left/right; toy rewards: center +2, off-center −1",
          "note": "The agent moves a virtual camera, not an organism."
        },
        {
          "label": "Record",
          "state": "Buffer: (left,pan left,+2,center), (right,pan left,−1,far right)",
          "note": "Save state, action, reward and next state."
        },
        {
          "label": "Sample",
          "state": "Draw the first tuple; center marks the episode terminal",
          "note": "Replay decouples a training sample from the current camera frame."
        },
        {
          "label": "Target",
          "state": "Q objective for chosen action: y=2",
          "note": "A terminal transition ignores future estimates."
        }
      ]
    },
    {
      "title": "Exploration even when the winner is obvious",
      "kind": "Applied",
      "steps": [
        {
          "label": "Read",
          "state": "Actions L/R; Q=[4,1]; ε=.2",
          "note": "Most moves use the best estimate, but not all."
        },
        {
          "label": "Coin",
          "state": "A uniform random draw .10 falls below ε",
          "note": "Enter the exploration branch."
        },
        {
          "label": "Sample",
          "state": "Uniform exploratory action is R this time",
          "note": "Uniform exploration could also pick L."
        },
        {
          "label": "Count",
          "state": "P(L)=.8+.2/2=.9; P(R)=.1",
          "note": "Exploration supplies examples from actions the model would seldom choose."
        }
      ]
    },
    {
      "title": "Keep the target network stable briefly",
      "kind": "Applied",
      "steps": [
        {
          "label": "Observe",
          "state": "r=0; γ=.9; a nonterminal transition",
          "note": "Compare one state across learning updates."
        },
        {
          "label": "Freeze",
          "state": "Target-network max next value=5; y=4.5",
          "note": "Online network can change while the target is frozen."
        },
        {
          "label": "Train",
          "state": "Online next max changes from 5 to 8; y remains 4.5",
          "note": "This limits feedback from constantly moving targets."
        },
        {
          "label": "Sync",
          "state": "After a hard copy, next max=8; new y=7.2",
          "note": "The target catches up at the sync point."
        }
      ]
    }
  ],
  "distillation-2015": [
    {
      "title": "What the runner-up class teaches",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Read",
          "state": "Teacher soft distribution=[.7,.25,.05]; hard label=[1,0,0]",
          "note": "The teacher ranks the two non-winning classes."
        },
        {
          "label": "Predict",
          "state": "Student A=[.7,.25,.05]; B=[.7,.05,.25]",
          "note": "Both put .7 on the correct class."
        },
        {
          "label": "Score hard",
          "state": "Both losses=−ln(.7)≈.357",
          "note": "The hard label ignores how the remaining mass is divided."
        },
        {
          "label": "Score soft",
          "state": "Teacher cross-entropy: A≈.746, B≈1.068",
          "note": "Matching the teacher’s alternatives distinguishes the students."
        }
      ]
    },
    {
      "title": "Teach a compact support-intent model",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read",
          "state": "“I was billed twice this month.”",
          "note": "The teacher has three intent categories."
        },
        {
          "label": "Teach",
          "state": "Teacher: billing .77; refund .20; shipping .03",
          "note": "The related refund interpretation gets real probability."
        },
        {
          "label": "Compare",
          "state": "Student: billing .75; refund .05; shipping .20",
          "note": "Its top answer is right but alternative priorities are wrong."
        },
        {
          "label": "Adjust",
          "state": "Distillation pushes refund above shipping on similar messages",
          "note": "The teacher signal reveals the mismatch without a second manual label."
        }
      ]
    },
    {
      "title": "Distill a leaf photo classifier",
      "kind": "Biology",
      "steps": [
        {
          "label": "Specify",
          "state": "Toy labels: maple, sycamore, clover",
          "note": "These are harmless, invented outputs for plant photos."
        },
        {
          "label": "Read",
          "state": "Large teacher assigns [.58,.40,.02]",
          "note": "Maple and sycamore are competing candidate labels on this photo."
        },
        {
          "label": "Transfer",
          "state": "Compact student learns from this vector rather than only “maple”",
          "note": "The soft target preserves uncertainty over the plausible alternative."
        },
        {
          "label": "Test",
          "state": "Record labeled validation accuracy and compare with teacher and hard-label baseline",
          "note": "The teacher’s errors also transfer unless checked."
        }
      ]
    },
    {
      "title": "Soften two logits with temperature",
      "kind": "Applied",
      "steps": [
        {
          "label": "Assign",
          "state": "Teacher logits=[2,0]",
          "note": "The larger logit should remain preferred."
        },
        {
          "label": "At T=1",
          "state": "softmax([2,0])≈[.881,.119]",
          "note": "The normal distribution is relatively sharp."
        },
        {
          "label": "At T=2",
          "state": "softmax([1,0])≈[.731,.269]",
          "note": "Divide logits by temperature before applying softmax."
        },
        {
          "label": "Compare",
          "state": "The second class goes from .119 to .269",
          "note": "During training, teacher and student can use the same raised temperature to compare distributions."
        }
      ]
    },
    {
      "title": "Blend labels and teacher targets",
      "kind": "Applied",
      "steps": [
        {
          "label": "Set",
          "state": "Hard-label loss=.6; teacher matching loss=.2",
          "note": "Suppose any temperature scaling is already accounted for."
        },
        {
          "label": "Choose mix",
          "state": "Weight hard loss .75; teacher loss .25",
          "note": "Pick a deliberate balance between labels and teacher."
        },
        {
          "label": "Calculate",
          "state": ".75×.6+.25×.2=.50",
          "note": "The training signal includes both objectives."
        },
        {
          "label": "Check alternatives",
          "state": "All-hard loss=.60; equal blend=.40",
          "note": "Loss values depend on weighting and should be compared using a fixed objective."
        }
      ]
    }
  ],
  "diffusion-models-2015": [
    {
      "title": "A forward Gaussian transition by hand",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Start",
          "state": "Clean scalar x₀=1; sampled noise ε=.5",
          "note": "Use a toy Gaussian forward process with known coefficients."
        },
        {
          "label": "Choose level",
          "state": "Retention ᾱ=.64; √ᾱ=.8; √(1−ᾱ)=.6",
          "note": "The two squared coefficients sum to one."
        },
        {
          "label": "Mix",
          "state": "xₜ=.8×1+.6×.5=1.1",
          "note": "A particular sample can become larger even though the process adds uncertainty."
        },
        {
          "label": "Invert with known noise",
          "state": "(1.1−.6×.5)/.8=1",
          "note": "For generation the actual noise is unknown and a model learns the reverse process."
        }
      ]
    },
    {
      "title": "A discrete corruption analogy for a chat message",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read",
          "state": "“Meet me after lunch”",
          "note": "Here masks illustrate corruption; these are not the Gaussian image transitions used in the original paper."
        },
        {
          "label": "Corrupt",
          "state": "“Meet [MASK] after [MASK]”",
          "note": "Two words are hidden from the toy restorer."
        },
        {
          "label": "Partially restore",
          "state": "“Meet me after [MASK]”",
          "note": "Use context to narrow the possibilities without assuming certainty."
        },
        {
          "label": "Compare",
          "state": "“lunch” and “work” are both plausible",
          "note": "A learned reverse process can sample plausible outputs rather than know the original."
        }
      ]
    },
    {
      "title": "Make a blurred toy plant sensor noisier",
      "kind": "Biology",
      "steps": [
        {
          "label": "Observe",
          "state": "Harmless clover light sensor reading x₀=.6",
          "note": "This is a scalar signal, not a DNA or protein sequence."
        },
        {
          "label": "Noise",
          "state": "At ᾱ=.36, let ε=−.25",
          "note": "Signal weight .6; noise weight .8."
        },
        {
          "label": "Mix",
          "state": "xₜ=.6×.6+.8×(−.25)=.16",
          "note": "This deliberately seeded sample hides much of the signal."
        },
        {
          "label": "Check",
          "state": "With exact ε, x̂₀=(.16+.20)/.6=.6",
          "note": "With a learned noise estimate the reconstruction is approximate."
        }
      ]
    },
    {
      "title": "Two corruption steps versus one",
      "kind": "Applied",
      "steps": [
        {
          "label": "Start",
          "state": "x₀=2; each step multiplies old value by .8 and adds .6ε",
          "note": "Use independently sampled Gaussian ε at each step."
        },
        {
          "label": "Step one",
          "state": "ε₁=1; x₁=.8×2+.6=2.2",
          "note": "Retention and noise combine."
        },
        {
          "label": "Step two",
          "state": "ε₂=−1; x₂=.8×2.2−.6=1.16",
          "note": "The second noise draw is independent of the first."
        },
        {
          "label": "Expand",
          "state": "x₂=.64x₀+.48ε₁+.6ε₂=1.16",
          "note": "The combined independent noise variance is .48²+.6²=.5904."
        }
      ]
    },
    {
      "title": "Why one noisy measurement has many clean explanations",
      "kind": "Applied",
      "steps": [
        {
          "label": "Observe",
          "state": "xₜ=.5 under xₜ=.8x₀+.6ε",
          "note": "One noisy reading is given."
        },
        {
          "label": "Case A",
          "state": "x₀=1; ε=−.5 gives .5",
          "note": "One pair is compatible."
        },
        {
          "label": "Case B",
          "state": "x₀=.25; ε=.5 gives .5",
          "note": "A different clean value is also compatible."
        },
        {
          "label": "Interpret",
          "state": "Use the data distribution to decide which histories are more plausible",
          "note": "Reverse inference is not deterministic arithmetic without information about the noise or prior."
        }
      ]
    }
  ],
  "resnet-2015": [
    {
      "title": "Add a small correction instead of remapping everything",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Start",
          "state": "x=[3,−1]",
          "note": "Assume the input and output dimensions match."
        },
        {
          "label": "Compute branch",
          "state": "F(x)=[.2,.5]",
          "note": "The learned branch predicts a change to the input."
        },
        {
          "label": "Add shortcut",
          "state": "y=x+F(x)=[3.2,−.5]",
          "note": "This is the block output before any following activation."
        },
        {
          "label": "Disable branch",
          "state": "If F(x)=[0,0], y=x",
          "note": "The shortcut gives the block an identity route."
        }
      ]
    },
    {
      "title": "Keep the sentence, change a small representation",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read",
          "state": "“See you at noon.”; toy hidden vector [2,1]",
          "note": "These are latent features, not literal word coordinates."
        },
        {
          "label": "Branch",
          "state": "For “noon,” contextual correction F(x)=[0,.8]",
          "note": "A residual block can modify one feature more than another."
        },
        {
          "label": "Add",
          "state": "[2,1]+[0,.8]=[2,1.8]",
          "note": "The block carries old features forward while adding a new signal."
        },
        {
          "label": "Interpret",
          "state": "The sentence text itself is unchanged",
          "note": "This is analogous to a residual block used on a text representation, not the original image model."
        }
      ]
    },
    {
      "title": "Preserve a leaf-image feature through depth",
      "kind": "Biology",
      "steps": [
        {
          "label": "Read",
          "state": "Toy leaf-image hidden features x=[.7,.2]",
          "note": "The numbers are activations, not physical measurements."
        },
        {
          "label": "Calculate",
          "state": "A feature-processing branch outputs [−.1,.4]",
          "note": "One response is reduced while another is emphasized."
        },
        {
          "label": "Merge",
          "state": "y=[.6,.6]",
          "note": "The skip route supplies the prior vector in the addition."
        },
        {
          "label": "Compare",
          "state": "A zero branch would keep [.7,.2] exactly",
          "note": "A deep model can retain a feature without rebuilding it in every branch."
        }
      ]
    },
    {
      "title": "Match dimensions before addition",
      "kind": "Applied",
      "steps": [
        {
          "label": "Start",
          "state": "Input x=[2,1]; branch returns three values [.5,−.5,3]",
          "note": "Two- and three-component vectors cannot be added directly."
        },
        {
          "label": "Project",
          "state": "A learned shortcut P maps [2,1]→[2,1,0] in this toy case",
          "note": "Projection gives both paths compatible shapes."
        },
        {
          "label": "Add",
          "state": "[2,1,0]+[.5,−.5,3]=[2.5,.5,3]",
          "note": "The merge is still an addition."
        },
        {
          "label": "Check",
          "state": "When dimensions already match, identity may be enough",
          "note": "A projection is not required merely because the network is deep."
        }
      ]
    },
    {
      "title": "Trace a gradient across the skip",
      "kind": "Applied",
      "steps": [
        {
          "label": "Set",
          "state": "Scalar residual F(x)=.1x, so y=x+.1x",
          "note": "Use a simple differentiable branch."
        },
        {
          "label": "Differentiate",
          "state": "dy/dx=1+.1=1.1",
          "note": "The shortcut contributes the 1 term."
        },
        {
          "label": "Backpropagate",
          "state": "If dL/dy=2, dL/dx=2.2",
          "note": "Multiply by the total derivative."
        },
        {
          "label": "Compare",
          "state": "Without shortcut, y=.1x gives dL/dx=.2",
          "note": "This illustrates a helpful direct path, not a claim that all residual gradients are stable."
        }
      ]
    }
  ],
  "alphago-2016": [
    {
      "title": "Update a move’s average value",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Start",
          "state": "From a fixed player’s view, move A has prior .65 and visits N=2 with utilities +1,−1",
          "note": "Policy prior and observed utility are different quantities."
        },
        {
          "label": "Average",
          "state": "Q(A)=0/2=0",
          "note": "Initial visits gave conflicting results."
        },
        {
          "label": "Simulate again",
          "state": "Third value from the same player’s view is +.6",
          "note": "This is a toy leaf evaluation."
        },
        {
          "label": "Back up",
          "state": "N=3; Q(A)=.6/3=.2",
          "note": "Update the tree statistics; real search tracks perspective and exploration."
        }
      ]
    },
    {
      "title": "Explore replies in a tiny planning game",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read",
          "state": "“Coffee today?”; choose “lunch” or “after work”",
          "note": "This is an analogy for a decision tree, not a Go or chat system."
        },
        {
          "label": "Seed",
          "state": "Action priors: lunch .70, after work .30",
          "note": "A policy can tell the search where to look first."
        },
        {
          "label": "Look ahead",
          "state": "Lunch collides with meeting; after work gets yes",
          "note": "A simulated outcome can overturn the policy’s first guess."
        },
        {
          "label": "Decide",
          "state": "After-work branch is better under this toy reward",
          "note": "Search and learned preferences serve different purposes."
        }
      ]
    },
    {
      "title": "Choose a route for a camera in a garden maze",
      "kind": "Biology",
      "steps": [
        {
          "label": "Build",
          "state": "A toy virtual greenhouse has left/right routes to photograph a clover",
          "note": "This is a harmless search analogy, not an animal intervention."
        },
        {
          "label": "Seed",
          "state": "Prior favors left .60 over right .40",
          "note": "Warehouse-style heuristics can favor one direction."
        },
        {
          "label": "Simulate",
          "state": "Left reaches a false marker; outcomes −1,0. Right finds the clover; outcomes +1,+1",
          "note": "Keep all values from the camera planner’s perspective."
        },
        {
          "label": "Compare",
          "state": "Q(left)=−.5; Q(right)=1",
          "note": "Search plus outcome estimates can override the initial ranking."
        }
      ]
    },
    {
      "title": "Change perspective between two Go turns",
      "kind": "Applied",
      "steps": [
        {
          "label": "Start",
          "state": "A hypothetical leaf gives a 0.8 chance of Black winning",
          "note": "Assume the model reports probabilities and ignore draws for this toy case."
        },
        {
          "label": "Read as Black",
          "state": "Value=.8",
          "note": "Black sees the leaf as favorable."
        },
        {
          "label": "Read as White",
          "state": "Value=1−.8=.2",
          "note": "White sees it as unfavorable."
        },
        {
          "label": "Back up consistently",
          "state": "Use one fixed player’s values or explicitly switch on alternating turns",
          "note": "A planner must not maximize Black’s wins for White."
        }
      ]
    },
    {
      "title": "Mix a rollout result with a leaf estimate",
      "kind": "Applied",
      "steps": [
        {
          "label": "Evaluate",
          "state": "A leaf value model estimates a win chance of .70",
          "note": "Use the same player’s perspective throughout."
        },
        {
          "label": "Roll out",
          "state": "Toy hypothetical finished game returns a loss, scored 0",
          "note": "A single rollout can be noisy."
        },
        {
          "label": "Mix",
          "state": "With equal toy weights: .5×.70+.5×0=.35",
          "note": "Early AlphaGo combined a value estimate and rollout information; the arithmetic is illustrative."
        },
        {
          "label": "Back up",
          "state": "Record .35 for this simulation’s path",
          "note": "As visits accumulate, the tree updates averages instead of treating this result as certain."
        }
      ]
    }
  ],
  "self-attention": [
    {
      "title": "From Q, K, and V to an exact weighted sum",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Pick one query",
          "state": "Same sequence: [A, B, C]\nQuery for B: q = [2 ln 2, 0, 0, 0]\nKey dimension dₖ = 4",
          "note": "Each query, key, and value is a projection of a token from the same sequence. Here we compute only B’s output row."
        },
        {
          "label": "Compute three dot products",
          "state": "Keys A/B/C: [0,0,0,0], [1,0,0,0], [2,0,0,0]\nq·Kᵀ = [0, 2 ln 2, 4 ln 2]",
          "note": "A dot product measures compatibility in this toy model. The keys are compared with the same query."
        },
        {
          "label": "Scale and normalize",
          "state": "Divide by √4 = 2: [0, ln 2, ln 4]\nExponentiate: [1, 2, 4]\nSoftmax weights: [1/7, 2/7, 4/7]",
          "note": "Softmax turns scaled scores into nonnegative weights that sum to one."
        },
        {
          "label": "Mix the values",
          "state": "Values A/B/C: [2,0], [0,4], [3,1]\nOutput = ([2,0] + 2[0,4] + 4[3,1])/7 = [2, 12/7]",
          "note": "Keys help determine how much to take; values supply what is mixed. B gets a new vector without copying any single value exactly."
        }
      ]
    },
    {
      "title": "Does “it” mean the lamp or the shelf?",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read the turn",
          "state": "“I put the lamp on the shelf. It lit up.”\nPosition to update: “It”",
          "note": "A pronoun has little meaning by itself. For clarity, this toy head keeps only the pronoun and two candidate nouns."
        },
        {
          "label": "Score the candidates",
          "state": "Positions [lamp, shelf, It]\nIllustrative logits = [ln 6, ln 2, ln 2]\nWeights = [0.60, 0.20, 0.20]",
          "note": "In a bidirectional context, the representation can incorporate both earlier nouns and cues to the right. These are invented teaching scores, not measured model behavior."
        },
        {
          "label": "Build a context-aware vector",
          "state": "Toy lamp/shelf channels: lamp=[1,0], shelf=[0,1], It=[0,0]\nWeighted result = [0.60, 0.20]",
          "note": "The representation now leans toward the lamp, but attention alone is not a proof of the model’s final interpretation."
        },
        {
          "label": "Change one clue",
          "state": "“I put the lamp on the shelf. It sagged.”\nNew toy weights: [0.15, 0.75, 0.10]\nNew weighted result: [0.15, 0.75]",
          "note": "The word “It” did not change. What changed was the surrounding evidence and therefore the illustrative contextual representation."
        }
      ]
    },
    {
      "title": "Put a greenhouse leaf reading in context",
      "kind": "Biology",
      "steps": [
        {
          "label": "Start with four observations",
          "state": "Invented classroom data: [shade, water, leaf, light]\nValues encode [normalized sensor feature, normalized timing feature].",
          "note": "These are nonclinical plant observations with made-up units; this is an illustration of context, not a biological model or diagnosis."
        },
        {
          "label": "Give the leaf position a score row",
          "state": "Leaf-query scaled scores = [ln 1, ln 2, ln 4, ln 1]\nExp(scores) = [1, 2, 4, 1]",
          "note": "All four keys come from the same observation sequence, including the leaf position itself."
        },
        {
          "label": "Turn scores into weights",
          "state": "Weights for shade/water/leaf/light = [1/8, 2/8, 4/8, 1/8]\nValues = [[0,2], [2,0], [4,1], [0,2]]",
          "note": "These arbitrary numbers stand in for learned numeric features. They do not represent real units of light or leaf physiology."
        },
        {
          "label": "Update the leaf representation",
          "state": "Sensor = (0+4+16+0)/8 = 2.5\nTiming = (2+0+4+2)/8 = 1\nUpdated leaf vector: [2.5, 1]",
          "note": "The original value [4,1] becomes a weighted blend. This is not a prediction that watering caused any change."
        }
      ]
    },
    {
      "title": "The same scores, with and without a future mask",
      "kind": "Applied",
      "steps": [
        {
          "label": "Use the middle position",
          "state": "Tokens: [please, send, tomorrow]\nQuery position: send\nScaled logits for all three keys = [0, ln 2, ln 5]",
          "note": "A query and its key-score row are the same in both comparisons; only the permission to attend changes."
        },
        {
          "label": "Allow both directions",
          "state": "No mask → exp scores [1,2,5] → weights [1/8,2/8,5/8]\nFor scalar values [1,4,8], output = 49/8 = 6.125",
          "note": "An encoder-style bidirectional position can incorporate the later word."
        },
        {
          "label": "Mask the later word",
          "state": "Causal mask → logits [0, ln 2, −∞]\nExp scores [1,2,0] → weights [1/3,2/3,0]",
          "note": "Masking before softmax removes the future token and renormalizes the visible tokens."
        },
        {
          "label": "Compare the outputs",
          "state": "Causal output = (1 + 2×4)/3 = 3\nBidirectional output = 6.125\nFuture-token contribution in causal row = 0",
          "note": "These are two different contextual vectors from the same input scores, because the causal row cannot use positions to its right."
        }
      ]
    },
    {
      "title": "Two heads, two views of the same sentence",
      "kind": "Applied",
      "steps": [
        {
          "label": "Choose one position",
          "state": "Sentence tokens shown: [Lena, emailed, Sam]\nQuery position: emailed",
          "note": "Two heads use different learned projections of the same starting token representations. Here each head returns one toy feature."
        },
        {
          "label": "Run head A",
          "state": "A weights: [3/4, 1/8, 1/8]\nA values: [4, 0, 0]\nA result: 3",
          "note": "Imagine that this head emphasizes a sender-like clue. That interpretation is illustrative, not a rule about real heads."
        },
        {
          "label": "Run head B",
          "state": "B weights: [1/8, 1/8, 3/4]\nB values: [0, 0, 8]\nB result: 6",
          "note": "A separate projection lets this head emphasize a recipient-like clue. Both attend within the same sequence."
        },
        {
          "label": "Combine the heads",
          "state": "Concatenate: [3, 6]\nToy output projection: [A+B, B−A] = [9, 3]",
          "note": "Heads are computed in parallel; their outputs are concatenated then linearly projected, not averaged into one set of attention weights."
        }
      ]
    }
  ],
  "convolutional-neural-network": [
    {
      "title": "Slide a difference detector",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Set the input",
          "state": "x = [2, 2, 5, 5]; kernel = [−1, +1]; stride = 1",
          "note": "Each output is a weighted sum of neighboring samples. Predict the first window's output."
        },
        {
          "label": "First window",
          "state": "[2, 2] → −2 + 2 = 0",
          "note": "No local increase, so the detector is silent."
        },
        {
          "label": "Next two windows",
          "state": "[2, 5] → 3; [5, 5] → 0",
          "note": "The same two weights detect a rise at a different location without relearning it."
        },
        {
          "label": "Read the feature map",
          "state": "Output = [0, 3, 0]",
          "note": "This uses the unflipped-kernel convention common in CNN software; the strongest response marks the rise."
        }
      ]
    },
    {
      "title": "Find a two-word clue in a chat",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Encode the conversation",
          "state": "“Sure, not bad at all.” Tokens: [sure, not, bad, at, all]",
          "note": "Give each token two toy flags: is “not” and is “bad”."
        },
        {
          "label": "Score neighboring words",
          "state": "Score = first token’s “not” flag + second token’s “bad” flag",
          "note": "This is a width-two filter. Which window should activate both flags?"
        },
        {
          "label": "Slide the same filter",
          "state": "sure/not: 0; not/bad: 2; bad/at: 0; at/all: 0",
          "note": "Single words and word order matter because the two filter positions use different weights."
        },
        {
          "label": "Keep the strongest clue",
          "state": "Feature map [0, 2, 0, 0] → max = 2",
          "note": "Pooling keeps the clue anywhere in the message, though it discards its location and does not settle overall sentiment."
        }
      ]
    },
    {
      "title": "Spot an edge in a toy leaf image",
      "kind": "Biology",
      "steps": [
        {
          "label": "Read synthetic pixels",
          "state": "Two repeated rows of [1, 1, 5, 5]\n1 = dark toy pixel; 5 = bright toy pixel",
          "note": "This is an invented crop of an ordinary leaf photograph, not a biological diagnosis."
        },
        {
          "label": "Choose a vertical edge filter",
          "state": "Kernel rows: [−1,+1]; [−1,+1]\nUse 2×2 windows with stride 1.",
          "note": "The filter adds left-to-right changes across both rows."
        },
        {
          "label": "Slide over three positions",
          "state": "Left = 0+0=0; middle = 4+4=8; right = 0+0=0",
          "note": "The peak appears only where both rows brighten."
        },
        {
          "label": "Separate position from meaning",
          "state": "Response [0, 8, 0]; strongest at the middle window",
          "note": "The calculation detects an intensity boundary, not why the boundary exists."
        }
      ]
    },
    {
      "title": "Build a feature from two local layers",
      "kind": "Applied",
      "steps": [
        {
          "label": "Start with a spike",
          "state": "x = [0, 0, 4, 0, 0]",
          "note": "Can two local stages distinguish a brief pulse from a sustained rise?"
        },
        {
          "label": "Detect signed changes",
          "state": "Width-two [−1,+1] → [0,+4,−4,0]",
          "note": "Positive marks a rise; negative marks a fall. This toy stack retains both signs."
        },
        {
          "label": "Combine adjacent changes",
          "state": "Width-two [+1,−1] on that map → [−4,8,−4]",
          "note": "A rise immediately followed by a fall produces a large positive response."
        },
        {
          "label": "Keep the pulse evidence",
          "state": "ReLU: max(0,z) → [0,8,0]",
          "note": "The second layer combines first-layer features and effectively sees three original input positions."
        }
      ]
    },
    {
      "title": "See what striding can miss",
      "kind": "Applied",
      "steps": [
        {
          "label": "Lay out a short signal",
          "state": "x = [0, 2, 0, 2, 0]; kernel = [−1,+1]",
          "note": "The signal alternates rises and falls."
        },
        {
          "label": "Check every position",
          "state": "Stride 1 gives [2,−2,2,−2]",
          "note": "Predict what is lost if the windows start two places apart."
        },
        {
          "label": "Skip alternate starts",
          "state": "Stride 2 starts at indices 0 and 2 → [2,2]",
          "note": "Both sampled windows contain rises; the fall windows are skipped."
        },
        {
          "label": "Compare the maps",
          "state": "Stride 1: 4 signed outputs. Stride 2: 2 positive outputs.",
          "note": "Striding saves work and resolution. It cannot guarantee that a narrow feature survives."
        }
      ]
    }
  ],
  "recurrent-neural-network": [
    {
      "title": "Calculate a recurrent state by hand",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Set the rule",
          "state": "h₀=0; hₜ=0.5hₜ₋₁+xₜ; sequence [4,0,0]",
          "note": "This simplified linear recurrence isolates the repeated state update; a vanilla neural RNN typically uses a nonlinearity."
        },
        {
          "label": "Take the first input",
          "state": "h₁=0.5×0+4=4",
          "note": "The current sample enters the hidden state."
        },
        {
          "label": "Advance with no new signal",
          "state": "h₂=0.5×4=2; h₃=0.5×2=1",
          "note": "Predict a fourth state if the next input is also zero."
        },
        {
          "label": "Read the memory trace",
          "state": "Next state h₄=0.5; trace [4,2,1,0.5]",
          "note": "The same rule lets earlier inputs affect later outputs, but their influence shrinks here."
        }
      ]
    },
    {
      "title": "Track a correction in a chat",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Define the toy encoder",
          "state": "Conversation: “Tuesday. Actually, Thursday, please.”\nDates are one-hot states [Tue, Thu].",
          "note": "The demonstration uses a deliberately simple recurrence, not a trained language model."
        },
        {
          "label": "Carry the first clue",
          "state": "“Tuesday” → h=[1,0]; “Actually” → h=[0.5,0]",
          "note": "A date injects a signal; a neutral token halves the previous state."
        },
        {
          "label": "Apply the correction",
          "state": "“Thursday” → h=0.5[0.5,0]+[0,1]=[0.25,1]",
          "note": "Before reading “please,” predict whether the selected day will change again."
        },
        {
          "label": "Read the output",
          "state": "“please” → h=[0.125,0.5]; larger channel = Thursday",
          "note": "A fixed update treats a correction as new evidence, not as an explicit logical instruction."
        }
      ]
    },
    {
      "title": "Follow a greenhouse sensor through time",
      "kind": "Biology",
      "steps": [
        {
          "label": "Create a toy sensor stream",
          "state": "Ordinary bean plant, invented readings: [8, 12, 10]\nh₀=10; hₜ=(hₜ₋₁+xₜ)/2",
          "note": "This recurrence smooths an invented sensor number; these values imply nothing about plant health."
        },
        {
          "label": "Combine the first reading",
          "state": "h₁=(10+8)/2=9",
          "note": "New reading and old summary get equal weight."
        },
        {
          "label": "Combine the second reading",
          "state": "h₂=(9+12)/2=10.5",
          "note": "Predict whether reading 10 produces a state above or below 10."
        },
        {
          "label": "Read the third state",
          "state": "h₃=(10.5+10)/2=10.25",
          "note": "Prior readings remain in the state, even though the current reading is only 10."
        }
      ]
    },
    {
      "title": "Same samples, different order",
      "kind": "Applied",
      "steps": [
        {
          "label": "Choose a signed memory",
          "state": "h₀=0; hₜ=0.5hₜ₋₁+xₜ\nStream A=[+2,−2], B=[−2,+2]",
          "note": "Both streams have the same tokens and sum to zero."
        },
        {
          "label": "Run stream A",
          "state": "h₁=2 → h₂=1−2=−1",
          "note": "The older positive sample is already discounted."
        },
        {
          "label": "Run stream B",
          "state": "h₁=−2 → h₂=−1+2=1",
          "note": "Predict whether a simple average can distinguish the two."
        },
        {
          "label": "Compare models",
          "state": "Recurrent summaries A=−1, B=+1; simple averages A=B=0",
          "note": "Recurrence can preserve order information in its state, even with identical token counts."
        }
      ]
    },
    {
      "title": "Watch gradients fade through repeated updates",
      "kind": "Applied",
      "steps": [
        {
          "label": "Set a simple chain",
          "state": "h₁=x₁; h₂=0.5h₁; h₃=0.5h₂; h₄=0.5h₃\nLoss L=h₄",
          "note": "This linear example isolates the repeated multiplier behind a vanishing gradient."
        },
        {
          "label": "Start the backward pass",
          "state": "∂L/∂h₄=1 → ∂L/∂h₃=0.5",
          "note": "Each backward link multiplies by the same derivative."
        },
        {
          "label": "Travel toward the start",
          "state": "∂L/∂h₂=0.25; ∂L/∂h₁=0.125",
          "note": "Predict the factor after one more identical link."
        },
        {
          "label": "Read the consequence",
          "state": "One more link → 0.0625; n links → 0.5ⁿ",
          "note": "Earlier states receive a much smaller learning signal here. This is not true for every RNN parameter or sequence."
        }
      ]
    }
  ],
  "lstm-1997": [
    {
      "title": "Hold a number, then replace it",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Set a cell",
          "state": "c₀=0; c′=f·c+i·g; h=o·tanh(c′)",
          "note": "f is forget, i is input, g is the candidate, and o is output. We use round gate settings for illustration."
        },
        {
          "label": "Write and show",
          "state": "f=1,i=1,g=0.8,o=1 → c₁=0.8; h₁≈0.664",
          "note": "The cell stores 0.8, while the visible state is tanh-scaled."
        },
        {
          "label": "Hold but hide",
          "state": "f=1,i=0,g=−0.4,o=0 → c₂=0.8; h₂=0",
          "note": "Predict the memory if the candidate is negative but writing is closed."
        },
        {
          "label": "Forget and replace",
          "state": "f=0,i=1,g=−0.4,o=1 → c₃=−0.4; h₃≈−0.380",
          "note": "The forget gate removes the old contribution. Storage and visible output can move separately."
        }
      ]
    },
    {
      "title": "Keep the real meeting day through small talk",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Name the memory channels",
          "state": "Conversation: “Tuesday. Thanks! Actually, Friday.”\nRepresent Tuesday by [+0.8,0] and Friday by [0,+0.8].",
          "note": "Idealized gates let the same recurrence choose to hold or replace the current plan."
        },
        {
          "label": "Write the first plan",
          "state": "Tuesday: f=0, i=1, g=[0.8,0] → c=[0.8,0]",
          "note": "Zero forget multiplier clears any prior plan; input is open."
        },
        {
          "label": "Ignore small talk",
          "state": "Thanks: f=1, i=0 → c=[0.8,0]",
          "note": "Predict what happens when a correction opens the input and clears the old cell."
        },
        {
          "label": "Replace on correction",
          "state": "Actually Friday: f=0, i=1, g=[0,0.8] → c=[0,0.8]",
          "note": "A fixed-decay RNN fades old tokens on every step in the earlier toy example; these gates let retention depend on context."
        }
      ]
    },
    {
      "title": "Remember a plant observation through a missing reading",
      "kind": "Biology",
      "steps": [
        {
          "label": "Make a toy input sequence",
          "state": "Invented bean-plant sensor summaries: [0.6, missing, 0.2]",
          "note": "These numbers illustrate memory logic, not real sensor calibration or a judgement about the plant."
        },
        {
          "label": "Store the first observation",
          "state": "c₀=0; f=0,i=1,g=0.6 → c₁=0.6",
          "note": "Treat the first measurement as the starting stored feature."
        },
        {
          "label": "Keep it through the gap",
          "state": "Missing: f=1,i=0 → c₂=0.6",
          "note": "Predict the cell if a later reliable reading is allowed in partly."
        },
        {
          "label": "Blend after reliable input",
          "state": "New reading: f=0.75,i=0.25,g=0.2 → c₃=0.45+0.05=0.50",
          "note": "The cell mixes the old feature and the new observation rather than treating the gap as a real zero."
        }
      ]
    },
    {
      "title": "Compare a memory path across a gap",
      "kind": "Applied",
      "steps": [
        {
          "label": "Match the starting value",
          "state": "Vanilla linear teaching RNN h₀=0.8; LSTM c₀=0.8\nThree neutral inputs follow.",
          "note": "Only compare the simple recurrence paths here, not all real vanilla RNNs and LSTMs."
        },
        {
          "label": "Run the fixed-decay path",
          "state": "RNN hₜ=0.5hₜ₋₁ → [0.4,0.2,0.1]",
          "note": "The original signal loses half of its magnitude at every step."
        },
        {
          "label": "Run the gated path",
          "state": "LSTM f=0.99,i=0 → [0.792,0.78408,0.7762392]",
          "note": "Near-one forget settings let the cell's additive path preserve most of an earlier feature."
        },
        {
          "label": "Compare credit signals",
          "state": "Direct memory-path multipliers: 0.5³=0.125 versus 0.99³≈0.9703",
          "note": "This illustrates one direct gradient path with gates held fixed, not the full network derivative or a guarantee against fading."
        }
      ]
    },
    {
      "title": "Expose memory only at the useful moment",
      "kind": "Applied",
      "steps": [
        {
          "label": "Start with stored content",
          "state": "Cell c=0.8; hold it fixed with f=1,i=0 over three positions.",
          "note": "The output gate does not need to alter the stored cell."
        },
        {
          "label": "Hide the first readout",
          "state": "o₁=0.05 → h₁=0.05×tanh(0.8)≈0.033",
          "note": "The stored cell is unchanged but little appears in the exposed state."
        },
        {
          "label": "Expose the second readout",
          "state": "o₂=0.95 → h₂≈0.631",
          "note": "Predict what happens if the output gate closes again but no new value is written."
        },
        {
          "label": "Hide again without wiping",
          "state": "o₃=0.05 → h₃≈0.033; c remains 0.8",
          "note": "The next step still has access to the cell memory even when the exposed hidden state is small."
        }
      ]
    }
  ],
  "federated-learning-2016": [
    {
      "title": "Weight by local examples",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Broadcast",
          "state": "Shared weight = 1",
          "note": "Each site starts with the same model."
        },
        {
          "label": "Train locally",
          "state": "A: 2 from 10 rows; B: 4 from 30 rows",
          "note": "The sites produce local weights without sending examples."
        },
        {
          "label": "Aggregate",
          "state": "(10 × 2 + 30 × 4) ÷ 40 = 3.5",
          "note": "More examples mean more weight in this round."
        },
        {
          "label": "Redistribute",
          "state": "Next round starts at 3.5",
          "note": "The shared model changes; rows stay put."
        }
      ]
    },
    {
      "title": "Two keyboards learn different phrases",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Start together",
          "state": "Both keyboards initially rank “meeting today” first.",
          "note": "Each receives the same starting phrase model."
        },
        {
          "label": "Observe local patterns",
          "state": "A sees “meeting tomorrow”; B mostly sees “meeting today.”",
          "note": "Typing stays local in this toy round."
        },
        {
          "label": "Send the updates",
          "state": "A moves tomorrow +2; B moves tomorrow −1.",
          "note": "Only the local update is sent in this simplified example."
        },
        {
          "label": "Combine equally",
          "state": "Tomorrow moves (+2 − 1) ÷ 2 = +0.5.",
          "note": "Aggregation gives an overall direction without collecting the phrases."
        }
      ]
    },
    {
      "title": "Combine greenhouse leaf-count models",
      "kind": "Biology",
      "steps": [
        {
          "label": "Distribute",
          "state": "North and South both receive slope 1.0.",
          "note": "The educational target is leaf count from a benign plant trait."
        },
        {
          "label": "Fit locally",
          "state": "North gets 1.2 on 20 plants; South gets 0.8 on 20.",
          "note": "Neither teaching dataset is transferred."
        },
        {
          "label": "Average",
          "state": "(20 × 1.2 + 20 × 0.8) ÷ 40 = 1.0",
          "note": "Opposite updates can cancel."
        },
        {
          "label": "Check before reuse",
          "state": "North error 1.4; South error 1.1 leaves.",
          "note": "A good shared average still needs per-site checks."
        }
      ]
    },
    {
      "title": "Notice which site is absent",
      "kind": "Applied",
      "steps": [
        {
          "label": "Schedule",
          "state": "Sites A, B, C are selected.",
          "note": "Real rounds can have partial participation."
        },
        {
          "label": "Observe turnout",
          "state": "A sends +2, B sends +0, C is offline.",
          "note": "The system has only two valid updates this round."
        },
        {
          "label": "Aggregate participants",
          "state": "(+2 + 0) ÷ 2 = +1",
          "note": "Do not treat an absent update as an observed zero."
        },
        {
          "label": "Record coverage",
          "state": "Round participation = 2 of 3.",
          "note": "Repeatedly missing one site can bias the model."
        }
      ]
    },
    {
      "title": "See why secure aggregation is separate",
      "kind": "Applied",
      "steps": [
        {
          "label": "Prepare toy totals",
          "state": "Local update sums are +2, −1, +3.",
          "note": "Federated training alone does not hide individual updates from the aggregator."
        },
        {
          "label": "Reveal only combined sum",
          "state": "Secure-aggregation abstraction reveals +4.",
          "note": "In this illustration individual contributions are not visible to the recipient."
        },
        {
          "label": "Divide by participants",
          "state": "Equal-weight mean = 4 ÷ 3 ≈ 1.33.",
          "note": "The shared update is still available."
        },
        {
          "label": "State the limit",
          "state": "No blanket privacy guarantee.",
          "note": "A final model may still reveal information; controls address different risks."
        }
      ]
    }
  ],
  "xgboost-2016": [
    {
      "title": "Check a regularized split",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Assign gradients",
          "state": "Left G = −4; right G = +4; H = 2 each.",
          "note": "These are toy gradient and curvature sums."
        },
        {
          "label": "Set regularizers",
          "state": "λ = 2; split penalty γ = 1.",
          "note": "λ damps leaf weights; γ penalizes new splits."
        },
        {
          "label": "Score split",
          "state": "½(16/4 + 16/4 − 0/6) − 1 = 3.",
          "note": "The parent gradient sum is zero, making its term zero."
        },
        {
          "label": "Pick leaf values",
          "state": "Left = +1; right = −1.",
          "note": "Each leaf uses −G/(H + λ), before learning-rate shrinkage."
        }
      ]
    },
    {
      "title": "A tree learns a reply-time correction",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Start prediction",
          "state": "All messages start at 20 minutes.",
          "note": "The task is estimating time to reply, not generating text."
        },
        {
          "label": "Inspect a feature",
          "state": "Messages with “urgent” tend to get faster replies.",
          "note": "A tree can represent a conditional correction."
        },
        {
          "label": "Apply a toy tree",
          "state": "Urgent leaf −6 min; other leaf +3 min; rate 0.5.",
          "note": "Shrinkage limits this tree’s contribution."
        },
        {
          "label": "Read two predictions",
          "state": "Urgent: 17 min; other: 21.5 min.",
          "note": "Boosted predictions add the correction to the running score."
        }
      ]
    },
    {
      "title": "Update a greenhouse leaf-count prediction",
      "kind": "Biology",
      "steps": [
        {
          "label": "Choose baseline",
          "state": "A bean-plant model predicts 8 leaves.",
          "note": "This uses only hypothetical benign observations."
        },
        {
          "label": "Read prior errors",
          "state": "Good-light plants often have 10; low-light plants 6.",
          "note": "The boosting stage can partition systematic errors."
        },
        {
          "label": "Add leaf corrections",
          "state": "+1 in good light, −1 in low light after shrinkage.",
          "note": "Toy contributions deliberately do not fully close the gap."
        },
        {
          "label": "Read predicted counts",
          "state": "Good light: 9; low light: 7.",
          "note": "A subsequent tree can address residual error."
        }
      ]
    },
    {
      "title": "Follow a learned default for a missing value",
      "kind": "Applied",
      "steps": [
        {
          "label": "Define a split",
          "state": "Delivery distance under 4 km → left; otherwise → right.",
          "note": "A missing distance cannot answer the normal condition."
        },
        {
          "label": "Compare missing routes",
          "state": "Candidate training scores: default left 1.9; default right 2.6.",
          "note": "In this simplified fit, the more useful default is right."
        },
        {
          "label": "Predict new row",
          "state": "Distance absent → right leaf; add +0.8.",
          "note": "No fabricated distance is needed."
        },
        {
          "label": "Compare an observed row",
          "state": "Distance 2 km → left leaf; add −0.4.",
          "note": "Missing routing and ordinary thresholds coexist in one tree."
        }
      ]
    },
    {
      "title": "Stop before overfitting",
      "kind": "Applied",
      "steps": [
        {
          "label": "Set validation task",
          "state": "Use unseen orders for validation error.",
          "note": "Training error alone may favor unnecessarily many trees."
        },
        {
          "label": "Track three rounds",
          "state": "Validation MAE: tree 10 = 3.2; 20 = 2.8; 30 = 2.9.",
          "note": "The validation score stops improving."
        },
        {
          "label": "Add another checkpoint",
          "state": "Tree 40 = 3.1; training error still falls.",
          "note": "More trees can fit noise."
        },
        {
          "label": "Keep best checkpoint",
          "state": "Choose tree 20 (MAE 2.8) in this simplified run.",
          "note": "Early stopping depends on validation behavior, not tree count alone."
        }
      ]
    }
  ],
  "hnsw-2016": [
    {
      "title": "Drop levels toward the query",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Place points",
          "state": "Query = 9; entry A = 1; upper neighbor C = 7.",
          "note": "One-dimensional distances make the route visible."
        },
        {
          "label": "Move at upper layer",
          "state": "|9−1| = 8; |9−7| = 2; move A → C.",
          "note": "A long-range link quickly reduces distance."
        },
        {
          "label": "Descend",
          "state": "C links to D = 8 and E = 10 on the base layer.",
          "note": "Lower layers have denser connections."
        },
        {
          "label": "Choose a near result",
          "state": "D and E both lie distance 1 away.",
          "note": "Either ties for best among visited candidates."
        }
      ]
    },
    {
      "title": "Find a support article by meaning",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Encode request",
          "state": "“I forgot my passcode” → query embedding.",
          "note": "The route operates on vector distance, not exact word match."
        },
        {
          "label": "Start high",
          "state": "Billing distance 0.82 → Account access 0.35.",
          "note": "Toy distances illustrate a broad jump."
        },
        {
          "label": "Descend and compare",
          "state": "Reset code 0.09; Change email 0.41.",
          "note": "Fine-grained links expose local candidates."
        },
        {
          "label": "Return a result",
          "state": "Best visited candidate: Reset code (0.09).",
          "note": "Approximate retrieval does not promise the global nearest result."
        }
      ]
    },
    {
      "title": "Find a similar leaf outline",
      "kind": "Biology",
      "steps": [
        {
          "label": "Summarize specimens",
          "state": "Toy query features = (length 4, width 2).",
          "note": "These are descriptive garden-plant measurements."
        },
        {
          "label": "Make a broad hop",
          "state": "Entry (9, 7) → branch node (5, 3).",
          "note": "The distance shrinks from √50 to √2."
        },
        {
          "label": "Check local neighbors",
          "state": "(4, 2.2): distance 0.2; (4, 3): distance 1.",
          "note": "Denser local links offer finer choices."
        },
        {
          "label": "Return specimen",
          "state": "Nearest visited: (4, 2.2).",
          "note": "Similarity by these features does not establish species identity."
        }
      ]
    },
    {
      "title": "Trade search work for recall",
      "kind": "Applied",
      "steps": [
        {
          "label": "Set a small budget",
          "state": "A toy search may inspect only two base-layer candidates.",
          "note": "Candidate budget constrains exploration."
        },
        {
          "label": "Compare shortlist",
          "state": "Visited distances = 0.31 and 0.26.",
          "note": "The first run returns 0.26."
        },
        {
          "label": "Increase exploration",
          "state": "A wider run also visits 0.12 and 0.40.",
          "note": "Extra work can reveal a closer neighbor."
        },
        {
          "label": "Read trade-off",
          "state": "Best changed from 0.26 to 0.12 after two more inspections.",
          "note": "Real improvement depends on data and parameters."
        }
      ]
    },
    {
      "title": "Insert another item",
      "kind": "Applied",
      "steps": [
        {
          "label": "Choose insertion",
          "state": "New point P lies near existing B and C.",
          "note": "An insertion searches the graph for candidates."
        },
        {
          "label": "Assign example level",
          "state": "P receives level 0 in this toy insertion.",
          "note": "Most nodes belong only to lower layers."
        },
        {
          "label": "Wire local neighbors",
          "state": "Distance to B = 0.10; to C = 0.14; link P near both.",
          "note": "Real HNSW also uses neighbor-selection and degree rules."
        },
        {
          "label": "Reuse existing entry",
          "state": "Upper entry A stays unchanged; routes near B can now reach P.",
          "note": "Not every insertion changes upper-layer shortcuts."
        }
      ]
    }
  ],
  "squad-2016": [
    {
      "title": "Compute exact match and token F1",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Read gold answer",
          "state": "Gold span: “12 blue tiles”.",
          "note": "SQuAD-style answers are text spans."
        },
        {
          "label": "Compare prediction",
          "state": "Prediction: “blue tiles”.",
          "note": "The prediction omits a word but shares two tokens."
        },
        {
          "label": "Score",
          "state": "Exact match = 0; precision = 2/2; recall = 2/3.",
          "note": "Full-match and token-overlap metrics measure different things."
        },
        {
          "label": "Combine",
          "state": "F1 = 2 × 1 × (2/3) ÷ (1 + 2/3) = 0.8.",
          "note": "A partially correct span earns token credit."
        }
      ]
    },
    {
      "title": "Copy the answer span about a meeting",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Show passage",
          "state": "“Nina moved the meeting to Tuesday after lunch.”",
          "note": "The passage, not outside knowledge, supplies the answer."
        },
        {
          "label": "Ask question",
          "state": "“Which day is the meeting?”",
          "note": "The requested answer type is a day."
        },
        {
          "label": "Locate span",
          "state": "Tokens near “Tuesday”: to / Tuesday / after.",
          "note": "A start and end index can locate one word."
        },
        {
          "label": "Return exact text",
          "state": "Answer span = “Tuesday”.",
          "note": "Do not generate unrelated details."
        }
      ]
    },
    {
      "title": "Extract a garden observation",
      "kind": "Biology",
      "steps": [
        {
          "label": "Show passage",
          "state": "“In the class garden, beans had eight leaves and peas had six.”",
          "note": "This fact is fictional and local to the passage."
        },
        {
          "label": "Ask question",
          "state": "“How many leaves did the peas have?”",
          "note": "Both numbers are plausible until the entities are distinguished."
        },
        {
          "label": "Connect clue",
          "state": "peas → “had six”",
          "note": "Nearby words bind the correct count to the right plant."
        },
        {
          "label": "Return span",
          "state": "Answer = “six”.",
          "note": "An extractor should not silently replace the observed count with a general biology fact."
        }
      ]
    },
    {
      "title": "A later SQuAD task can reject unanswerable questions",
      "kind": "Applied",
      "steps": [
        {
          "label": "Show passage",
          "state": "“The library opened Monday.”",
          "note": "The text gives a day but no clock time."
        },
        {
          "label": "Ask question",
          "state": "“At what time did it open?”",
          "note": "There is no answer span."
        },
        {
          "label": "Contrast versions",
          "state": "Original SQuAD has answerable questions; SQuAD 2.0 adds unanswerable ones.",
          "note": "Do not project the later task back onto the 2016 dataset."
        },
        {
          "label": "Answer the later variant",
          "state": "Return “no answer”, not “Monday”.",
          "note": "Correct abstention is part of that later evaluation."
        }
      ]
    },
    {
      "title": "Use multiple gold spans fairly",
      "kind": "Applied",
      "steps": [
        {
          "label": "Show annotator spans",
          "state": "A: “green notebook”; B: “the green notebook”.",
          "note": "Different reasonable boundaries can refer to the same thing."
        },
        {
          "label": "Predict exact phrase",
          "state": "Model predicts “green notebook”.",
          "note": "The same passage can have multiple human references."
        },
        {
          "label": "Compare each reference",
          "state": "Matches A exactly; benchmark normalization also strips articles here.",
          "note": "Normalized scoring avoids penalizing some surface differences."
        },
        {
          "label": "Take best match",
          "state": "Exact match = 1.",
          "note": "A comparison against multiple references helps handle annotation variation."
        }
      ]
    }
  ],
  "layer-normalization-2016": [
    {
      "title": "Normalize three features of one token",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Read vector",
          "state": "x = [1, 2, 3]",
          "note": "Layer normalization works across this token’s feature coordinates."
        },
        {
          "label": "Compute statistics",
          "state": "Mean = 2; population variance = 2/3.",
          "note": "A single row supplies its own statistics."
        },
        {
          "label": "Normalize",
          "state": "Approximately [−1.225, 0, +1.225].",
          "note": "Subtract the mean and divide by the standard deviation; ignore tiny ε here."
        },
        {
          "label": "Apply affine terms",
          "state": "With γ = [2, 1, 1] and β = [0, 0, 1], output ≈ [−2.45, 0, 2.225].",
          "note": "Learned gains and biases follow normalization."
        }
      ]
    },
    {
      "title": "Normalize “tea” without using “please”",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read token vectors",
          "state": "please = [1, 3]; tea = [10, 14]",
          "note": "These are toy internal features, not measured word properties."
        },
        {
          "label": "Center each vector",
          "state": "please → [−1, 1]; tea → [−2, 2].",
          "note": "Means are 2 and 12 respectively."
        },
        {
          "label": "Scale each vector",
          "state": "please ÷ 1; tea ÷ 2 → both [−1, 1].",
          "note": "Here LayerNorm removes row scale before its affine transform."
        },
        {
          "label": "Distinguish real behavior",
          "state": "Context and feature direction can still differ.",
          "note": "Equal outputs occur in this deliberately simple two-feature illustration."
        }
      ]
    },
    {
      "title": "Compare a toy leaf sensor row",
      "kind": "Biology",
      "steps": [
        {
          "label": "Read first leaf",
          "state": "Encoder features = [8, 8, 14].",
          "note": "These are internally computed plant-image features, not biological concentrations."
        },
        {
          "label": "Find local statistics",
          "state": "Mean = 10; variance = 8.",
          "note": "The calculation is within one sample’s feature vector."
        },
        {
          "label": "Normalize row",
          "state": "[−2, −2, 4] ÷ √8 ≈ [−0.707, −0.707, 1.414].",
          "note": "Center and scale before a learned affine layer."
        },
        {
          "label": "Interpret carefully",
          "state": "Third feature is relatively high in this row.",
          "note": "LayerNorm does not establish an absolute trait across leaves."
        }
      ]
    },
    {
      "title": "See the role of epsilon",
      "kind": "Applied",
      "steps": [
        {
          "label": "Start with constant row",
          "state": "x = [5, 5, 5].",
          "note": "All deviations from the mean are zero."
        },
        {
          "label": "Compute variance",
          "state": "Population variance = 0.",
          "note": "A denominator of zero would be undefined."
        },
        {
          "label": "Add numerical safeguard",
          "state": "ε = 0.00001; denominator = √ε.",
          "note": "A small positive ε stabilizes the division."
        },
        {
          "label": "Read output",
          "state": "Normalized row = [0, 0, 0] before β.",
          "note": "A constant feature row carries no within-row contrast."
        }
      ]
    },
    {
      "title": "Choose the axis deliberately",
      "kind": "Applied",
      "steps": [
        {
          "label": "Write a batch",
          "state": "Rows A = [1, 3]; B = [101, 103].",
          "note": "Rows represent different examples and columns features."
        },
        {
          "label": "Normalize one row",
          "state": "A mean = 2; A normalized ≈ [−1, 1].",
          "note": "A’s computation never needs B."
        },
        {
          "label": "Replace its companion",
          "state": "Replace B by [−9, 400]; A stays [−1, 1].",
          "note": "Inference does not depend on the other row under this LayerNorm."
        },
        {
          "label": "Compare axes",
          "state": "Batch normalization often computes per-feature training statistics over multiple examples.",
          "note": "Which dimension is normalized changes the behavior."
        }
      ]
    }
  ],
  "google-neural-mt-2016": [
    {
      "title": "Compare a tiny beam’s alternatives",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Start with two prefixes",
          "state": "“the” log score −0.4; “a” −0.7.",
          "note": "The beam keeps both partial hypotheses."
        },
        {
          "label": "Extend best prefix",
          "state": "“the book” adds −0.8; joint score −1.2.",
          "note": "Log probabilities add."
        },
        {
          "label": "Extend other prefix",
          "state": "“a book” adds −0.1; joint score −0.8.",
          "note": "A lower-ranked prefix can lead to a better completion."
        },
        {
          "label": "Select with conditions",
          "state": "Same lengths, no extra penalty: “a book” wins.",
          "note": "A real decoder may also apply length or coverage adjustments."
        }
      ]
    },
    {
      "title": "Translate an uncommon compound",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read source",
          "state": "German: “Das Fahrradlicht ist an.”",
          "note": "Fahrradlicht means bicycle light."
        },
        {
          "label": "Represent in pieces",
          "state": "Illustrative segmentation: Fahrrad + licht.",
          "note": "Subword vocabularies help the system represent uncommon forms; these are not the actual model tokens."
        },
        {
          "label": "Decode with context",
          "state": "“is on” fits light in this sentence.",
          "note": "The neural decoder uses the source and generated target prefix."
        },
        {
          "label": "Show output",
          "state": "“The bicycle light is on.”",
          "note": "The translation can expand one source word into two target words."
        }
      ]
    },
    {
      "title": "Translate a garden label without inventing facts",
      "kind": "Biology",
      "steps": [
        {
          "label": "Read label",
          "state": "Spanish: “Las semillas brotaron en abril.”",
          "note": "The sentence is a benign fictional observation."
        },
        {
          "label": "Attend while generating",
          "state": "Target phrase “in April” draws context from “en abril”.",
          "note": "This is a teaching illustration, not an observed attention map."
        },
        {
          "label": "Choose meaning",
          "state": "“brotaron” → “sprouted”.",
          "note": "The surrounding word “semillas” supports that sense."
        },
        {
          "label": "Read translation",
          "state": "“The seeds sprouted in April.”",
          "note": "Nothing in the source supports adding plant species or growth conditions."
        }
      ]
    },
    {
      "title": "Keep a number stable across languages",
      "kind": "Applied",
      "steps": [
        {
          "label": "Read transit message",
          "state": "French: “Le bus 16 part à midi.”",
          "note": "Route number and time both matter."
        },
        {
          "label": "Map time phrase",
          "state": "à midi → at noon.",
          "note": "The system translates meaning rather than swapping words mechanically."
        },
        {
          "label": "Preserve route reference",
          "state": "16 → 16.",
          "note": "Check the token instead of assuming the output preserved it."
        },
        {
          "label": "Review result",
          "state": "“Bus 16 leaves at noon.”",
          "note": "Fluency alone would not catch an accidental change to bus 60."
        }
      ]
    },
    {
      "title": "Compare two plausible interpretations",
      "kind": "Applied",
      "steps": [
        {
          "label": "Read ambiguous source",
          "state": "French: “Elle a trouvé la clé.”",
          "note": "Clé can describe a literal key or a figurative solution."
        },
        {
          "label": "Add a separate context hint",
          "state": "Previous sentence: “The door was locked.”",
          "note": "Document context can resolve ambiguity; sentence-only systems may not see it."
        },
        {
          "label": "Evaluate candidates",
          "state": "Literal “She found the key” fits; “She found the solution” is less natural here.",
          "note": "This is a human comparison, not a claim about exact GNMT scores."
        },
        {
          "label": "Record limitation",
          "state": "Correct sentence-level translation can still miss document-level context.",
          "note": "Consider surrounding sentences when reviewing outputs."
        }
      ]
    }
  ],
  "membership-inference-2016": [
    {
      "title": "Read the generalization gap",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Set up a synthetic audit",
          "state": "Two consent-free fictional cohorts, 100 cases each, known only to the evaluator.",
          "note": "The illustration introduces no real-person data or model probing."
        },
        {
          "label": "Compare aggregate accuracy",
          "state": "Training cohort: 98/100; held-out cohort: 75/100.",
          "note": "A model fits the training set much better in this example."
        },
        {
          "label": "Calculate gap",
          "state": "98% − 75% = 23 percentage points.",
          "note": "This is a warning sign, not a direct privacy or attack-success estimate."
        },
        {
          "label": "Review a mitigation",
          "state": "Illustrative repeat: 88% train vs 84% held out; gap = 4 points.",
          "note": "Reducing overfitting may help; it does not guarantee privacy."
        }
      ]
    },
    {
      "title": "Distinguish aggregate privacy concern from individual proof",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Invent two text cohorts",
          "state": "The evaluation uses fabricated support messages only.",
          "note": "No message from a real user is involved."
        },
        {
          "label": "Show aggregate summaries",
          "state": "Mean confidence: cohort A 0.91; cohort B 0.72.",
          "note": "Differences may reflect training behavior, task difficulty, or other factors."
        },
        {
          "label": "Do not infer a person’s status",
          "state": "One synthetic score of 0.88 does not establish membership.",
          "note": "An aggregate gap is not proof about an individual."
        },
        {
          "label": "Decide what to review",
          "state": "Document split construction and review possible confounds.",
          "note": "The goal is responsible risk assessment."
        }
      ]
    },
    {
      "title": "Avoid overreading garden model confidence",
      "kind": "Biology",
      "steps": [
        {
          "label": "Create fictional cohorts",
          "state": "Toy leaf-width records come from invented bean plants.",
          "note": "No sensitive subject, genome, or real sample is involved."
        },
        {
          "label": "Compare aggregate behavior",
          "state": "Mean absolute error: training 0.2 cm; held out 0.9 cm.",
          "note": "The model generalizes less well on the second cohort."
        },
        {
          "label": "Consider confound",
          "state": "Held-out plants were measured later under changed light.",
          "note": "Different conditions can explain part of the contrast."
        },
        {
          "label": "Plan defensive validation",
          "state": "Compare balanced synthetic groups and document unresolved risk.",
          "note": "Avoid claiming that any particular specimen was in training."
        }
      ]
    },
    {
      "title": "Limit output disclosure",
      "kind": "Applied",
      "steps": [
        {
          "label": "Compare two product options",
          "state": "A emits a label and 20 decimals; B emits only the needed label.",
          "note": "A product can expose more detail than the task requires."
        },
        {
          "label": "Choose least disclosure",
          "state": "Use B for this toy use case.",
          "note": "Stop sending confidence when the consumer does not need it."
        },
        {
          "label": "Evaluate utility",
          "state": "Required output remains available: label = “recycling”.",
          "note": "A useful privacy control should preserve the actual task."
        },
        {
          "label": "Record remaining risk",
          "state": "Label-only output is not a privacy guarantee.",
          "note": "Output minimization and training privacy are different things."
        }
      ]
    },
    {
      "title": "Keep a release decision separate from one metric",
      "kind": "Applied",
      "steps": [
        {
          "label": "Review synthetic validation",
          "state": "Training 91%; held-out 90%.",
          "note": "The 1-point gap looks modest."
        },
        {
          "label": "Review safeguards",
          "state": "No formal protection guarantee has been established.",
          "note": "Good generalization is not a substitute for privacy evidence."
        },
        {
          "label": "Consider protected training",
          "state": "Evaluate a well-defined differential privacy guarantee and utility trade-off if warranted.",
          "note": "A formal guarantee is distinct from a benchmark."
        },
        {
          "label": "Make a bounded decision",
          "state": "Document the threat, safeguards and residual risk before release.",
          "note": "Do not infer safety just because one indicator looks good."
        }
      ]
    }
  ],
  "elastic-weight-consolidation-2016": [
    {
      "title": "Find a weighted compromise",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Start at the old parameter",
          "state": "θ old = 2; new task alone wants θ = 6.",
          "note": "Training on the new task alone would erase the old setting."
        },
        {
          "label": "Set the toy objective",
          "state": "J = (θ−6)² + 3(θ−2)².",
          "note": "In this illustration the second term is the EWC-style penalty."
        },
        {
          "label": "Find minimum",
          "state": "θ = (6 + 3 × 2) ÷ 4 = 3.",
          "note": "The solution moves but stays closer to the important old value."
        },
        {
          "label": "Check objectives",
          "state": "J(3) = 9 + 3 = 12; J(6) = 0 + 48 = 48.",
          "note": "The new-only optimum does worse on the combined objective."
        }
      ]
    },
    {
      "title": "Learn appointment messages while retaining receipts",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Recall old task",
          "state": "“Your receipt is attached” → receipt class.",
          "note": "The old model uses an important billing feature."
        },
        {
          "label": "Introduce new task",
          "state": "“Can I move my appointment?” → appointment class.",
          "note": "Training on appointments alone may disturb the old class."
        },
        {
          "label": "Compare parameter changes",
          "state": "Billing importance high; date-phrase importance low.",
          "note": "The penalty resists changes in weights judged important for receipts."
        },
        {
          "label": "Observe checkpoints",
          "state": "Toy receipt score: 92 → 89 with protection; 92 → 70 without.",
          "note": "These invented results show the goal, not a performance guarantee."
        }
      ]
    },
    {
      "title": "Keep plant-shape knowledge while adding growth stages",
      "kind": "Biology",
      "steps": [
        {
          "label": "Old task",
          "state": "A model distinguishes broad vs narrow leaves of common garden plants.",
          "note": "This demonstration uses only benign toy plant images."
        },
        {
          "label": "New task",
          "state": "The same model learns young vs mature plant stage.",
          "note": "New training can overwrite old behavior."
        },
        {
          "label": "Assign example importance",
          "state": "Shape feature weight importance 9; background feature importance 1.",
          "note": "A larger importance gives an equal-sized change nine times the penalty."
        },
        {
          "label": "Check both tasks",
          "state": "Retained shape accuracy 87%; stage accuracy 79% in this fictional run.",
          "note": "Measure both tasks after training, not only the newest one."
        }
      ]
    },
    {
      "title": "Change the same amount in different weights",
      "kind": "Applied",
      "steps": [
        {
          "label": "Set equal moves",
          "state": "Weights A and B each change by 0.5.",
          "note": "Equal distances do not mean equal old-task impact."
        },
        {
          "label": "Read importance",
          "state": "F_A = 8; F_B = 1.",
          "note": "The diagonal importance proxy weights drift."
        },
        {
          "label": "Compute penalties",
          "state": "Ignoring a shared coefficient: A = 8 × 0.25 = 2; B = 1 × 0.25 = 0.25.",
          "note": "EWC penalizes squared distance from the old optimum."
        },
        {
          "label": "Compare",
          "state": "A’s penalty is eight times B’s.",
          "note": "Low-importance coordinates have more freedom."
        }
      ]
    },
    {
      "title": "Tune retention against adaptation",
      "kind": "Applied",
      "steps": [
        {
          "label": "Choose candidates",
          "state": "Try penalty scales 0, 1, and 10 on identical synthetic data.",
          "note": "A larger scale protects older parameters more strongly."
        },
        {
          "label": "Inspect old-task scores",
          "state": "Scale 0 → 68%; 1 → 87%; 10 → 94%.",
          "note": "These are fictional validation measurements."
        },
        {
          "label": "Inspect new-task scores",
          "state": "Scale 0 → 92%; 1 → 89%; 10 → 73%.",
          "note": "Excessive protection can prevent learning the new task."
        },
        {
          "label": "Pick for the objective",
          "state": "If both tasks must clear 85%, only scale 1 passes here.",
          "note": "Select a trade-off using explicit requirements."
        }
      ]
    }
  ],
  "transformer-paper-2017": [
    {
      "title": "Compute one self-attention row exactly",
      "kind": "Numeric",
      "steps": [
        {
          "label": "Set toy Q, K, V",
          "state": "For one query q = 1; keys = [0, ln 3]; values = [2, 10]; dₖ = 1.",
          "note": "A single scalar head keeps arithmetic exact."
        },
        {
          "label": "Score both tokens",
          "state": "qKᵀ/√dₖ = [0, ln 3].",
          "note": "These same-sequence keys determine relevance weights."
        },
        {
          "label": "Apply softmax",
          "state": "exp(scores) = [1, 3]; weights = [1/4, 3/4].",
          "note": "Weights are nonnegative and sum to one."
        },
        {
          "label": "Mix values",
          "state": "(1/4) × 2 + (3/4) × 10 = 8.",
          "note": "The output is a weighted mixture, not simply the larger value."
        }
      ]
    },
    {
      "title": "Give “bank” two different contexts",
      "kind": "Everyday text",
      "steps": [
        {
          "label": "Read two sentences",
          "state": "“We sat by the river bank.” / “We visited the bank to deposit money.”",
          "note": "The word form is identical; surrounding clues differ."
        },
        {
          "label": "Compare toy focus",
          "state": "River sentence: “river” dominates; finance sentence: “deposit” and “money” dominate.",
          "note": "These are illustrative relationships, not extracted model weights."
        },
        {
          "label": "Update representation",
          "state": "The same initial token gets different contextual information in each sentence.",
          "note": "A token’s internal vector is shaped by co-occurring tokens."
        },
        {
          "label": "Read meaning in context",
          "state": "River edge vs financial institution.",
          "note": "The representation can support different downstream predictions."
        }
      ]
    },
    {
      "title": "Relate nearby readings in a toy plant sequence",
      "kind": "Biology",
      "steps": [
        {
          "label": "Watch benign readings",
          "state": "Leaf moisture: 8, 3, 7 arbitrary units at three times.",
          "note": "The values are invented and do not prescribe a biological experiment."
        },
        {
          "label": "Focus on middle token",
          "state": "Illustrative weights on earlier, current, later = [0.5, 0.2, 0.3].",
          "note": "In a bidirectional analysis all three timestamps can contribute."
        },
        {
          "label": "Mix values",
          "state": "0.5 × 8 + 0.2 × 3 + 0.3 × 7 = 6.7.",
          "note": "This is a toy attention feature, not a corrected sensor reading."
        },
        {
          "label": "Respect task boundaries",
          "state": "A forecast would mask the later reading.",
          "note": "Visible context depends on the model’s attention mask."
        }
      ]
    },
    {
      "title": "Mask a future token in a decoder",
      "kind": "Applied",
      "steps": [
        {
          "label": "Set prefix",
          "state": "“I ordered hot” with “tea” held out.",
          "note": "The task is predicting the next token."
        },
        {
          "label": "Create visibility rule",
          "state": "At “ordered”, allow “I” and “ordered”; mask “hot” and “tea”.",
          "note": "Causal self-attention cannot read later input positions."
        },
        {
          "label": "Compute a toy row",
          "state": "Logits [0, 0, −∞, −∞] → weights [0.5, 0.5, 0, 0].",
          "note": "Masked positions contribute no incoming values."
        },
        {
          "label": "Generate at last visible position",
          "state": "Given “I ordered hot”, propose the next token “tea”.",
          "note": "A training pass can process rows in parallel; generation still emits successive tokens."
        }
      ]
    },
    {
      "title": "Position distinguishes reversed orders",
      "kind": "Applied",
      "steps": [
        {
          "label": "Compare inputs",
          "state": "“dog bites man” vs “man bites dog”.",
          "note": "The two strings have the same words in different orders."
        },
        {
          "label": "Remove position hypothetically",
          "state": "Content alone provides no explicit first/third slot signal.",
          "note": "Plain attention without position or masks is permutation equivariant."
        },
        {
          "label": "Add toy position tags",
          "state": "dog@1, bites@2, man@3 vs man@1, bites@2, dog@3.",
          "note": "Actual Transformer position information is numeric, not literal tags."
        },
        {
          "label": "Read the contrast",
          "state": "Subject and object exchange roles.",
          "note": "Position-aware representations can distinguish the two meanings."
        }
      ]
    }
  ]
};
  const aliases={"generative-adversarial-network":"gan-2014","adversarial-example":"adversarial-examples-2013","sequence-to-sequence":"seq2seq-2014","attention-mechanism":"attention-translation-2014","transformer":"transformer-paper-2017","dropout":"dropout-2012","variational-autoencoder":"vae-2013","knowledge-distillation":"distillation-2015","diffusion-model":"diffusion-models-2015","federated-learning":"federated-learning-2016","layer-normalization":"layer-normalization-2016","gradient-descent":"adam-optimizer-2014","optimizer":"adam-optimizer-2014"};
  for(const [id,target] of Object.entries(aliases)) examples[id]=examples[target];
  window.AtlasWorkedExamples=Object.freeze(examples);
})();
