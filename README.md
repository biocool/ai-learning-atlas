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
