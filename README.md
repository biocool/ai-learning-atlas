# AI Learning Atlas

An interactive, source-backed guide to the history and concepts of artificial intelligence.

The atlas includes:

- a historical timeline
- a concept map
- guided learning paths
- slide decks
- a glossary and bibliography
- interactive browser-based demos

The site is a self-contained static web app. It runs entirely in the browser, stores preferences and progress in local storage, and requires no build step.

## Run locally

Open `index.html` directly, or serve the folder with any static HTTP server.

## Deployment

This repository is configured to publish from the `main` branch through GitHub Pages.

## Timeline motion review

Open the Timeline and expand a supported event. Play shows the sequence once; Previous and Next step through it manually. Reduced-motion settings disable autoplay and transitions without hiding the content.

The review is limited to selected events from 1750 through the modern assistant and agent era. Scene definitions and sources are in `assets/motion-roots.js`, `assets/motion-early.js`, `assets/motion-statistical.js`, and `assets/motion-modern.js`; archival credits and license notes live beside their assets. The controller and its styles are separate from the core timeline bundle. No build or dependency is needed.

## Worked examples

Open an event in the 2012–2016 deep-learning era and expand **Worked examples**. Each event has five synthetic demonstrations with four steps: at least one numeric example, one everyday-text example, and one benign biology example. The Transformer event and dedicated Self-attention, CNN, RNN, and LSTM entries also have five examples. Select an example, then use Play, Previous, Next, or Reset. With reduced motion enabled, manual controls remain available. The exercises illustrate methods with toy values, not results from real models or datasets.

The example data lives in `assets/worked-example-data.js`; the dependency-free player and scoped styles are separate. Related concept and timeline cards reuse the same examples rather than duplicating data. No build step is needed.

Adam and SGD have five network-to-neuron diagrams. The two active weights are computed for two real toy update steps, not animated placeholders. Short DNA and amino-acid strings are invented examples of feature extraction, not functional predictions. The diagram is also available on the Gradient descent and Optimiser concept cards.

The Batch Normalization timeline card has five zoom-in exercises with forward-pass numbers. The first shows a tenfold activation-scale change, then compares the same downstream layer with and without BatchNorm. DNA and protein-letter examples are synthetic feature-extraction lessons, not functional predictions.

The Knowledge Distillation card compares a frozen teacher with a smaller student in five diagrammed examples. The student’s output biases are updated by two explicit soft-target cross-entropy steps; only the student runs in the deployment frame. All inputs and predictions are synthetic.

## Video playback

Previous and Next navigate and start the adjacent video within its sequence: the 32 chronological timeline episodes, the six overview videos, or the two standalone companion videos. Autoplay next is enabled by default for the session and can be turned off on any player. The last video stops instead of wrapping. If a browser blocks autoplay, the selected player remains available for manual playback.

Video sound is muted by default in a new browsing session. The player’s Mute/Unmute button and the native player control share the same session preference, so later videos preserve the viewer’s choice.
