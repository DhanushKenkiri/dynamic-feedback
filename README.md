# Open Feedback Loop

A codebase-independent dynamic feedback system for web apps.

Open Feedback Loop gives you a production-friendly popup feedback mode that can be embedded into almost any frontend. It captures action-level feedback, supports AI-assisted feedback drafting, and works across React, vanilla JS, and Python-served frontends.

## Why this project

Teams ship features fast but often lose real context on what users felt at click-time.
This project solves that by collecting feedback exactly when users interact with important UI actions.

## Core capabilities

- Global dynamic feedback mode (enable/disable instantly)
- Intro/onboarding popup with optional video
- Click-aware feedback dialog for important actions
- Rating + free-text feedback capture
- Quick prompt chips for structured input
- Optional AI-assisted feedback rewriting
- Framework-agnostic SDK (DOM-based)
- Optional backend API for secure key usage and event persistence

## Supported AI providers

- OpenAI
- Anthropic
- Gemini
- Groq
- OpenAI-compatible endpoints

## Architecture

- Frontend SDK: lightweight embeddable widget and interaction listener
- Provider adapters: unified AI interface for multiple vendors
- Optional backend proxy: secure API key handling and event storage endpoints
- Examples: React, vanilla, and Flask template integration

## Repository structure

- `src/` SDK runtime + provider adapters
- `server/` optional Express backend
- `examples/vanilla/` script-tag integration demo
- `examples/react/` React integration snippet
- `examples/python-flask/` Python frontend integration demo

## Installation

```bash
npm install
```

Build SDK + backend bundles:

```bash
npm run build:all
```

Run smoke test:

```bash
npm run test:smoke
```

## Quick start (frontend SDK)

```ts
import { createFeedbackLoop } from "open-feedback-loop";

const feedback = createFeedbackLoop({
  projectId: "my-product",
  initialMode: "on",
  storageEndpoint: "https://your-backend.com/api/feedback",
  introCaption:
    "We created a unique feedback mechanism where users can quickly share feedback while navigating your product.",
  quickPrompts: [
    "What did you like most?",
    "What felt confusing?",
    "What should improve before next step?"
  ],
  ai: {
    provider: "openai",
    apiKey: "YOUR_API_KEY",
    model: "gpt-4o-mini"
  }
});

feedback.start();
```

## Script-tag integration

```html
<script src="/dist/index.global.js"></script>
<script>
  const feedback = window.OpenFeedbackLoop.createFeedbackLoop({
    projectId: "my-product",
    initialMode: "on",
    storageEndpoint: "http://localhost:8787/api/feedback"
  });
  feedback.start();
</script>
```

## Optional backend

Run the included backend after build:

```bash
node dist/server/index.js
```

Endpoints:

- `POST /api/feedback` store feedback events
- `GET /api/feedback/:projectId` read stored feedback
- `POST /api/ai` AI proxy endpoint for secure key usage

## Security guidance

Do not expose raw provider API keys in browser production bundles.
Use the server proxy (`/api/ai`) or your own backend middleware to keep keys server-side.

## Codebase-independence notes

This SDK is intentionally not tied to framework state managers.
It works with any web app that has a DOM and JavaScript runtime, including apps served from Python backends.

## Local demos

- Vanilla demo: `examples/vanilla/index.html`
- React demo snippet: `examples/react/App.tsx`
- Flask demo: `examples/python-flask/`

## Development scripts

- `npm run build` build SDK bundles
- `npm run build:server` build optional backend
- `npm run build:all` build all outputs
- `npm run test:smoke` validate SDK export

## License

MIT
